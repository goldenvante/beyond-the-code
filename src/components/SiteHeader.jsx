import { Link } from 'react-router-dom';

const HOME_LINKS = [
    { label: 'About', to: '/about' },
    { label: 'Skills', to: '/#skills', section: 'skills' },
    { label: 'Projects', to: '/#projects', section: 'projects' },
    { label: 'Experiments', to: '/#experiments', section: 'experiments' },
    { label: 'Contact', to: '/#contact', section: 'contact' }
];

const PAGE_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/#projects' },
    { label: 'Contact', to: '/#contact' }
];

export default function SiteHeader({ variant = 'home', activeId = '' }) {
    if (variant === 'project') {
        return (
            <header className="project-header">
                <Link to="/" className="logo">
                    B/C<span>.</span>
                </Link>

                <Link to="/#projects" className="back-link">
                    ← Back to projects
                </Link>
            </header>
        );
    }

    const links = variant === 'home' ? HOME_LINKS : PAGE_LINKS;

    return (
        <header className="site-header">
            <Link to={variant === 'home' ? '/#home' : '/'} className="logo">
                B | C<span>.</span>
            </Link>

            <nav className="main-navigation" aria-label="Main navigation">
                <ul>
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                className={
                                    link.section && activeId === link.section
                                        ? 'is-active'
                                        : undefined
                                }
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
