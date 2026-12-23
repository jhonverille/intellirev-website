import React, { useEffect, useRef, useState } from 'react';

// Decorative looping video. It downloads only when its section is close to the screen,
// and never for visitors who asked their device for less motion.
const BackgroundVideo = ({ src }) => {
    const holderRef = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setShow(true);
                observer.disconnect();
            }
        }, { rootMargin: '300px' });
        observer.observe(holderRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={holderRef} aria-hidden="true" className="absolute inset-0 z-0">
            {show && (
                <video autoPlay loop muted playsInline src={src} className="w-full h-full object-cover opacity-50" />
            )}
        </div>
    );
};

export default BackgroundVideo;
