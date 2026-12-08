import { Link } from 'react-router-dom';

export default function SiteFooter({ home = false }) {
    const topLink = home ? '/#home' : '/';

    return (
        <footer className="site-footer">
            <div className="footer-container">
                <Link to={topLink} className="footer-logo">
                    B | C<span>.</span>
                </Link>

                <p className="footer-copy">
                    Designed &amp; built with curiosity.
                </p>

                <Link to={topLink} className="back-to-top">
                    BACK TO TOP ↑
                </Link>
            </div>

            <p className="footer-bottom">
                © 2026 BEYOND THE CODE. ALL RIGHTS RESERVED.
            </p>
        </footer>
    );
}
