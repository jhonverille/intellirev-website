import React, { useState } from 'react';
import { Mail, Calendar, ExternalLink } from 'lucide-react';
import { PopupModal } from 'react-calendly';
import { site } from '../../config/site';


const ContactSection = () => {
    const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

    return (
        <section id="contact" className="relative py-32 px-6 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
            >
                <source src="/contact-bg.mp4" type="video/mp4" />
            </video>

            {/* Background Overlay for depth */}
            <div className="absolute inset-0 bg-[#000000]/40 z-1" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#000000] to-transparent z-1" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#000000] to-transparent z-1" />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
                <div className="flex-1 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                        Let&apos;s <br /> <span className="text-orange-500">Talk.</span>
                    </h2>
                    <p className="text-gray-400 max-w-md text-lg font-medium mt-4">
                        {site.launched
                            ? 'Tell us what you would like to automate, or book a call.'
                            : 'We are getting ready to launch. Email us about what you would like to automate.'}
                    </p>
                </div>

                <div className="flex-1 w-full">
                    <div className="glass p-8 md:p-12 rounded-[40px] orange-glow space-y-4">
                        <a
                            href={`mailto:${site.email}?subject=${encodeURIComponent('Automation inquiry')}`}
                            className="w-full py-5 px-6 bg-orange-500 text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all flex items-center justify-center gap-3"
                        >
                            <Mail size={18} /> Email Us
                        </a>
                        {site.launched && (
                            <button
                                type="button"
                                onClick={() => setIsCalendlyOpen(true)}
                                className="w-full py-5 px-6 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-3 cursor-pointer"
                            >
                                <Calendar size={18} /> Book a Call
                            </button>
                        )}
                        <a
                            href={site.founderUrl}
                            className="w-full py-5 px-6 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                        >
                            <ExternalLink size={18} /> Meet the Founder
                        </a>
                        <p className="text-center text-gray-400 text-sm pt-2">{site.email}</p>
                    </div>
                </div>
            </div>

            <PopupModal
                url={site.bookingUrl}
                onModalClose={() => setIsCalendlyOpen(false)}
                open={isCalendlyOpen}
                rootElement={document.getElementById('root')}
            />
        </section>
    );
};

export default ContactSection;
