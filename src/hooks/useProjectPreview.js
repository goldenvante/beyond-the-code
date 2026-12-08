import { useEffect } from 'react';

const PREVIEW_WIDTH = 320;
const PREVIEW_HEIGHT = 240;
const PREVIEW_EDGE = 16;
const PREVIEW_OFFSET = 24;

const clampValue = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Floating project thumbnail for pointer and keyboard visitors.
 * The preview is decorative (aria-hidden) and is skipped when the visitor
 * prefers reduced motion or uses a coarse pointer.
 */
export function useProjectPreview({
    listRef,
    previewRef,
    imageRef,
    metaRef,
    deps = []
}) {
    useEffect(() => {
        const list = listRef.current;
        const preview = previewRef.current;
        const image = imageRef.current;
        const meta = metaRef.current;

        if (!list || !preview || !image || !meta) return undefined;

        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (!finePointer.matches) return undefined;

        const links = Array.from(list.querySelectorAll('.project-item[data-preview]'));
        if (links.length === 0) return undefined;

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let previewFrame = null;
        let activeLink = null;
        const linkCleanups = [];

        const previewBounds = (event, link) => {
            let x;
            let y;

            if (event) {
                x = event.clientX + PREVIEW_OFFSET;
                y = event.clientY - PREVIEW_HEIGHT / 2;
            } else {
                const rect = link.getBoundingClientRect();
                x = rect.right + PREVIEW_OFFSET;
                y = rect.top + rect.height / 2 - PREVIEW_HEIGHT / 2;
            }

            /* If it does not fit on the right, open towards the left. */
            if (x + PREVIEW_WIDTH > window.innerWidth - PREVIEW_EDGE) {
                const anchor = event ? event.clientX : link.getBoundingClientRect().left;
                x = anchor - PREVIEW_WIDTH - PREVIEW_OFFSET;
            }

            return {
                x: clampValue(
                    x,
                    PREVIEW_EDGE,
                    Math.max(PREVIEW_EDGE, window.innerWidth - PREVIEW_WIDTH - PREVIEW_EDGE)
                ),
                y: clampValue(
                    y,
                    PREVIEW_EDGE,
                    Math.max(PREVIEW_EDGE, window.innerHeight - PREVIEW_HEIGHT - PREVIEW_EDGE)
                )
            };
        };

        const applyPreview = () => {
            previewFrame = null;

            currentX += (targetX - currentX) * 0.2;
            currentY += (targetY - currentY) * 0.2;

            preview.style.setProperty('--preview-x', `${currentX.toFixed(1)}px`);
            preview.style.setProperty('--preview-y', `${currentY.toFixed(1)}px`);

            if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
                previewFrame = requestAnimationFrame(applyPreview);
            }
        };

        const schedulePreview = () => {
            if (previewFrame === null) {
                previewFrame = requestAnimationFrame(applyPreview);
            }
        };

        const placePreview = (x, y) => {
            targetX = x;
            targetY = y;
            currentX = x;
            currentY = y;
            preview.style.setProperty('--preview-x', `${x}px`);
            preview.style.setProperty('--preview-y', `${y}px`);
        };

        const movePreview = (event) => {
            if (!activeLink || reducedMotion.matches) return;

            const { x, y } = previewBounds(event, activeLink);
            targetX = x;
            targetY = y;
            schedulePreview();
        };

        const showPreview = (link, event) => {
            if (reducedMotion.matches) return;

            activeLink = link;
            image.src = link.dataset.preview;
            meta.textContent = link.querySelector('.project-name')?.textContent.trim() ?? '';

            const { x, y } = previewBounds(event, link);
            placePreview(x, y);

            list.classList.add('is-previewing');
            link.classList.add('is-previewed');
            preview.classList.add('is-visible');
        };

        const hidePreview = () => {
            activeLink = null;
            list.classList.remove('is-previewing');
            links.forEach((link) => link.classList.remove('is-previewed'));
            preview.classList.remove('is-visible');

            if (previewFrame !== null) {
                cancelAnimationFrame(previewFrame);
                previewFrame = null;
            }
        };

        links.forEach((link) => {
            const onEnter = (event) => showPreview(link, event);
            const onFocus = () => showPreview(link, null);
            const onBlur = (event) => {
                if (!list.contains(event.relatedTarget)) hidePreview();
            };

            link.addEventListener('pointerenter', onEnter);
            link.addEventListener('focus', onFocus);
            link.addEventListener('blur', onBlur);

            linkCleanups.push(() => {
                link.removeEventListener('pointerenter', onEnter);
                link.removeEventListener('focus', onFocus);
                link.removeEventListener('blur', onBlur);
            });
        });

        /* Keyboard navigation can scroll the page: keep the preview beside
           the focused project instead of hiding it. */
        const syncPreviewToFocus = () => {
            const focused = document.activeElement;

            if (focused?.matches?.('.project-item[data-preview]')) {
                if (!preview.classList.contains('is-visible')) {
                    showPreview(focused, null);
                }

                const { x, y } = previewBounds(null, focused);
                placePreview(x, y);
                return;
            }

            hidePreview();
        };

        const onReducedMotionChange = () => {
            if (reducedMotion.matches) hidePreview();
        };

        list.addEventListener('pointermove', movePreview, { passive: true });
        list.addEventListener('pointerleave', hidePreview);
        window.addEventListener('scroll', syncPreviewToFocus, { passive: true });
        window.addEventListener('resize', hidePreview);
        reducedMotion.addEventListener('change', onReducedMotionChange);

        return () => {
            hidePreview();
            linkCleanups.forEach((cleanup) => cleanup());
            list.removeEventListener('pointermove', movePreview);
            list.removeEventListener('pointerleave', hidePreview);
            window.removeEventListener('scroll', syncPreviewToFocus);
            window.removeEventListener('resize', hidePreview);
            reducedMotion.removeEventListener('change', onReducedMotionChange);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}
