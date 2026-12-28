import { collection, doc, getDoc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { isStoredImage, mergeContent, storedImageId, storedImageSrc } from './content';

const contentRef = doc(db, 'site', 'content');
const imageRef = (src) => doc(db, 'site_images', storedImageId(src));

/** The database rules decide who the admin is; anyone else is refused here. */
export const isAdmin = () =>
    getDoc(doc(db, 'site', 'admin_check')).then(
        () => true,
        (error) => {
            if (error.code === 'permission-denied') return false;
            throw error;
        }
    );

export const watchContent = (onContent, onError) =>
    onSnapshot(
        contentRef,
        (snapshot) => {
            // Offline, a missing record only means it hasn't been downloaded
            if (!snapshot.exists() && snapshot.metadata.fromCache) return;
            onContent(mergeContent(snapshot.data()));
        },
        onError
    );

/**
 * Applies a change to one section, starting from what is saved right now, so an
 * old browser tab can't undo newer edits. Pictures are saved or removed with it.
 */
const updateSection = (section, change, { newImage, oldImage } = {}) =>
    runTransaction(db, async (transaction) => {
        const saved = mergeContent((await transaction.get(contentRef)).data());
        transaction.set(
            contentRef,
            { [section]: change(saved[section]), updatedAt: serverTimestamp() },
            { merge: true }
        );
        if (newImage) transaction.set(imageRef(newImage.src), { data: newImage.data, createdAt: serverTimestamp() });
        if (isStoredImage(oldImage)) transaction.delete(imageRef(oldImage));
    });

export const saveSettings = (settings) => updateSection('settings', () => settings);

/** Adds the item, or replaces the one with the same id. `picture` is a new upload, if any. */
export const saveItem = async (section, item, { picture, previousImage, addFirst }) => {
    const newImage = picture && {
        src: storedImageSrc(doc(collection(db, 'site_images')).id),
        data: await shrinkPicture(picture),
    };
    const finished = {
        ...item,
        id: item.id ?? doc(collection(db, 'site')).id,
        ...(newImage && { image: newImage.src }),
    };
    const imageChanged = finished.image !== previousImage;

    await updateSection(
        section,
        (items) => {
            if (items.some(({ id }) => id === finished.id)) {
                return items.map((existing) => (existing.id === finished.id ? finished : existing));
            }
            return addFirst ? [finished, ...items] : [...items, finished];
        },
        { newImage, oldImage: imageChanged ? previousImage : undefined }
    );
};

export const deleteItem = (section, item) =>
    updateSection(section, (items) => items.filter(({ id }) => id !== item.id), { oldImage: item.image });

/** Moves an item one place up (-1) or down (1). */
export const moveItem = (section, id, step) =>
    updateSection(section, (items) => {
        const from = items.findIndex((item) => item.id === id);
        const to = from + step;
        if (from < 0 || to < 0 || to >= items.length) return items;
        const moved = [...items];
        [moved[from], moved[to]] = [moved[to], moved[from]];
        return moved;
    });

// A database record holds up to 1 MB, so pictures are shrunk to fit well inside it
const MAX_WIDTH = 1440;
const MAX_LENGTH = 900_000;

const shrinkPicture = async (file) => {
    let bitmap;
    try {
        bitmap = await createImageBitmap(file);
    } catch {
        throw new Error("That file couldn't be read as a picture. Try a JPG, PNG or WebP.");
    }
    for (const [width, quality] of [[MAX_WIDTH, 0.85], [MAX_WIDTH, 0.7], [1000, 0.6]]) {
        const scale = Math.min(1, width / bitmap.width, width / bitmap.height);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        const context = canvas.getContext('2d');
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

        let data = canvas.toDataURL('image/webp', quality);
        if (!data.startsWith('data:image/webp')) {
            // Safari can't write WebP. JPG has no transparency, so put black behind it.
            context.globalCompositeOperation = 'destination-over';
            context.fillRect(0, 0, canvas.width, canvas.height);
            data = canvas.toDataURL('image/jpeg', quality);
        }
        if (data.length <= MAX_LENGTH) return data;
    }
    throw new Error('That picture is too large. Try a smaller one.');
};
