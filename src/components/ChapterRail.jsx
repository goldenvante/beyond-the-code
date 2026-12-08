import { Link } from 'react-router-dom';

const CHAPTERS = [
    { id: 'home', number: '00', name: 'Home' },
    { id: 'about', number: '01', name: 'About' },
    { id: 'skills', number: '02', name: 'Skills' },
    { id: 'projects', number: '03', name: 'Projects' },
    { id: 'experiments', number: '04', name: 'Playground' },
    { id: 'contact', number: '05', name: 'Contact' }
];

export default function ChapterRail({ activeId }) {
    return (
        <nav className="chapter-rail" aria-label="Page chapters">
            <ol>
                {CHAPTERS.map((chapter) => {
                    const isActive = activeId === chapter.id;

                    return (
                        <li key={chapter.id}>
                            <Link
                                to={`/#${chapter.id}`}
                                className={`chapter-link${isActive ? ' is-active' : ''}`}
                                aria-label={chapter.name}
                                aria-current={isActive ? 'true' : undefined}
                                title={`${chapter.number} — ${chapter.name}`}
                            >
                                <span className="chapter-label">{chapter.number}</span>
                                <span className="chapter-dot" aria-hidden="true" />
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
