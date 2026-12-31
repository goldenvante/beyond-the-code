import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { asset } from '../data/projects.js';
import { useMagnetic } from '../hooks/useMagnetic.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReveal } from '../hooks/useReveal.js';

const REVEAL_SELECTOR = [
    '.about-header',
    '.about-description',
    '.about-approach',
    '.about-image'
].join(', ');

export default function AboutPage() {
    usePageMeta({
        title: 'About Me | Beyond the Code',
        description: 'About Fernanda — Software Development & Networks Engineer specializing in full-stack development, APIs and relational databases.'
    });

    useReveal(REVEAL_SELECTOR);
    useMagnetic();

    return (
        <>
            {/* CONCENTRIC WAVE BACKGROUND */}
            <div className="bg-waves" aria-hidden="true">
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
                <div className="wave" />
            </div>

            <a href="#main-content" className="skip-link">Skip to content</a>

            <SiteHeader variant="page" />

            <main id="main-content" className="project-detail about-page">
                <section className="about" id="about">
                    <div className="about-container">
                        <div className="about-header">
                            <p className="section-label">01 | ABOUT ME</p>
                            <h2>
                                The developer behind the code<span>.</span>
                            </h2>
                        </div>

                        <div className="about-content">
                            <div className="about-content-card">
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
                                                <span className="date">2025</span>
                                                <h3>Programming Fundamentals</h3>
                                                <p>Introduction to programming logic and problem solving with code.</p>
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
                                                <span className="date">2025</span>
                                                <h3>Collaborative Projects — The Odin Project</h3>
                                                <p>Collaboration on group projects focused on version control with Git, teamwork and deployment on GitHub Pages.</p>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="about-skills">
                                        <p className="approach-label">SKILLS</p>
                                        <div className="skill-list">
                                            <span>HTML5</span>
                                            <span>CSS3</span>
                                            <span>JavaScript</span>
                                            <span>React</span>
                                            <span>Node.js</span>
                                            <span>PostgreSQL</span>
                                            <span>C++</span>
                                            <span>C#</span>
                                            <span>Python</span>
                                            <span>SQL</span>
                                            <span>MySQL</span>
                                            <span>Git &amp; GitHub</span>
                                            <span>Responsive Design</span>
                                            <span>Accessibility (a11y)</span>
                                            <span>VS Code</span>
                                            <span>Node.js (basics)</span>
                                        </div>
                                    </div>

                                    <a href={asset('assets/cv.pdf')} className="cv-button" download>
                                        Download CV <span>↓</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </>
    );
}
