import React, { useCallback, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectModal from './ProjectModal';

// Real projects by Jhon Verille, as described on portfolio.intellirev.space
const projects = [
    {
        title: "AI Mock Call Simulator",
        info: "AI Application",
        desc: "Lets sales and support agents practice calls out loud with an AI customer, then scores them.",
        problem: "New agents usually learn on real customers. Role-play with a manager takes two people, is hard to repeat, and the feedback depends on who is listening.",
        techStack: ["JavaScript", "Firebase", "OpenRouter", "ElevenLabs"],
        image: "/projects/mock-call-simulator.webp",
        link: "https://portfolio.intellirev.space/projects/kZge9G7vvQlUJe4WiKHO"
    },
    {
        title: "Townhall",
        info: "Web Application",
        desc: "Brings company news, departments, recognition and perks into one place.",
        problem: "Company news, team information and recognition usually end up scattered across chat threads and spreadsheets. Updates get buried, and good work goes unnoticed.",
        techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
        image: "/projects/townhall.webp",
        link: "https://portfolio.intellirev.space/projects/GaNLD2cG0TxwdhXz8hQT"
    },
    {
        title: "Resume Screening",
        info: "Human Resources",
        desc: "Automates the first review of incoming job applications.",
        problem: "HR teams were overwhelmed by a high volume of applications, spending hours screening resumes by hand and struggling to see which recruitment channels worked best.",
        techStack: ["n8n", "Google Forms", "Google Sheets"]
    },
    {
        title: "Interview Scheduling",
        info: "Human Resources",
        desc: "Coordinates interview bookings without the back-and-forth.",
        problem: "Coordinating interviews was manual and error-prone, with HR staff juggling emails, calendar invites and Zoom links.",
        techStack: ["n8n", "Google Sheets", "Google Calendar"]
    },
    {
        title: "Invoice Tracking",
        info: "Finance",
        desc: "Tracks invoices and payments, and handles follow-ups.",
        problem: "Inconsistent invoicing, missed payments and slow manual follow-ups were hurting cash flow and client relationships.",
        techStack: ["n8n", "Google Sheets", "Gmail"]
    },
    {
        title: "Social Media Content",
        info: "Marketing",
        desc: "Keeps a daily posting schedule running.",
        problem: "Keeping up a consistent daily presence took too much time, which led to missed posts and ignored seasonal trends.",
        techStack: ["n8n", "Facebook Graph API", "Google Sheets"]
    },
    {
        title: "Messenger Chatbot",
        info: "AI Chatbot",
        desc: "Answers vehicle inquiries and books appointments in Messenger.",
        problem: "A car dealership was losing leads to slow replies and disorganized appointment scheduling on Facebook Messenger.",
        techStack: ["n8n", "Facebook Messenger API", "Meta Graph API"]
    }
];

const ProjectGallery = () => {
    const constraintsRef = useRef(null);
    const [width, setWidth] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);
    const carouselRef = useRef();
    const closeProject = useCallback(() => setSelectedProject(null), []);

    useEffect(() => {
        const updateWidth = () => {
            if (carouselRef.current) {
                setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    return (
        <section id="work" className="py-32 px-6 bg-[#050505] overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-7xl mx-auto"
            >
                <div className="mb-20 text-right">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                        Selected <span className="text-orange-500">Projects</span>
                    </h2>
                    <p className="text-gray-500 max-w-xl ml-auto text-lg font-medium mt-4">
                        Automations and apps built by our founder, Jhon Verille. <br />
                        <span className="text-orange-500/50 text-sm uppercase tracking-widest font-bold">Swipe or drag to explore →</span>
                    </p>
                </div>

                <motion.div
                    ref={constraintsRef}
                    className="relative"
                >
                    <motion.div
                        ref={carouselRef}
                        drag="x"
                        dragConstraints={{ right: 0, left: -width }}
                        whileTap={{ cursor: "grabbing" }}
                        className="flex gap-10 cursor-grab px-4 pb-10"
                    >
                        {projects.map((project, i) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, x: 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.1,
                                    type: "spring",
                                    stiffness: 50
                                }}
                                className="min-w-[300px] md:min-w-[450px] group relative h-[500px] overflow-hidden rounded-3xl shrink-0"
                            >
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                                <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="absolute inset-0 flex flex-col justify-end p-10 z-20 space-y-4">
                                    <span className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.3em]">{project.info}</span>
                                    <h3 className="text-3xl font-black uppercase tracking-tighter">{project.title}</h3>
                                    {/* Always visible on touch screens; revealed on hover or keyboard focus elsewhere */}
                                    <p className="text-gray-400 text-sm font-medium transition duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                                        {project.desc}
                                    </p>
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="w-fit px-6 py-2 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all mt-4"
                                    >
                                        View Project
                                    </button>
                                </div>

                                {/* Visual Support */}
                                <div className="absolute inset-0 -z-0 bg-[#0a0a0a] flex items-center justify-center">
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            loading="lazy"
                                            draggable={false}
                                            className="absolute inset-x-0 top-0 w-full h-[58%] object-cover object-top opacity-80 [mask-image:linear-gradient(to_bottom,black_40%,transparent_92%)] group-hover:scale-105 transition-transform duration-700"
                                            alt={project.title}
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-orange-500/5 to-transparent flex items-center justify-center">
                                            <div className="w-40 h-40 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
                                            <div className="absolute w-20 h-20 border border-orange-500/10 rounded-full animate-[spin_5s_linear_infinite_reverse]" />
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Project Modal Overlay */}
            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={closeProject}
            />
        </section>
    );
};

export default ProjectGallery;
