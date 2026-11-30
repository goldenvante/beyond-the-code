/* HERO — SUBTLE POINTER PARALLAX */

const hero = document.querySelector('.hero');
const visual = document.querySelector('.hero-visual');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (hero && visual) {
    let pointerX = 0;
    let pointerY = 0;
    let frame = null;

    const clamp = (value) => Math.max(-1, Math.min(1, value));

    const applyPointer = () => {
        frame = null;
        visual.style.setProperty('--pointer-x', pointerX.toFixed(3));
        visual.style.setProperty('--pointer-y', pointerY.toFixed(3));
    };

    /* Una sola actualización por frame: el evento pointermove puede dispararse
       muchas veces por segundo y no necesitamos recalcular en todas. */
    const scheduleApply = () => {
        if (frame === null) {
            frame = requestAnimationFrame(applyPointer);
        }
    };

    const onPointerMove = (event) => {
        if (reducedMotion.matches || event.pointerType === 'touch') return;

        const bounds = visual.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;

        pointerX = clamp((event.clientX - centerX) / (bounds.width / 2));
        pointerY = clamp((event.clientY - centerY) / (bounds.height / 2));
        scheduleApply();
    };

    const resetPointer = () => {
        pointerX = 0;
        pointerY = 0;
        scheduleApply();
    };

    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', resetPointer);

    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) resetPointer();
    });
}


/* SCROLL REVEAL — mejora progresiva */

const revealSelector = [
    '.about-header',
    '.about-description',
    '.about-approach',
    '.about-image',
    '.skills-header',
    '.skill-group',
    '.projects-header',
    '.project-item',
    '.experiments-header',
    '.experiments-content',
    '.contact-content'
].join(', ');

const revealTargets = document.querySelectorAll(revealSelector);

if (
    revealTargets.length > 0 &&
    'IntersectionObserver' in window &&
    !reducedMotion.matches
) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach((element) => {
        /* Escalonamiento suave entre hermanos (skills, proyectos, etc.). */
        const siblings = element.parentElement.querySelectorAll(revealSelector);
        const position = Array.prototype.indexOf.call(siblings, element);
        element.style.animationDelay = `${position * 70}ms`;

        element.classList.add('reveal');
        observer.observe(element);
    });
}


/* NAV — SECCIÓN ACTIVA */

const navLinks = document.querySelectorAll('.main-navigation a[href^="#"]');
const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if (sections.length > 0 && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
            });
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(section => sectionObserver.observe(section));
}


/* SCROLL PROGRESS */

const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

let progressFrame = null;

const updateProgress = () => {
    progressFrame = null;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${value})`;

    if (window.scrollY < 50) {
        navLinks.forEach(link => link.classList.remove('is-active'));
    }
};

window.addEventListener('scroll', () => {
    if (progressFrame === null) {
        progressFrame = requestAnimationFrame(updateProgress);
    }
}, { passive: true });

updateProgress();
