// What can be edited in the admin panel, and which fields each form shows.
export const sections = [
    {
        name: 'projects',
        label: 'Projects',
        one: 'project',
        addFirst: true,
        heading: (item) => item.title,
        summary: (item) => item.info,
        fields: [
            { name: 'title', label: 'Title', required: true, maxLength: 60 },
            { name: 'info', label: 'Category', required: true, maxLength: 40, hint: 'For example: Web Application' },
            { name: 'desc', label: 'Short description', type: 'textarea', required: true, maxLength: 200 },
            { name: 'problem', label: 'The challenge', type: 'textarea', required: true, maxLength: 1000 },
            { name: 'techStack', label: 'Tools used', type: 'list', hint: 'Separate them with commas' },
            { name: 'image', label: 'Picture', type: 'image' },
            { name: 'link', label: 'Link', type: 'url', hint: 'A case study on your portfolio, or the live website. Leave empty to link to your portfolio' },
        ],
    },
    {
        name: 'services',
        label: 'Services',
        one: 'service',
        heading: (item) => item.title,
        summary: (item) => item.desc,
        fields: [
            { name: 'title', label: 'Title', required: true, maxLength: 60 },
            { name: 'desc', label: 'Description', type: 'textarea', required: true, maxLength: 300 },
            { name: 'stats', label: 'Small orange line', maxLength: 60, hint: 'For example: n8n / Make / Zapier' },
        ],
    },
    {
        name: 'faqs',
        label: 'Questions',
        one: 'question',
        heading: (item) => item.question,
        summary: (item) => item.answer,
        fields: [
            { name: 'question', label: 'Question', required: true, maxLength: 150 },
            { name: 'answer', label: 'Answer', type: 'textarea', required: true, maxLength: 1500 },
        ],
    },
    {
        name: 'testimonials',
        label: 'Testimonials',
        one: 'testimonial',
        note: 'Only add real client quotes, with their written permission. This section stays hidden on the site until you add one.',
        heading: (item) => item.name,
        summary: (item) => item.text,
        fields: [
            { name: 'name', label: 'Name', required: true, maxLength: 60 },
            { name: 'role', label: 'Job title and company', maxLength: 80 },
            { name: 'text', label: 'What they said', type: 'textarea', required: true, maxLength: 800 },
            { name: 'image', label: 'Photo', type: 'image' },
        ],
    },
];

export const settingsFields = [
    { name: 'heroText', label: 'Text under the main title', type: 'textarea', required: true, maxLength: 250, hint: 'Put ** on both sides of words to show them in white' },
    { name: 'servicesIntro', label: 'Line under "Our Capabilities"', maxLength: 150 },
    { name: 'projectsIntro', label: 'Line under "Selected Projects"', maxLength: 150 },
    { name: 'faqIntro', label: 'Line under "Common Queries"', maxLength: 150 },
    { name: 'contactText', label: 'Text beside the contact buttons', type: 'textarea', maxLength: 250 },
    { name: 'email', label: 'Contact email', type: 'email', required: true },
    { name: 'bookingUrl', label: 'Booking link', type: 'url', required: true, hint: 'Used once the site is launched' },
    { name: 'founderUrl', label: '"Meet the Founder" link', type: 'url', required: true },
];
