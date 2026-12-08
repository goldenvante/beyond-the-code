import { Link } from 'react-router-dom';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useMagnetic } from '../hooks/useMagnetic.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useReveal } from '../hooks/useReveal.js';

const REVEAL_SELECTOR = '.project-intro, .project-intro h1, .project-summary';

export default function NotFoundPage() {
    usePageMeta({
        title: '404 | Beyond the Code',
        description: 'Page not found — Beyond the Code Portfolio.'
    });

    useReveal(REVEAL_SELECTOR);
    useMagnetic();

    return (
        <>
            <a href="#main-content" className="skip-link">Skip to content</a>

            <SiteHeader variant="page" />

            <main id="main-content" className="project-detail">
                <section
                    className="project-intro"
                    style={{ textAlign: 'center', padding: '100px 10%' }}
                >
                    <p className="section-label">ERROR 404</p>

                    <h1>
                        Page not found<span>.</span>
                    </h1>

                    <p
                        className="project-summary"
                        style={{ maxWidth: '500px', margin: '24px auto' }}
                    >
                        It looks like this address doesn't exist or has moved.
                        But don't worry, we're here to help you get back.
                    </p>

                    <Link
                        to="/"
                        className="contact-button"
                        style={{ display: 'inline-block', marginTop: '32px' }}
                    >
                        Back to home
                    </Link>
                </section>
            </main>

            <SiteFooter />
        </>
    );
}
