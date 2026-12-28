import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { ArrowDown, ArrowUp, ExternalLink, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { deleteItem, moveItem, saveSettings, watchContent } from '../../lib/adminContent';
import ContentImage from '../common/ContentImage';
import { describeError } from './errors';
import { sections, settingsFields } from './sections';
import Field from './Field';
import ItemDialog from './ItemDialog';

const iconButton = 'rounded-full border border-white/15 p-2.5 text-gray-300 hover:bg-white/10 hover:text-white disabled:opacity-30';

const ItemList = ({ section, items, onEdit, run }) => (
    <ul className="space-y-3">
        {items.map((item, i) => {
            const name = section.heading(item);
            return (
                <li key={item.id} className="glass flex flex-wrap items-center gap-4 rounded-2xl p-4">
                    {item.image && (
                        <ContentImage src={item.image} alt="" className="block h-14 w-24 shrink-0 rounded-lg bg-black object-cover object-top" />
                    )}
                    <div className="min-w-40 flex-1">
                        <h3 className="font-bold">{name}</h3>
                        <p className="line-clamp-2 text-sm text-gray-400">{section.summary(item)}</p>
                    </div>
                    <div className="flex gap-2">
                        <button className={iconButton} aria-label={`Move ${name} up`} disabled={i === 0} onClick={() => run(() => moveItem(section.name, item.id, -1), 'Order saved.')}>
                            <ArrowUp size={16} />
                        </button>
                        <button className={iconButton} aria-label={`Move ${name} down`} disabled={i === items.length - 1} onClick={() => run(() => moveItem(section.name, item.id, 1), 'Order saved.')}>
                            <ArrowDown size={16} />
                        </button>
                        <button className={iconButton} aria-label={`Edit ${name}`} onClick={() => onEdit(item)}>
                            <Pencil size={16} />
                        </button>
                        <button
                            className={`${iconButton} hover:text-red-400`}
                            aria-label={`Delete ${name}`}
                            onClick={() =>
                                window.confirm(`Delete "${name}"? This can't be undone.`) &&
                                run(() => deleteItem(section.name, item), `The ${section.one} is deleted.`)
                            }
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </li>
            );
        })}
        {items.length === 0 && <li className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-gray-400">Nothing here yet.</li>}
    </ul>
);

const SettingsForm = ({ settings, run }) => {
    const [values, setValues] = useState(settings);
    const [saving, setSaving] = useState(false);

    const save = async (event) => {
        event.preventDefault();
        setSaving(true);
        const cleaned = Object.fromEntries(settingsFields.map(({ name }) => [name, (values[name] ?? '').trim()]));
        await run(() => saveSettings(cleaned), 'Saved and live on the site.');
        setSaving(false);
    };

    return (
        <form onSubmit={save} className="glass space-y-6 rounded-2xl p-6">
            {settingsFields.map((field) => (
                <Field key={field.name} field={field} value={values[field.name]} onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))} />
            ))}
            <button disabled={saving} className="rounded-full bg-orange-500 px-8 py-3 font-bold text-black hover:bg-orange-400 disabled:opacity-60">
                {saving ? 'Saving…' : 'Save and publish'}
            </button>
        </form>
    );
};

const AdminPanel = ({ email }) => {
    const [content, setContent] = useState(null);
    const [tab, setTab] = useState(sections[0].name);
    const [editing, setEditing] = useState(null);
    const [message, setMessage] = useState(null);

    useEffect(() => watchContent(setContent, (error) => setMessage({ error: describeError(error) })), []);

    // Confirmations disappear by themselves; errors stay
    useEffect(() => {
        if (!message?.text) return undefined;
        const timer = setTimeout(() => setMessage(null), 5000);
        return () => clearTimeout(timer);
    }, [message]);

    const run = async (action, done) => {
        setMessage(null);
        try {
            await action();
            setMessage({ text: done });
        } catch (error) {
            setMessage({ error: describeError(error) });
        }
    };

    const section = sections.find(({ name }) => name === tab);
    const tabs = [...sections.map(({ name, label }) => ({ name, label })), { name: 'settings', label: 'Text and links' }];

    return (
        <div className="mx-auto max-w-5xl px-5 py-8 md:py-12">
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Intellirev admin</h1>
                    <p className="mt-1 text-sm text-gray-400">Signed in as {email}. Changes go live as soon as you save.</p>
                </div>
                <div className="flex gap-3 text-sm font-semibold">
                    <a href="/" target="_blank" rel="noopener" className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:bg-white/10">
                        <ExternalLink size={16} /> View site
                    </a>
                    <button onClick={() => signOut(auth)} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 hover:bg-white/10">
                        <LogOut size={16} /> Sign out
                    </button>
                </div>
            </header>

            <nav aria-label="Sections" className="mb-8 flex flex-wrap gap-2">
                {tabs.map(({ name, label }) => (
                    <button
                        key={name}
                        aria-current={tab === name ? 'page' : undefined}
                        onClick={() => setTab(name)}
                        className={`rounded-full px-5 py-2.5 text-sm font-semibold ${tab === name ? 'bg-orange-500 text-black' : 'border border-white/15 text-gray-300 hover:bg-white/10'}`}
                    >
                        {label}
                    </button>
                ))}
            </nav>

            <main>
                {!content ? (
                    !message?.error && <p className="text-gray-400">Loading…</p>
                ) : section ? (
                    <>
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                            <h2 className="text-xl font-bold">
                                {section.label} <span className="font-normal text-gray-500">({content[section.name].length})</span>
                            </h2>
                            <button onClick={() => setEditing({})} className="flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-black hover:bg-orange-400">
                                <Plus size={16} /> Add {section.one}
                            </button>
                        </div>
                        {section.note && <p className="mb-5 text-sm text-gray-400">{section.note}</p>}
                        <ItemList section={section} items={content[section.name]} onEdit={setEditing} run={run} />
                    </>
                ) : (
                    <SettingsForm settings={content.settings} run={run} />
                )}
            </main>

            {message && (
                <p role="status" className={`fixed bottom-6 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl px-6 py-3 text-sm font-semibold shadow-xl ${message.error ? 'bg-red-600 text-white' : 'bg-green-500 text-black'}`}>
                    {message.error ?? message.text}
                </p>
            )}

            {editing && (
                <ItemDialog
                    section={section}
                    item={editing}
                    onClose={() => setEditing(null)}
                    onSaved={(text) => {
                        setEditing(null);
                        setMessage({ text });
                    }}
                />
            )}
        </div>
    );
};

export default AdminPanel;
