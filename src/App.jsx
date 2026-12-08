import { Navigate, Route, Routes } from 'react-router-dom';
import CursorEffects from './components/CursorEffects.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import AboutPage from './pages/AboutPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import { projects } from './data/projects.js';

export default function App() {
    return (
        <>
            <ScrollManager />
            <ScrollProgress />
            <CursorEffects />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />

                <Route path="/projects/:slug" element={<ProjectPage />} />

                {/* Legacy static URLs from the previous HTML site. */}
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/about.html" element={<Navigate to="/about" replace />} />
                <Route path="/404.html" element={<Navigate to="/" replace />} />
                {projects.map((project) => (
                    <Route
                        key={`${project.slug}-legacy`}
                        path={`/projects/${project.slug}.html`}
                        element={<Navigate to={`/projects/${project.slug}`} replace />}
                    />
                ))}

                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}
