import React from 'react';
import { motion } from 'framer-motion';

const services = [
    {
        title: "24/7 AI Chatbot",
        desc: "Answers common customer questions day or night, and hands over the rest.",
        iconName: "MessageSquare",
        stats: "RAG / Vector search"
    },
    {
        title: "Automated Workflows",
        desc: "Connects your apps so repetitive work runs on its own.",
        iconName: "Zap",
        stats: "n8n / Make / Zapier"
    },
    {
        title: "AI-Powered SEO",
        desc: "AI-assisted keyword research and website audits.",
        iconName: "Search",
        stats: "Keywords / Audits"
    },
    {
        title: "AI Content Generation",
        desc: "Drafts and schedules social posts that match your brand.",
        iconName: "PenTool",
        stats: "Text / Image / Video"
    }
];

const ServicesSection = () => {
    return (
        <section id="services" className="relative py-32 px-6 overflow-hidden">
            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
            >
                <source src="/services-bg.mp4" type="video/mp4" />
            </video>

            {/* Background Overlays */}
            <div className="absolute inset-0 bg-black/40 z-1" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent z-1" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent z-1" />

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="mb-20 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                        Our <span className="text-orange-500">Capabilities</span>
                    </h2>
                    <p className="text-gray-500 max-w-xl text-lg font-medium">
                        What we build.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, i) => {

                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="glass p-8 rounded-3xl orange-glow-hover transition-all group"
                            >

                                <h3 className="text-xl font-bold mb-4 tracking-tight uppercase">{service.title}</h3>
                                <p className="text-gray-500 text-sm font-medium mb-10 leading-relaxed">
                                    {service.desc}
                                </p>
                                <div className="pt-6 border-t border-white/5">
                                    <span className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">{service.stats}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
