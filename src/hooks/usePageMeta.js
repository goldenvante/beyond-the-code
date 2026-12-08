import { useEffect } from 'react';

const setMetaDescription = (content) => {
    let tag = document.querySelector('meta[name="description"]');

    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
    }

    tag.setAttribute('content', content);
};

/**
 * Keeps the document title and meta description in sync with the active route.
 */
export function usePageMeta({ title, description }) {
    useEffect(() => {
        if (title) document.title = title;
        if (description) setMetaDescription(description);
    }, [title, description]);
}
