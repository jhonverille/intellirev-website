import { site } from './site';

// The content the site starts with. Once a section is saved in the admin panel (/admin),
// the saved version replaces the one here. This stays as the backup if the database can't be reached.
export const defaultContent = {
    settings: {
        // Words between ** are shown in white
        heroText: 'We connect your apps, automate repetitive work and build **AI assistants** that help your team.',
        servicesIntro: 'What we build.',
        projectsIntro: 'Automations and apps built by our founder, Jhon Verille.',
        faqIntro: 'A few things people ask.',
        contactText: site.launched
            ? 'Tell us what you would like to automate, or book a call.'
            : 'We are getting ready to launch. Email us about what you would like to automate.',
        email: 'intellirev.space@gmail.com',
        bookingUrl: 'https://calendly.com/intellirev-space',
        founderUrl: 'https://portfolio.intellirev.space',
    },

    services: [
        {
            id: "24-7-ai-chatbot",
            title: "24/7 AI Chatbot",
            desc: "Answers common customer questions day or night, and hands over the rest.",
            stats: "RAG / Vector search"
        },
        {
            id: "automated-workflows",
            title: "Automated Workflows",
            desc: "Connects your apps so repetitive work runs on its own.",
            stats: "n8n / Make / Zapier"
        },
        {
            id: "ai-powered-seo",
            title: "AI-Powered SEO",
            desc: "AI-assisted keyword research and website audits.",
            stats: "Keywords / Audits"
        },
        {
            id: "ai-content-generation",
            title: "AI Content Generation",
            desc: "Drafts and schedules social posts that match your brand.",
            stats: "Text / Image / Video"
        }
    ],

    // Real projects by Jhon Verille, as described on portfolio.intellirev.space
    projects: [
        {
            id: "ai-mock-call-simulator",
            title: "AI Mock Call Simulator",
            info: "AI Application",
            desc: "Lets sales and support agents practice calls out loud with an AI customer, then scores them.",
            problem: "New agents usually learn on real customers. Role-play with a manager takes two people, is hard to repeat, and the feedback depends on who is listening.",
            techStack: ["JavaScript", "Firebase", "OpenRouter", "ElevenLabs"],
            image: "/projects/mock-call-simulator.webp",
            link: "https://portfolio.intellirev.space/projects/kZge9G7vvQlUJe4WiKHO"
        },
        {
            id: "townhall",
            title: "Townhall",
            info: "Web Application",
            desc: "Brings company news, departments, recognition and perks into one place.",
            problem: "Company news, team information and recognition usually end up scattered across chat threads and spreadsheets. Updates get buried, and good work goes unnoticed.",
            techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
            image: "/projects/townhall.webp",
            link: "https://portfolio.intellirev.space/projects/GaNLD2cG0TxwdhXz8hQT"
        },
        {
            id: "work-hub",
            title: "Work Hub",
            info: "Web Application",
            desc: "Keeps a team's tasks, projects, notes and links in one shared workspace.",
            problem: "Tasks, project files and notes were scattered across different apps, so finding things took time and work was easy to lose track of.",
            techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
            image: "/projects/work-hub.webp",
            link: "https://portfolio.intellirev.space/projects/aD8ThPwvfYHNilW88KgY"
        },
        {
            id: "zugba-grill",
            title: "Zugba Grill",
            info: "Restaurant Website",
            desc: "A demo restaurant website with an admin page for editing the menu.",
            problem: "Menus, prices and opening hours change often, and waiting on a developer for each update is slow. This demo, for a made-up restaurant, lets staff change them from an admin page.",
            techStack: ["React", "TypeScript", "Material UI", "Firebase"],
            image: "/projects/zugba-grill.webp",
            link: "https://zugba-grill-web.web.app"
        },
        {
            id: "resume-screening",
            title: "Resume Screening",
            info: "Human Resources",
            desc: "Automates the first review of incoming job applications.",
            problem: "HR teams were overwhelmed by a high volume of applications, spending hours screening resumes by hand and struggling to see which recruitment channels worked best.",
            techStack: ["n8n", "Google Forms", "Google Sheets"]
        },
        {
            id: "interview-scheduling",
            title: "Interview Scheduling",
            info: "Human Resources",
            desc: "Coordinates interview bookings without the back-and-forth.",
            problem: "Coordinating interviews was manual and error-prone, with HR staff juggling emails, calendar invites and Zoom links.",
            techStack: ["n8n", "Google Sheets", "Google Calendar"]
        },
        {
            id: "invoice-tracking",
            title: "Invoice Tracking",
            info: "Finance",
            desc: "Tracks invoices and payments, and handles follow-ups.",
            problem: "Inconsistent invoicing, missed payments and slow manual follow-ups were hurting cash flow and client relationships.",
            techStack: ["n8n", "Google Sheets", "Gmail"]
        },
        {
            id: "social-media-content",
            title: "Social Media Content",
            info: "Marketing",
            desc: "Keeps a daily posting schedule running.",
            problem: "Keeping up a consistent daily presence took too much time, which led to missed posts and ignored seasonal trends.",
            techStack: ["n8n", "Facebook Graph API", "Google Sheets"]
        },
        {
            id: "messenger-chatbot",
            title: "Messenger Chatbot",
            info: "AI Chatbot",
            desc: "Answers vehicle inquiries and books appointments in Messenger.",
            problem: "A car dealership was losing leads to slow replies and disorganized appointment scheduling on Facebook Messenger.",
            techStack: ["n8n", "Facebook Messenger API", "Meta Graph API"]
        }
    ],

    faqs: [
        {
            id: 'taking-clients',
            question: 'Are you taking on clients yet?',
            answer: 'Not yet. We are getting ready to launch. You can email us in the meantime and tell us what you would like to automate.',
        },
        {
            id: 'what-can-you-automate',
            question: 'What can you automate?',
            answer: 'Repetitive work that moves information between apps, such as screening resumes, scheduling interviews, tracking invoices, posting to social media and answering common customer questions.',
        },
        {
            id: 'which-tools',
            question: 'Which tools do you work with?',
            answer: 'Mainly n8n, Make, Zapier and GoHighLevel, along with AI models for chatbots and voice agents.',
        },
        {
            id: 'who-is-behind-intellirev',
            question: 'Who is behind Intellirev?',
            answer: 'Intellirev was founded by Jhon Verille Alterado, an automation specialist from the Philippines.',
        },
    ],

    // Real client quotes only, and only with the client's written permission.
    // The Testimonials section and its menu link stay hidden while this is empty.
    testimonials: [],
};
