import { createContext, useContext, useEffect, useState } from 'react';
import { fetchContent, lastSeenContent } from '../lib/content';

export const ContentContext = createContext(null);

/** The site's content: services, projects, faqs, testimonials and settings. */
export const useContent = () => useContext(ContentContext);

/** Shows what is known right away, then updates once the latest version arrives. */
export const useLatestContent = () => {
    const [content, setContent] = useState(lastSeenContent);

    useEffect(() => {
        let active = true;
        fetchContent()
            .then((latest) => active && setContent(latest))
            .catch((error) => console.warn(error.message));
        return () => {
            active = false;
        };
    }, []);

    return content;
};
