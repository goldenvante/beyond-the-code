import { Link, useParams } from 'react-router-dom';
import ParticleNetwork from '../components/ParticleNetwork.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { getProject } from '../data/projects.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReveal } from '../hooks/useReveal.js';
import NotFoundPage from './NotFoundPage.jsx';

const REVEAL_SELECTOR = [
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

export default function ProjectPage() {
    const { slug } = useParams();
    const project = getProject(slug);

    usePageMeta({
        title: project ? `${project.title} | Beyond the Code` : '404 | Beyond the Code',
        description: project
            ? project.internalProject
                ? `Explore ${project.name}, an internal software development project completed during my internship.`
                : `Explore ${project.name}, built as part of The Odin Project curriculum.`
            : 'Page not found — Beyond the Code Portfolio.'
    });

    useReveal(REVEAL_SELECTOR);

    if (!project) {
        return <NotFoundPage />;
    }

    return (
        <>
            <ParticleNetwork />

            <SiteHeader variant="project" />

            <main className="project-detail">
                {/* PROJECT INTRO */}
                <section className="project-intro">
                    <p className="section-label">
                        PROJECT {project.number} | {project.category}
                    </p>

                    <h1>
                        {project.name}<span>.</span>
                    </h1>

                    <p className="project-summary">
                        {project.summary}
                    </p>
                </section>

                {/* PROJECT IMAGE */}
                <section className="project-image">
                    <img src={project.image} alt={project.imageAlt} />
                </section>

                {/* PROJECT OVERVIEW */}
                <section className="project-information">
                    <div className="project-description">
                        <p className="section-label">ABOUT THE PROJECT</p>

                        <h2>
                            Behind the build<span>.</span>
                        </h2>

                        {project.description.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>

                    <div className="project-meta">
                        {project.meta.map((item) => (
                            <div className="project-meta-item" key={item.label}>
                                <p className="skill-label">{item.label}</p>
                                <p>{item.value}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* DEVELOPMENT PROCESS */}
                <section className="project-process">
                    <div className="project-process-header">
                        <p className="section-label">THE PROCESS</p>
                        <h2>
                            What went into it<span>.</span>
                        </h2>
                    </div>

                    <div className="process-grid">
                        {project.process.map((step, index) => (
                            <article className="process-item" key={step.title}>
                                <span className="process-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <h3>{step.title}</h3>
                                <p>{step.body}</p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* LIVE VIEW */}
                <div className="live-view-container">
                    {project.liveUrl ? (
                        <a href={project.liveUrl} className="live-view">Live view</a>
                    ) : (
                        <p className="internal-project-note">
                            Internal project — no public demo
                        </p>
                    )}
                </div>

                {/* PROJECT REFLECTION */}
                <section className="project-reflection">
                    <p className="section-label">A THOUGHT TO TAKE AWAY</p>

                    <h2>
                        {project.reflection}<span>.</span>
                    </h2>
                </section>

                {/* BACK TO PROJECTS */}
                <Link to="/#projects" className="project-back">
                    ← Back to selected work
                </Link>
            </main>
        </>
    );
}
