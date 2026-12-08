import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Thin progress line pinned to the top of the viewport.
 */
export default function ScrollProgress() {
    const barRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        let frame = null;

        const updateProgress = () => {
            frame = null;

            const max = document.documentElement.scrollHeight - window.innerHeight;
            const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

            if (barRef.current) {
                barRef.current.style.transform = `scaleX(${value})`;
            }
        };

        const scheduleUpdate = () => {
            if (frame === null) {
                frame = requestAnimationFrame(updateProgress);
            }
        };

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);

        updateProgress();

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

            if (barRef.current) {
                barRef.current.style.transform = `scaleX(${value})`;
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    return <div className="scroll-progress" ref={barRef} aria-hidden="true" />;
}
