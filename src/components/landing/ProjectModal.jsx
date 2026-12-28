import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import ContentImage from '../common/ContentImage';

const linkLabel = (link) => {
    if (!link) return "See Our Founder's Portfolio";
    return link.startsWith('https://portfolio.intellirev.space/') ? 'Read the Full Case Study' : 'Visit the Website';
};

const ProjectModal = ({ project, isOpen, onClose }) => {
    const dialogRef = useRef(null);
    const closeRef = useRef(null);

    // While open: Escape closes, Tab stays inside, the page behind does not scroll.
    // On close, focus returns to the button that opened it.
    useEffect(() => {
        if (!isOpen) return undefined;

        const opener = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }
            if (event.key !== 'Tab' || !dialogRef.current) return;

            const items = dialogRef.current.querySelectorAll('a[href], button');
            const first = items[0];
            const last = items[items.length - 1];
            const outside = !dialogRef.current.contains(document.activeElement);
            if (event.shiftKey && (outside || document.activeElement === first)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (outside || document.activeElement === last)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
            opener?.focus?.({ preventScroll: true });
        };
    }, [isOpen, onClose]);

    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                    />

                    {/* Modal Content */}
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-title"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
                    >
                        {/* Close Button */}
                        <button
                            ref={closeRef}
                            type="button"
                            aria-label="Close project"
                            onClick={onClose}
                            className="absolute top-6 right-6 z-50 p-2 bg-black/70 hover:bg-black rounded-full border border-white/10 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Left Side: Visuals */}
                        <div className="w-full md:w-1/2 h-64 md:h-auto bg-[#0f0f0f] relative overflow-hidden flex items-center justify-center">
                            {project.image ? (
                                <ContentImage
                                    src={project.image}
                                    className="absolute inset-0 w-full h-full object-cover object-top opacity-80 [mask-image:linear-gradient(to_bottom,black_20%,transparent_65%)] md:[mask-image:linear-gradient(to_bottom,black_45%,transparent_80%)]"
                                    alt={project.title}
                                />
                            ) : (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
                                    {/* Abstract Visual Elements */}
                                    <div className="relative">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                            className="w-64 h-64 border border-orange-500/20 rounded-full flex items-center justify-center"
                                        >
                                            <div className="w-48 h-48 border border-white/5 rounded-full" />
                                        </motion.div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-32 h-32 bg-orange-500/20 blur-3xl rounded-full" />
                                            <span aria-hidden="true" className="font-outfit text-6xl font-black uppercase tracking-tighter opacity-10 select-none">
                                                {project.title.split(' ')[0]}
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />

                            <div className="absolute bottom-10 left-10 z-20">
                                <span className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.3em] mb-2 block">PROJECT SCOPE</span>
                                <h3 className="text-2xl font-black uppercase tracking-tighter">{project.title}</h3>
                            </div>
                        </div>

                        {/* Right Side: Content */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                            <div className="space-y-10">
                                {/* Header */}
                                <div>
                                    <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">{project.info}</span>
                                    <h2 id="project-title" className="text-4xl font-black uppercase tracking-tighter mt-2">{project.title}</h2>
                                    <p className="text-gray-400 mt-4 leading-relaxed font-medium">
                                        {project.desc}
                                    </p>
                                </div>

                                {/* Problem */}
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-3">The Challenge</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">
                                            {project.problem}
                                        </p>
                                    </div>
                                </div>

                                {/* Tech Stack */}
                                <div>
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Core Technology</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech, i) => (
                                            <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Actions */}
                                                                    <div className="pt-6 flex gap-4">
                                        <a
                                            href={project.link || "https://portfolio.intellirev.space/#projects"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-orange-500 hover:bg-orange-600 text-black px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                                        >
                                            {linkLabel(project.link)} <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
