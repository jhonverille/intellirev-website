import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { saveItem } from '../../lib/adminContent';
import { describeError } from './errors';
import Field from './Field';

const toForm = (fields, item) =>
    Object.fromEntries(
        fields.map(({ name, type }) => [name, type === 'list' ? (item[name] ?? []).join(', ') : (item[name] ?? '')])
    );

const fromForm = (fields, values) =>
    Object.fromEntries(
        fields.map(({ name, type }) => {
            const value = values[name].trim();
            return [name, type === 'list' ? value.split(',').map((part) => part.trim()).filter(Boolean) : value];
        })
    );

/** The form for adding or editing one project, service, question or testimonial. */
const ItemDialog = ({ section, item, onClose, onSaved }) => {
    const dialogRef = useRef(null);
    const [values, setValues] = useState(() => toForm(section.fields, item));
    const [picture, setPicture] = useState(null);
    const [changed, setChanged] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const close = () => {
        if (saving) return;
        if (!changed || window.confirm('Close without saving your changes?')) onClose();
    };

    const save = async (event) => {
        event.preventDefault();
        const cleaned = fromForm(section.fields, values);
        const blank = section.fields.find(({ name, required }) => required && !cleaned[name].length);
        if (blank) {
            setError(`Fill in "${blank.label}".`);
            return;
        }
        setSaving(true);
        setError('');
        try {
            await saveItem(
                section.name,
                { ...item, ...cleaned },
                { picture, previousImage: item.image, addFirst: section.addFirst }
            );
            onSaved(`The ${section.one} is saved and live on the site.`);
        } catch (failure) {
            setError(describeError(failure));
            setSaving(false);
        }
    };

    const title = item.id ? `Edit ${section.one}` : `Add ${section.one}`;

    return (
        <dialog
            ref={dialogRef}
            aria-label={title}
            onCancel={(event) => {
                event.preventDefault();
                close();
            }}
            className="m-auto max-h-[90dvh] w-[min(42rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-white/10 bg-[#0d0d0d] text-white backdrop:bg-black/80"
        >
            <form onSubmit={save}>
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0d0d0d] px-6 py-4">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button type="button" onClick={close} aria-label="Close" className="rounded-full border border-white/15 p-2 hover:bg-white/10">
                        <X size={18} />
                    </button>
                </div>

                <div className="space-y-6 px-6 py-6">
                    {section.fields.map((field) => (
                        <Field
                            key={field.name}
                            field={field}
                            value={values[field.name]}
                            picture={picture}
                            onChange={(value) => {
                                setValues((current) => ({ ...current, [field.name]: value }));
                                setChanged(true);
                            }}
                            onPicture={(file) => {
                                setPicture(file);
                                setChanged(true);
                            }}
                        />
                    ))}
                </div>

                <div className="sticky bottom-0 space-y-3 border-t border-white/10 bg-[#0d0d0d] px-6 py-4">
                    {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
                    <button disabled={saving} className="w-full rounded-full bg-orange-500 py-3 font-bold text-black hover:bg-orange-400 disabled:opacity-60">
                        {saving ? 'Saving…' : 'Save and publish'}
                    </button>
                </div>
            </form>
        </dialog>
    );
};

export default ItemDialog;
