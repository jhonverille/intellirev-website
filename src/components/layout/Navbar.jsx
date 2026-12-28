import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PopupModal } from 'react-calendly';
import { site } from '../../config/site';
import { useContent } from '../../hooks/useContent';

const Navbar = () => {
    const { testimonials, settings } = useContent();
    const menu = ['Services', 'Work', ...(testimonials.length > 0 ? ['Testimonials'] : []), 'FAQ', 'Contact'];
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // Clear over the hero, solid once content scrolls underneath
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false);
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [menuOpen]);

    const getInTouch = () => {
        setMenuOpen(false);
        if (site.launched) setIsOpen(true);
        else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 px-5 md:px-10 border-b transition-[padding,background-color,border-color] duration-300 ${
                scrolled || menuOpen ? 'py-3 bg-black/90 backdrop-blur-md border-white/10' : 'py-6 border-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <a href="#home" className="flex items-center gap-2 group cursor-pointer">
                    <img src="/brand_full-144.webp" alt="Intellirev AI Logo" className="h-10 md:h-12 w-auto object-contain rounded-md transition-transform group-hover:scale-105" />
                    <span className="text-lg md:text-2xl whitespace-nowrap font-black tracking-tighter uppercase font-outfit group-hover:text-white transition-colors">
                        Intellirev <span className="text-orange-500">AI</span>
                    </span>
                </a>

                <div className="hidden md:flex items-center gap-10">
                    {menu.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={getInTouch}
                    className="hidden sm:block ml-auto mr-4 md:mx-0 px-4 md:px-6 py-2.5 whitespace-nowrap bg-orange-500 hover:bg-orange-600 text-black font-black rounded-full transition-all text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                >
                    {site.launched ? 'Book a Call' : 'Get in Touch'}
                </motion.button>

                <button
                    type="button"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="phone-menu"
                    onClick={() => setMenuOpen((open) => !open)}
                    className="md:hidden p-2.5 rounded-full border border-white/10 bg-white/5 text-white"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {menuOpen && (
                <div id="phone-menu" className="md:hidden pt-4 pb-3 flex flex-col">
                    {menu.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setMenuOpen(false)}
                            className="py-4 border-t border-white/10 text-sm font-bold uppercase tracking-widest text-gray-300"
                        >
                            {item}
                        </a>
                    ))}
                    <button
                        type="button"
                        onClick={getInTouch}
                        className="sm:hidden mt-3 py-4 bg-orange-500 text-black font-black rounded-full text-xs uppercase tracking-widest"
                    >
                        {site.launched ? 'Book a Call' : 'Get in Touch'}
                    </button>
                </div>
            )}

            <PopupModal
                url={settings.bookingUrl}
                onModalClose={() => setIsOpen(false)}
                open={isOpen}
                rootElement={document.getElementById('root')}
            />
        </motion.nav>
    );
};

export default Navbar;
