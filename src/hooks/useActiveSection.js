import { useEffect, useState } from 'react';

/**
 * Tracks which page section sits in the middle of the viewport.
 * Returns the id of the active section.
 */
export function useActiveSection(ids) {
    const [activeId, setActiveId] = useState(ids[0] ?? '');
    const key = ids.join(',');

    useEffect(() => {
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (sections.length === 0 || !('IntersectionObserver' in window)) {
            return undefined;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveId(entry.target.id);
            });
        }, { rootMargin: '-40% 0px -50% 0px' });

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
        // The ids array is rebuilt on every render; `key` keeps the effect stable.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    return activeId;
}
