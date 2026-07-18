import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { EmberParticles } from './components/EmberParticles';
import { EventLocation } from './components/EventLocation';
import { SponsorMarquee } from './components/SponsorMarquee';
import { Highlights } from './components/Highlights';
import { useScrollReveal } from './hooks/useScrollReveal';

// Route pages are code-split: each loads on navigation instead of bloating the
// initial home-page bundle. The home view (above) stays eager as the landing.
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Events = lazy(() => import('./pages/Events').then(m => ({ default: m.Events })));
const Sponsors = lazy(() => import('./pages/Sponsors').then(m => ({ default: m.Sponsors })));
const BoothBooking = lazy(() => import('./pages/BoothBooking').then(m => ({ default: m.BoothBooking })));
const Photos = lazy(() => import('./pages/Photos').then(m => ({ default: m.Photos })));
const Videos = lazy(() => import('./pages/Videos').then(m => ({ default: m.Videos })));
const Press = lazy(() => import('./pages/Press').then(m => ({ default: m.Press })));
const ContactUs = lazy(() => import('./pages/ContactUs').then(m => ({ default: m.ContactUs })));
const Volunteer = lazy(() => import('./pages/Volunteer').then(m => ({ default: m.Volunteer })));
const Family = lazy(() => import('./pages/Family').then(m => ({ default: m.Family })));


const Home = () => (
    <div>
        <Hero />
        <EventLocation />
        <Highlights />
        <SponsorMarquee />
    </div>
);

const NotFound = () => (
    <div className="not-found-page">
        <h1 className="not-found-title">404</h1>
        <p className="not-found-text">Page not found</p>
        <Link to="/" className="btn btn-primary btn-ripple">Back to Home</Link>
    </div>
);

const AppLayout = () => {
    const location = useLocation();
    useScrollReveal();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
            <div className="app-layout">
            <div className="ground-fire" aria-hidden="true" />
            {location.pathname === '/' && <EmberParticles />}
            <a href="#main-content" className="skip-to-content">Skip to content</a>
            <Navigation />
            <main id="main-content" className="app-main">
                    <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-busy="true" />}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/our-sponsors" element={<Sponsors />} />
                            <Route path="/photos" element={<Photos />} />
                            <Route path="/videos" element={<Videos />} />
                            <Route path="/media-coverage-and-press-releases" element={<Press />} />
                            <Route path="/contact-us" element={<ContactUs />} />
                            <Route path="/booth-booking" element={<BoothBooking />} />
                            <Route path="/volunteer" element={<Volunteer />} />
                            <Route path="/family" element={<Family />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Suspense>
            </main>
            <Footer />
        </div>
    );
};

function App() {
    return (
        <Router>
            <AppLayout />
        </Router>
    );
}

export default App;
