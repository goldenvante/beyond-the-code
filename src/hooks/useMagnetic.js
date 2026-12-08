import { useEffect } from 'react';

const MAGNETIC_SELECTOR = [
    '.hero-button',
    '.contact-button',
    '.social-icon',
    '.cv-button',
    '.back-to-top'
].join(', ');

const MAGNET_STRENGTH = 0.28;
const MAGNET_MAX = 8;

/**
 * Pulls buttons slightly towards the pointer. Uses the independent `translate`
 * property so it never overwrites the hover `transform` rules.
 */
export function useMagnetic() {
    useEffect(() => {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (!finePointer.matches) return undefined;

        const targets = document.querySelectorAll(MAGNETIC_SELECTOR);
        const cleanups = [];

        targets.forEach((target) => {
            target.classList.add('magnetic');

            const move = (event) => {
                if (reducedMotion.matches || event.pointerType === 'touch') return;

                const rect = target.getBoundingClientRect();
                const dx = event.clientX - (rect.left + rect.width / 2);
                const dy = event.clientY - (rect.top + rect.height / 2);
                const x = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, dx * MAGNET_STRENGTH));
                const y = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, dy * MAGNET_STRENGTH));

                target.classList.add('is-pulling');
                target.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
            };

            const reset = () => {
                target.classList.remove('is-pulling');
                target.style.translate = '0px 0px';
            };

            const onReducedMotionChange = () => {
                if (reducedMotion.matches) reset();
            };

            target.addEventListener('pointermove', move);
            target.addEventListener('pointerleave', reset);
            target.addEventListener('blur', reset);
            reducedMotion.addEventListener('change', onReducedMotionChange);

            cleanups.push(() => {
                target.removeEventListener('pointermove', move);
                target.removeEventListener('pointerleave', reset);
                target.removeEventListener('blur', reset);
                reducedMotion.removeEventListener('change', onReducedMotionChange);
                target.classList.remove('magnetic', 'is-pulling');
                target.style.translate = '';
            });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
    }, []);
}
