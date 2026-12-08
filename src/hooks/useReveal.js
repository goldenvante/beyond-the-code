import { useEffect } from 'react';

/**
 * Adds the reveal classes and observes the elements matching `selector`.
 * Nothing is hidden when the visitor asks for reduced motion: the original
 * stylesheet keeps the content visible in that case.
 */
export function useReveal(selector) {
    useEffect(() => {
        const targets = document.querySelectorAll(selector);
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (
            targets.length === 0 ||
            !('IntersectionObserver' in window) ||
            reducedMotion.matches
        ) {
            return undefined;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

        targets.forEach((element) => {
            const siblings = element.parentElement.querySelectorAll(selector);
            const position = Array.prototype.indexOf.call(siblings, element);

            element.style.animationDelay = `${position * 70}ms`;
            element.classList.add('reveal');
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, [selector]);
}
