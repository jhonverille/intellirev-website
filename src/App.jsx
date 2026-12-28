import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import ConcentricHero from './components/landing/ConcentricHero';
import ServicesSection from './components/landing/ServicesSection';
import ProjectGallery from './components/landing/ProjectGallery';
import Testimonials from './components/landing/Testimonials';
import FAQSection from './components/landing/FAQSection';
import ContactSection from './components/landing/ContactSection';
import { site } from './config/site';
import { ContentContext, useLatestContent } from './hooks/useContent';

// Loaded only at /admin, so visitors don't download it
const Admin = lazy(() => import('./components/admin/Admin'));

const LandingPage = () => {
    const content = useLatestContent();

    return (
        <ContentContext value={content}>
        <div className="relative overflow-hidden bg-[#000000]">
            {/* Background Ambience */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-orange-900/5 blur-[120px] rounded-full" />
            </div>

            <Navbar />
            <main>
                <ConcentricHero />
                <div className="relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-t from-orange-500/30 to-transparent" />
                    <ServicesSection />
                </div>
                <ProjectGallery />
                <Testimonials />
                <FAQSection />
                <ContactSection />
            </main>

            <footer className="py-20 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 grayscale brightness-50">
                        <img src="/brand_full-144.webp" alt="Intellirev AI Logo" className="h-8 w-auto object-contain rounded-sm" />
                        <span className="text-sm font-black uppercase tracking-tighter">Intellirev AI</span>
                    </div>
                    <p className="text-xs text-gray-500 text-center">
                        © 2026 Intellirev AI Solutions{site.launched ? '' : ' · Launching soon'}
                    </p>
                </div>
            </footer>

        </div>
        </ContentContext>
    );
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
                <Route path="/login" element={<Navigate to="/admin" replace />} />
                <Route path="*" element={<LandingPage />} />
            </Routes>
        </Router>
    );
}

export default App;