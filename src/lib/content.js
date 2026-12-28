import { defaultContent } from '../config/defaultContent';

// Reads the site's content straight from the database's web address.
// Visitors never download the Firebase library; only the admin panel uses it.
const host = import.meta.env.VITE_USE_EMULATORS === 'true' ? 'http://127.0.0.1:8080' : 'https://firestore.googleapis.com';
const documents = `${host}/v1/projects/${import.meta.env.VITE_FIREBASE_PROJECT_ID}/databases/(default)/documents`;

const STORAGE_KEY = 'site-content';
const IMAGE_PREFIX = 'db:';

const decode = (value) => {
    if (value.mapValue) return decodeFields(value.mapValue.fields);
    if (value.arrayValue) return (value.arrayValue.values ?? []).map(decode);
    return Object.values(value)[0];
};
const decodeFields = (fields = {}) =>
    Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decode(value)]));

/** Fills anything that was never saved with the built-in content. */
export const mergeContent = (saved) => ({
    settings: { ...defaultContent.settings, ...saved?.settings },
    ...Object.fromEntries(
        ['services', 'projects', 'faqs', 'testimonials'].map((name) => [name, saved?.[name] ?? defaultContent[name]])
    ),
});

/** What this visitor saw last time, so returning visitors don't see old text swap to new. */
export const lastSeenContent = () => {
    try {
        return mergeContent(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
        return mergeContent();
    }
};

export const fetchContent = async () => {
    const response = await fetch(`${documents}/site/content`, { signal: AbortSignal.timeout(8000) });
    if (response.status === 404) return mergeContent(); // Nothing saved yet
    if (!response.ok) throw new Error(`Could not load the content (${response.status})`);
    const saved = decodeFields((await response.json()).fields);
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
        // Private browsing can refuse storage; the site works without it
    }
    return mergeContent(saved);
};

/** Uploaded pictures are saved in the database as "db:<id>". Others are normal addresses. */
export const isStoredImage = (src) => Boolean(src?.startsWith(IMAGE_PREFIX));
export const storedImageId = (src) => src.slice(IMAGE_PREFIX.length);
export const storedImageSrc = (id) => IMAGE_PREFIX + id;

const images = new Map();
export const loadStoredImage = (src) => {
    if (!images.has(src)) {
        const loading = fetch(`${documents}/site_images/${storedImageId(src)}`).then(async (response) => {
            if (!response.ok) throw new Error(`Could not load the picture (${response.status})`);
            return decodeFields((await response.json()).fields).data;
        });
        loading.catch(() => images.delete(src)); // Allows another try later
        images.set(src, loading);
    }
    return images.get(src);
};
