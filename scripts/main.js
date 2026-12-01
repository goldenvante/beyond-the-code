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


/* SCROLL REVEAL  */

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
    '.contact-content',
    '.project-intro',
    '.project-intro h1',
    '.project-summary',
    '.project-image',
    '.project-information',
    '.project-information h2',
    '.project-process-header h2',
    '.project-process',
    '.process-item',
    '.project-meta-item',
    '.project-reflection',
    '.project-reflection h2',
    '.live-view'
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


/* EDITORIAL MARQUEE*/

if (hero) {
    const marquee = document.createElement('div');
    marquee.className = 'editorial-marquee';
    marquee.setAttribute('aria-hidden', 'true');

    const track = document.createElement('div');
    track.className = 'marquee-track';

    const words = [
        'Build.', 'Evolve.', 'Create.', 'Design.', 'Code.',
        'Explore.', 'Experiment.', 'Develop.', 'Craft.', 'Ship.',
        'Iterate.', 'Learn.', 'Grow.', 'Connect.', 'Innovate.'
    ];
    [...words, ...words].forEach((word) => {
        const span = document.createElement('span');
        span.textContent = word;
        track.appendChild(span);
    });

    marquee.appendChild(track);
    hero.after(marquee);
}


/* CURSOR GLOW  */

const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
const cursorDot = document.createElement('div');
cursorDot.className = 'cursor-dot';
document.body.append(cursorGlow, cursorDot);

let cursorFrame = null;
let cursorX = -1000;
let cursorY = -1000;

const applyCursor = () => {
    cursorFrame = null;
    document.documentElement.style.setProperty('--cursor-x', `${cursorX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${cursorY}px`);
};

const scheduleCursor = () => {
    if (cursorFrame === null) {
        cursorFrame = requestAnimationFrame(applyCursor);
    }
};

const onCursorMove = (event) => {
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

document.addEventListener('pointermove', onCursorMove, { passive: true });
document.addEventListener('pointerleave', hideCursor);
window.addEventListener('blur', hideCursor);

reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) hideCursor();
});


/* RED DE PARTÍCULAS (CONSTELACIÓN) — fondo animado */
const particleContainer = document.querySelector('.particle-network');

if (particleContainer && !reducedMotion.matches) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    particleContainer.appendChild(canvas);

    let width, height;
    let particles = [];
    let animId;

    const colors = ['#8B7CFF', '#57D6B5']; // violeta, verde mint
    const connectionDistance = 150;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2.5 + 1.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x <= 0 || this.x >= width) this.vx *= -1;
            if (this.y <= 0 || this.y >= height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function initParticles() {
        const count = Math.min(70, Math.floor((width * height) / 18000));
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = dist < 75 ? '#8B7CFF' : '#57D6B5';
                    ctx.globalAlpha = 1 - dist / connectionDistance;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawConnections();

        animId = requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) {
            cancelAnimationFrame(animId);
            ctx.clearRect(0, 0, width, height);
        } else {
            animate();
        }
    });
}


/* PROJECT FILTERS — filtra proyectos por categoría */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Quitar active de todos los botones y poner al clickeado
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            projectItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                const matches = filter === 'all' || category === filter;

                if (matches) {
                    item.classList.remove('hidden');
                    // Forzar animación de entrada al mostrar
                    item.classList.add('reveal', 'is-visible');
                    item.style.animationDelay = `${index * 60}ms`;
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

/* PWA — registrar service worker */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        const swUrl = new URL('./service-worker.js', document.baseURI).href;
        navigator.serviceWorker.register(swUrl)
            .then((registration) => {
                console.log('Service Worker registrado:', registration.scope);
            })
            .catch((error) => {
                console.error('Error al registrar Service Worker:', error);
            });
    });
}
