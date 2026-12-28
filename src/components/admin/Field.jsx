import { useEffect, useId, useMemo } from 'react';
import ContentImage from '../common/ContentImage';

const boxStyle =
    'w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-white outline-none transition-colors focus:border-orange-500';

const PictureField = ({ id, value, picture, onChange, onPicture }) => {
    const preview = useMemo(() => picture && URL.createObjectURL(picture), [picture]);
    useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);
    const shown = preview || value;

    return (
        <div className="space-y-3">
            {shown && (
                <ContentImage src={shown} alt="Current picture" className="block h-40 w-full rounded-xl border border-white/10 bg-black object-contain" />
            )}
            <div className="flex flex-wrap items-center gap-3">
                <input
                    id={id}
                    type="file"
                    accept="image/*"
                    onChange={(event) => event.target.files[0] && onPicture(event.target.files[0])}
                    className="min-w-0 flex-1 text-sm text-gray-400 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:font-semibold file:text-white"
                />
                {shown && (
                    <button
                        type="button"
                        onClick={() => {
                            onPicture(null);
                            onChange('');
                        }}
                        className="rounded-full border border-white/15 px-4 py-2 text-sm text-gray-300 hover:text-white"
                    >
                        Remove picture
                    </button>
                )}
            </div>
        </div>
    );
};

const Field = ({ field, value, picture, onChange, onPicture }) => {
    const id = useId();
    const { label, type = 'text', hint, required, maxLength } = field;
    const common = {
        id,
        required,
        maxLength,
        value: value ?? '',
        'aria-describedby': hint ? `${id}-hint` : undefined,
        onChange: (event) => onChange(event.target.value),
    };

    return (
        <div className="space-y-2">
            <label htmlFor={id} className="block text-sm font-semibold text-gray-200">
                {label}
                {!required && <span className="font-normal text-gray-500"> (optional)</span>}
            </label>
            {type === 'image' ? (
                <PictureField id={id} value={value} picture={picture} onChange={onChange} onPicture={onPicture} />
            ) : type === 'textarea' ? (
                <textarea {...common} rows={4} className={`${boxStyle} resize-y`} />
            ) : (
                <input
                    {...common}
                    type={type === 'list' ? 'text' : type}
                    pattern={type === 'url' ? 'https?://.+' : undefined}
                    placeholder={type === 'url' ? 'https://' : undefined}
                    className={boxStyle}
                />
            )}
            {hint && <p id={`${id}-hint`} className="text-xs text-gray-500">{hint}</p>}
        </div>
    );
};

export default Field;
