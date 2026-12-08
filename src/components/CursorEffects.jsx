import { useEffect } from 'react';

/**
 * Soft cursor glow and dot. Both are decorative and follow CSS variables
 * set on the document element, so no React state is involved.
 */
export default function CursorEffects() {
    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        let frame = null;
        let cursorX = -1000;
        let cursorY = -1000;

        const applyCursor = () => {
            frame = null;
            document.documentElement.style.setProperty('--cursor-x', `${cursorX}px`);
            document.documentElement.style.setProperty('--cursor-y', `${cursorY}px`);
        };

        const scheduleCursor = () => {
            if (frame === null) {
                frame = requestAnimationFrame(applyCursor);
            }
        };

        const onPointerMove = (event) => {
            if (reducedMotion.matches || event.pointerType === 'touch') return;

            cursorX = event.clientX;
            cursorY = event.clientY;
            scheduleCursor();
        };

        const hideCursor = () => {
            cursorX = -1000;
            cursorY = -1000;
            scheduleCursor();
        };

        const onReducedMotionChange = () => {
            if (reducedMotion.matches) hideCursor();
        };

        document.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerleave', hideCursor);
        window.addEventListener('blur', hideCursor);
        reducedMotion.addEventListener('change', onReducedMotionChange);

        return () => {
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', hideCursor);
            window.removeEventListener('blur', hideCursor);
            reducedMotion.removeEventListener('change', onReducedMotionChange);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <div className="cursor-glow" aria-hidden="true" />
            <div className="cursor-dot" aria-hidden="true" />
        </>
    );
}
