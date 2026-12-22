import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { site } from '../../config/site';

const faqs = [
    // Shown only until launch
    ...(site.launched ? [] : [{
        question: "Are you taking on clients yet?",
        answer: "Not yet. We are getting ready to launch. You can email us in the meantime and tell us what you would like to automate."
    }]),
    {
        question: "What can you automate?",
        answer: "Repetitive work that moves information between apps, such as screening resumes, scheduling interviews, tracking invoices, posting to social media and answering common customer questions."
    },
    {
        question: "Which tools do you work with?",
        answer: "Mainly n8n, Make, Zapier and GoHighLevel, along with AI models for chatbots and voice agents."
    },
    {
        question: "Who is behind Intellirev?",
        answer: `Intellirev was founded by ${site.founder}, an automation specialist from the Philippines.`
    }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-white/5">
            <button
                onClick={onClick}
                className="w-full py-8 flex justify-between items-center text-left group"
            >
                <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-orange-500' : 'text-white group-hover:text-orange-500/80'}`}>
                    {question}
                </span>
                <span className={`p-2 rounded-full border transition-all ${isOpen ? 'border-orange-500 bg-orange-500 text-black' : 'border-white/10 group-hover:bg-white/5'}`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 text-gray-500 leading-relaxed font-medium">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="py-32 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-20 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                        Common <span className="text-orange-500">Queries</span>
                    </h2>
                    <p className="text-gray-500 text-lg font-medium">
                        A few things people ask.
                    </p>
                </div>

                <div className="glass rounded-[40px] p-8 md:p-12">
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={faq.question}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === i}
                            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
