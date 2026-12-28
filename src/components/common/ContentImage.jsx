import { useEffect, useRef, useState } from 'react';
import { isStoredImage, loadStoredImage } from '../../lib/content';

/** An <img> that can also show pictures uploaded in the admin panel, loaded as they come near the screen. */
const ContentImage = ({ src, alt, className, ...props }) => {
    const placeholder = useRef(null);
    const [loaded, setLoaded] = useState({});
    const stored = isStoredImage(src);

    useEffect(() => {
        if (!stored || !placeholder.current) return undefined;
        let active = true;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                observer.disconnect();
                loadStoredImage(src)
                    .then((url) => active && setLoaded({ src, url }))
                    .catch((error) => console.warn(error.message));
            },
            { rootMargin: '600px' }
        );
        observer.observe(placeholder.current);
        return () => {
            active = false;
            observer.disconnect();
        };
    }, [src, stored]);

    const url = stored ? loaded.src === src && loaded.url : src;
    if (!url) return <span ref={placeholder} aria-hidden="true" className={className} />;
    return <img src={url} alt={alt} className={className} {...props} />;
};

export default ContentImage;
