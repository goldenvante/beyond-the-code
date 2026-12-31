import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ChapterRail from '../components/ChapterRail.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { asset, projectFilters, projects } from '../data/projects.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useMagnetic } from '../hooks/useMagnetic.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useProjectPreview } from '../hooks/useProjectPreview.js';
import { useReveal } from '../hooks/useReveal.js';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experiments', 'contact'];

const REVEAL_SELECTOR = [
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

const MARQUEE_WORDS = [
    'Build.', 'Evolve.', 'Create.', 'Design.', 'Code.',
    'Explore.', 'Experiment.', 'Develop.', 'Craft.', 'Ship.',
    'Iterate.', 'Learn.', 'Grow.', 'Connect.', 'Innovate.'
];

const SOCIAL_LINKS = [
    {
        label: 'GitHub',
        href: 'https://github.com/goldenvante',
        icon: asset('assets/icons/github (1).png')
    },
    {
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/maferdevs',
        icon: asset('assets/icons/linkedin.png')
    },
    {
        label: 'Email',
        href: 'mailto:mafer98x@outlook.com',
        icon: asset('assets/icons/email.png')
    }
];

export default function HomePage() {
    const activeId = useActiveSection(SECTION_IDS);
    const [filter, setFilter] = useState('all');

    const heroRef = useRef(null);
    const visualRef = useRef(null);
    const listRef = useRef(null);
    const previewRef = useRef(null);
    const previewImageRef = useRef(null);
    const previewMetaRef = useRef(null);
    const hasMountedFilter = useRef(false);

    usePageMeta({
        title: 'Beyond the Code | Portfolio',
        description: "Beyond the Code — Fernanda's full-stack developer portfolio. Building applications with React, Node.js, PostgreSQL, APIs and relational databases."
    });

    useReveal(REVEAL_SELECTOR);
    useMagnetic();
    useProjectPreview({
        listRef,
        previewRef,
        imageRef: previewImageRef,
        metaRef: previewMetaRef,
        deps: [filter]
    });

    /* HERO — SUBTLE POINTER PARALLAX */
    useEffect(() => {
        const hero = heroRef.current;
        const visual = visualRef.current;

        if (!hero || !visual) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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

        const onReducedMotionChange = () => {
            if (reducedMotion.matches) resetPointer();
        };

        hero.addEventListener('pointermove', onPointerMove);
        hero.addEventListener('pointerleave', resetPointer);
        reducedMotion.addEventListener('change', onReducedMotionChange);

        return () => {
            hero.removeEventListener('pointermove', onPointerMove);
            hero.removeEventListener('pointerleave', resetPointer);
            reducedMotion.removeEventListener('change', onReducedMotionChange);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);

    /* Replay the entrance animation when the filter changes. */
    useEffect(() => {
        if (!hasMountedFilter.current) {
            hasMountedFilter.current = true;
            return;
        }

        const list = listRef.current;
        if (!list) return;

        let visibleIndex = 0;

        list.querySelectorAll('.project-item').forEach((item) => {
            if (item.style.display === 'none') return;

            item.style.animationDelay = `${visibleIndex * 60}ms`;
            item.classList.remove('is-visible');
            void item.offsetWidth;
            item.classList.add('reveal', 'is-visible');
            visibleIndex += 1;
        });
    }, [filter]);

    return (
        <>
            <a href="#main-content" className="skip-link">Skip to content</a>

            <SiteHeader variant="home" activeId={activeId} />

            <main id="main-content">

                {/* HERO SECTION */}
                <section className="hero" id="home" ref={heroRef}>
                    <div className="hero-layout">
                        <div className="hero-content">
                            <p className="hero-eyebrow">
                                <span className="hero-status" aria-hidden="true" />
                                WELCOME TO THE DIGITAL SPACE
                            </p>

                            <h1>
                                Beyond the code<span>.</span>
                            </h1>

                            <h2>
                                More than code. A continuous evolution.
                            </h2>

                            <p className="hero-description">
                                Exploring, experimenting and building
                                digital experiences through code and creativity.
                            </p>

                            <Link to="/#projects" className="hero-button">
                                Explore the work <span>↗</span>
                            </Link>
                        </div>

                        {/* ABSTRACT VISUAL */}
                        <div className="hero-visual" aria-hidden="true" ref={visualRef}>
                            <div className="hero-orbit orbit-one" />
                            <div className="hero-orbit orbit-two" />
                            <div className="hero-orbit orbit-three" />

                            <div className="hero-core">
                                <span>B | C</span>
                            </div>

                            <span className="visual-coordinate coordinate-one">
                                01 | EXPLORE
                            </span>

                            <span className="visual-coordinate coordinate-two">
                                CREATIVE DEVELOPMENT
                            </span>

                            <span className="visual-cross">+</span>
                        </div>
                    </div>

                    <div className="hero-scroll">
                        <span>SCROLL TO EXPLORE</span>
                        <span aria-hidden="true">↓</span>
                    </div>

                    <span className="hero-index" aria-hidden="true">
                        PORTFOLIO — 2026
                    </span>
                </section>

                {/* EDITORIAL MARQUEE */}
                <div className="editorial-marquee" aria-hidden="true">
                    <div className="marquee-track">
                        {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, index) => (
                            <span key={`${word}-${index}`}>{word}</span>
                        ))}
                    </div>
                </div>

                {/* ABOUT SECTION */}
                <section className="about" id="about">
                    <div className="about-container">
                        <div className="about-header">
                            <p className="section-label">01 | ABOUT ME</p>

                            <h2>
                                The developer behind the code<span>.</span>
                            </h2>
                        </div>

                        <div className="about-content">
                            <div className="about-text">
                                <div className="about-description">
                                    <p>
                                        I'm a Software Development &amp; Networks Engineer
                                        focused on building full-stack applications.
                                        I work across interfaces, APIs and data, with
                                        an emphasis on relational databases.
                                    </p>
                                    <p>
                                        I develop applications with React and Node.js,
                                        integrate APIs and organize information through
                                        PostgreSQL and relational database technologies.
                                        I'm always learning and applying new tools to
                                        real projects.
                                    </p>
                                </div>

                                <div className="approach-and-image">
                                    <div className="about-approach">
                                        <p className="approach-label">MY APPROACH</p>

                                        <ul>
                                            <li>Explore.</li>
                                            <li>Experiment.</li>
                                            <li>Build.</li>
                                            <li>Evolve.</li>
                                        </ul>
                                    </div>

                                    <div className="about-image">
                                        <img
                                            src={asset('assets/images/about-silhouette.png')}
                                            alt="A female silhouette facing an abstract light"
                                        />
                                    </div>
                                </div>

                                <div className="about-education">
                                    <p className="approach-label">EDUCATION</p>

                                    <ul className="timeline">
                                        <li>
                                            <span className="date">2026</span>
                                            <h3>The Odin Project</h3>
                                            <p>Full Stack JavaScript — Web development curriculum focused on HTML, CSS, JavaScript, Node.js and databases.</p>
                                        </li>
                                        <li>
                                            <span className="date">2023-2026</span>
                                            <h3>Software Development and Networking Engineering</h3>
                                            <p>Universidad del Valle de México.</p>
                                        </li>
                                    </ul>
                                </div>

                                <div className="about-experience">
                                    <p className="approach-label">EXPERIENCE</p>

                                    <ul className="timeline">
                                        <li>
                                            <span className="date">Jul 2026-Jan 2027</span>
                                            <h3>Software Development Intern — Sordo Madaleno</h3>
                                            <p>License consolidation through data collection, cleaning, deduplication, organization and documentation.</p>
                                        </li>
                                        <li>
                                            <span className="date">Present</span>
                                            <h3>Frontend Developer (Personal Projects)</h3>
                                            <p>Design and development of interactive web interfaces, browser-based applications and games using HTML, CSS and JavaScript.</p>
                                        </li>
                                        <li>
                                            <span className="date">2026</span>
                                            <h3>Collaborative Projects — The Odin Project</h3>
                                            <p>Collaboration on group projects focused on version control with Git, teamwork and deployment on GitHub Pages.</p>
                                        </li>
                                    </ul>
                                </div>

                                <a href={asset('assets/cv.pdf')} className="cv-button" download>
                                    Download CV <span>↓</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SKILLS SECTION */}
                <section className="skills" id="skills">
                    <div className="skills-container">
                        <div className="skills-header">
                            <p className="section-label">02 | SKILLS</p>

                            <h2>
                                What I know. What I'm exploring<span>.</span>
                            </h2>
                        </div>

                        <div className="skills-content">
                            <div className="skill-group">
                                <p className="skill-label">COMFORTABLE WITH</p>

                                <div className="skill-list">
                                    <span>HTML</span>
                                    <span>CSS</span>
                                    <span>Java</span>
                                    <span>JavaScript</span>
                                    <span>GitHub</span>
                                    <span>VS Code</span>
                                </div>
                            </div>

                            <div className="skill-group">
                                <p className="skill-label">CURRENTLY EXPLORING</p>

                                <div className="skill-list">
                                    <span>React</span>
                                    <span>Node.js</span>
                                    <span>PostgreSQL</span>
                                    <span>C++</span>
                                    <span>C#</span>
                                    <span>Python</span>
                                    <span>SQL</span>
                                    <span>MySQL</span>
                                    <span>Git</span>
                                </div>

                                <p className="skill-note">
                                    Learning through practice, experimentation
                                    and AI-assisted exploration.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PROJECTS SECTION */}
                <section className="projects" id="projects">
                    <div className="projects-container">
                        <div className="projects-header">
                            <p className="section-label">03 | SELECTED WORK</p>

                            <h2>
                                Things I've built<span>.</span>
                            </h2>

                            <p className="projects-description">
                                A collection of experiments and ideas brought
                                to life through code.
                            </p>
                        </div>

                        {/* PROJECT FILTERS */}
                        <div className="project-filters">
                            {projectFilters.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={`filter-btn${filter === option.value ? ' active' : ''}`}
                                    data-filter={option.value}
                                    onClick={() => setFilter(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>

                        {/* PROJECT LIST */}
                        <div className="projects-list" ref={listRef}>
                            {projects.map((project) => {
                                const isVisible = filter === 'all' || project.filter === filter;

                                return (
                                    <Link
                                        key={project.slug}
                                        to={`/projects/${project.slug}`}
                                        className="project-item"
                                        data-category={project.filter}
                                        data-preview={project.image}
                                        style={{ display: isVisible ? undefined : 'none' }}
                                    >
                                        <span className="project-number">{project.number}</span>
                                        <span className="project-name">{project.name}</span>
                                        <span className="project-category">{project.category}</span>
                                        <span className="project-arrow">↗</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* EXPERIMENTS SECTION */}
                <section className="experiments" id="experiments">
                    <div className="experiments-container">
                        <div className="experiments-header">
                            <p className="section-label">04 | THE PLAYGROUND</p>

                            <h2>
                                Curiosity in motion<span>.</span>
                            </h2>

                            <p className="experiments-description">
                                A space for ideas, creative coding and things
                                worth exploring beyond the expected.
                            </p>
                        </div>

                        <div className="experiments-content">
                            <div className="experiment-intro">
                                <span className="experiment-indicator" />

                                <p>ALWAYS EXPLORING. NEVER FINISHED.</p>
                            </div>

                            <div className="experiment-message">
                                <h3>
                                    Not everything needs
                                    to become a project<span>.</span>
                                </h3>

                                <p>
                                    Some ideas are simply meant to be explored.
                                    This is where experimentation begins.
                                </p>
                            </div>

                            <div className="experiment-tags">
                                <span>CSS MOTION</span>
                                <span>INTERACTIVE IDEAS</span>
                                <span>JAVASCRIPT</span>
                                <span>CREATIVE CODING</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CONTACT SECTION */}
                <section className="contact" id="contact">
                    <div className="contact-container">
                        <p className="section-label">05 | GET IN TOUCH</p>

                        <div className="contact-content">
                            <h2>
                                Have an idea?
                                <span>Let's connect.</span>
                            </h2>

                            <p className="contact-description">
                                I'm always open to new ideas, meaningful conversations
                                and opportunities to keep learning and creating.
                            </p>

                            <form
                                action="https://formspree.io/f/mbgonlkn"
                                method="POST"
                                className="contact-form"
                            >
                                <div className="form-group">
                                    <label htmlFor="contact-name">Full name</label>
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        placeholder="Your full name"
                                        required
                                        aria-required="true"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-email">Email address</label>
                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        placeholder="you@email.com"
                                        required
                                        aria-required="true"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="contact-message">Your message</label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows="5"
                                        placeholder="Tell me about your project or idea"
                                        required
                                        aria-required="true"
                                    />
                                </div>

                                <button type="submit" className="contact-button" aria-label="Send contact message">
                                    Send message
                                </button>
                            </form>

                            <div className="social-links">
                                {SOCIAL_LINKS.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        className="social-icon"
                                        aria-label={social.label}
                                    >
                                        <img src={social.icon} alt={social.label} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <SiteFooter home />
            <ChapterRail activeId={activeId} />

            <div className="project-preview" aria-hidden="true" ref={previewRef}>
                <img alt="" decoding="async" ref={previewImageRef} />
                <span className="project-preview-meta" ref={previewMetaRef} />
            </div>
        </>
    );
}
