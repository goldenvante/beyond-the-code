import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import '../styles/main.css';
import '../styles/pages.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/*
 * GitHub Pages serves public/404.html for unknown paths. That page stores the
 * requested path in `?redirect=` and sends the visitor back to the app shell.
 * Restore the original URL before React Router reads the location.
 */
const redirect = new URLSearchParams(window.location.search).get('redirect');

if (redirect) {
    window.history.replaceState(null, '', `${base}${redirect}`);
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter basename={base || undefined}>
            <App />
        </BrowserRouter>
    </StrictMode>
);

/* The service worker is only useful for the production build. */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register(`${import.meta.env.BASE_URL}service-worker.js`)
            .catch((error) => {
                console.error('Service Worker registration failed:', error);
            });
    });
}
