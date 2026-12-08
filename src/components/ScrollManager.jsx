import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores the expected scroll position after each navigation:
 * to the hash target when there is one, otherwise to the top.
 */
export default function ScrollManager() {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        if (hash) {
            const id = decodeURIComponent(hash.slice(1));
            const target = document.getElementById(id);

            if (target) {
                const frame = requestAnimationFrame(() => {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });

                return () => cancelAnimationFrame(frame);
            }
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        return undefined;
    }, [pathname, hash, key]);

    return null;
}
