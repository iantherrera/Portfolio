// All site copy lives here so a view is only layout. None of it is reactive;
// the components that filter it own that state.

const profile = {
    name: 'Ian Herrera',
    role: 'Full-Stack Software Engineer',
    headline: 'I build resilient, scalable web applications.',
    summary:
        'In my last role, I served as a full-stack developer working on a multi-tenant SaaS platform ' +
        'for business customers, their end users and thousands of connected devices. I worked my way ' +
        'up from entry-level to become a valuable asset to the team, building technical expertise and ' +
        'agentic development skills along the way. The soft skills and design eye I developed in ' +
        'previous careers complement my engineering skills to make me a well-rounded, capable member ' +
        'of any team.',
    location: 'Jeffersonville, Indiana — Louisville metro',
    availability: 'Open to new roles',
    headshot: '/Portfolio/images/headshot.jpg',
    email: 'iantherrera@gmail.com',
    github: 'https://github.com/iantherrera',
    linkedin: 'https://linkedin.com/in/iantherrera',
    resume: '/Portfolio/resume.pdf'
}

// Tags are capability axes rather than topic labels — the title already says
// the topic, and a tag per item would make the filter row longer than the list
const work = [
    {
        id: 'performance',
        title: 'Minutes to seconds',
        org: 'Virtual Peaker',
        tags: ['Performance', 'Back end'],
        problem:
            'The data-heavy tables program managers worked in every day took minutes to load.',
        approach:
            'Added pagination at the interface, then followed the cost down through the stack: the back-end ' +
            'APIs serving those tables, the business logic between, and the database queries underneath.',
        result: 'The same pages load in seconds.',
        stack: ['Vue', 'Node.js', 'Express', 'MySQL']
    },
    {
        id: 'idempotent-payments',
        title: 'Payments that run exactly once',
        org: 'Virtual Peaker',
        tags: ['Payments', 'Back end'],
        problem:
            'Incentive processing moves real money to end customers. A retry after a partial failure must ' +
            'not pay twice, and must not quietly pay nothing.',
        approach:
            'Made transaction processing idempotent and replayable, so a run can be repeated safely and ' +
            'reconciled afterward.',
        result: 'Incentive transactions that can be trusted and re-run.',
        stack: ['Node.js', 'MySQL', 'Tango']
    },
    {
        id: 'vehicle-integrations',
        title: 'Cars as connected devices',
        org: 'Virtual Peaker',
        tags: ['Integrations'],
        problem:
            'A vehicle is only a usable device once the platform can talk to it, and every manufacturer ' +
            'exposes a different API.',
        approach:
            'Engineered the Smartcar and Tesla integrations: connect a vehicle during signup, determine ' +
            'incentive eligibility from it, and trigger the messaging that follows.',
        result: 'Vehicles enrolled at signup and paid like any other device.',
        stack: ['Smartcar API', 'Tesla API', 'Node.js', 'Vue']
    },
    {
        id: 'messaging',
        title: 'Messaging at event scale',
        org: 'Virtual Peaker',
        tags: ['Integrations', 'Back end'],
        problem:
            'When an event starts, thousands of customers need to hear about it inside the same few ' +
            'minutes. At that scale the queue is the product.',
        approach:
            'Built and supported every customer-facing message on the platform, with Twilio for delivery ' +
            'and AWS SQS for queueing.',
        result: 'One messaging path behind every program on the platform.',
        stack: ['Twilio', 'AWS SQS', 'Node.js']
    },
    {
        id: 'reporting',
        title: 'Reporting managers trust',
        org: 'Virtual Peaker',
        tags: ['Front end'],
        problem:
            'Managers could configure an incentive program more easily than they could tell whether ' +
            'it had worked.',
        approach:
            'Overhauled the incentive program interfaces to widen what each tenant could configure, and rebuilt ' +
            'the reporting around them.',
        result: 'Participation, success and demand impact, visible to the managers running the programs.',
        stack: ['Vue', 'Node.js', 'MySQL']
    },
    {
        id: 'diagnostics',
        title: 'Logs worth reading',
        org: 'Virtual Peaker',
        tags: ['Platform'],
        problem:
            'Support tickets were slow to triage, because the logs did not say enough about what the platform ' +
            'had actually done.',
        approach:
            'Improved diagnostic logging across the platform, so the information needed to answer a ticket ' +
            'was in the log rather than in someone’s head.',
        result: 'Shorter debugging and faster ticket resolution.',
        stack: ['Node.js', 'Observability']
    },
    {
        id: 'agentic-coding',
        title: 'Faster to the right solution',
        org: 'Virtual Peaker',
        tags: ['Platform'],
        problem:
            'Most of a feature’s elapsed time went to the work around the code — understanding the ' +
            'problem, weighing the possible solutions, proving the chosen one with tests and getting it ' +
            'through review — rather than to writing it.',
        approach:
            'Brought agentic coding into that whole path: research, evaluating the candidate solutions, ' +
            'implementing the soundest one, writing its tests, and every round of code review.',
        result: 'Significantly shorter delivery cycles, with the same research and tests behind each change.',
        stack: ['Claude', 'GitHub Copilot']
    }
]

const projects = [
    {
        id: 'cinemafile',
        name: 'cinemafile',
        tagline:
            'Keep your own copy of the AFI top 100 — mark what you have seen, flag favorites, narrow the ' +
            'list to either, and drop the ones you never will.',
        detail:
            'A full-stack React application with accounts. Passwords are hashed with scrypt, each with its own ' +
            'salt and compared in constant time. Sessions live in httpOnly cookies backed by MongoDB, so a ' +
            'script on the page cannot read the credential and signing out invalidates it server-side. ' +
            'Server integration tests against a real mongod and component tests both run on every push.',
        stack: ['React 18', 'Vite', 'Express', 'MongoDB', 'Vitest', 'GitHub Actions'],
        image: '/Portfolio/images/projects/cinemafile.jpg',
        imageAlt:
            'cinemafile gallery view: a Show row filtering by All, Viewed or Favorite, above a grid of film ' +
            'posters on a near-black background, each card framed in gold with a rank plate, title, year ' +
            'and Viewed and Favorite toggles',
        repo: 'https://github.com/iantherrera/cinemafile'
    },
    {
        id: 'portfolio',
        name: 'This site',
        tagline: 'The portfolio you’re reading, rebuilt as a small Vue application.',
        detail:
            'Built with Vue 3 and the composition API, Vue Router for section routes, and Vite for bundling. ' +
            'The work browser filters reactively by tag and free text, and the design gallery and lightbox ' +
            'handle their own keyboard navigation. Component tests run in Vitest, with GitHub Actions building ' +
            'and deploying to Pages.',
        stack: ['Vue 3', 'Vue Router', 'Vite', 'Vitest', 'GitHub Actions'],
        image: '',
        imageAlt: '',
        repo: 'https://github.com/iantherrera/Portfolio'
    }
]

const experience = [
    {
        id: 'vp-se',
        role: 'Software Engineer',
        org: 'Virtual Peaker',
        place: 'Louisville, KY — Remote',
        period: 'Jul 2026 – Nov 2026',
        points: [
            {
                label: 'Performance & Full-Stack Optimization',
                text:
                    'Cut page load times on data-heavy tables from minutes to seconds by adding ' +
                    'pagination and tuning back-end REST APIs, business logic and MySQL queries.'
            },
            {
                label: 'Reliability & Financial Integrity',
                text:
                    'Engineered idempotent, replayable incentive transaction processing to prevent ' +
                    'duplicate payouts across retries.'
            },
            {
                label: 'Architecture & Code Quality',
                text:
                    'Contributed to architectural decisions, acted as cross-team platform resource, ' +
                    'and performed final code reviews before QA handoff on approved pull requests.'
            },
            {
                label: 'Engineering Velocity',
                text:
                    'Significantly reduced delivery cycles with AI coding tools (Claude, GitHub ' +
                    'Copilot) across research, solution evaluation, implementation, test writing ' +
                    'and code review.'
            }
        ]
    },
    {
        id: 'vp-jse',
        role: 'Junior Software Engineer',
        org: 'Virtual Peaker',
        place: 'Louisville, KY — Remote',
        period: 'Jul 2023 – Jul 2026',
        points: [
            {
                label: 'Full-Stack Product Delivery',
                text:
                    'Shipped features across the platform’s four web apps and its Relay customer ' +
                    'engagement suite.'
            },
            {
                label: 'Third-Party & EV Integrations',
                text:
                    'Engineered BYOD device workflows, including Smartcar and Tesla EV APIs, for ' +
                    'enrollment, eligibility validation and automated messaging.'
            },
            {
                label: 'Payouts & Analytics',
                text:
                    'Built per-tenant incentive payout flows (gift cards, checks) with Tango ' +
                    'integration, and overhauled program UIs and reporting for measuring program impact.'
            },
            {
                label: 'Asynchronous Messaging',
                text:
                    'Built all customer-facing messaging on Twilio and AWS SQS, with automated ' +
                    'enrollment and opt-out pipelines decoupled from core request paths.'
            },
            {
                label: 'Observability & Debugging',
                text:
                    'Expanded structured diagnostic logging to speed root-cause debugging and ' +
                    'support ticket resolution.'
            }
        ]
    },
    {
        id: 'vp-intern',
        role: 'Software Development Intern',
        org: 'Virtual Peaker',
        place: 'Louisville, KY — Remote',
        period: 'Mar 2023 – Jul 2023',
        points: [
            { text: 'Resolved bugs and delivered front-end UI refinements in an Agile workflow.' }
        ]
    },
    {
        id: 'gp',
        role: 'Technical Support Specialist',
        org: 'Global Payments Inc.',
        place: 'Jeffersonville, IN',
        period: 'Mar 2022 – Mar 2023',
        points: [
            {
                text:
                    'Resolved point-of-sale (POS) and payment processing issues for merchants, ' +
                    'including driver updates, troubleshooting and customer training.'
            }
        ]
    }
]

const education = [
    { id: 'cs50x', award: 'CS50x: Introduction to Computer Science', org: 'Harvard University, Online', year: 'Completed 2022' },
    { id: 'codelou', award: 'Web Development Program', org: 'Code Louisville', year: 'Graduated 2022' },
    // Neither degree was finished, so the year slot says what it was rather
    // than a date, which would only invite an age read of coursework this old.
    { id: 'uofl', award: 'Art Studio: graphic design and illustration', org: 'University of Louisville', year: 'Coursework' },
    { id: 'purdue', award: 'Computer Engineering', org: 'Purdue University', year: 'Coursework' }
]

const skills = [
    { id: 'languages', label: 'Languages & frameworks', items: ['JavaScript', 'Vue', 'React', 'Node.js', 'Express', 'Vite', 'HTML', 'CSS'] },
    { id: 'data', label: 'Databases', items: ['MySQL', 'MongoDB', 'Redis'] },
    { id: 'apis', label: 'APIs & integrations', items: ['REST APIs', 'AWS SQS', 'Twilio', 'Tango', 'Smartcar API', 'Tesla API'] },
    { id: 'tools', label: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'Mocha', 'Vitest', 'Claude', 'GitHub Copilot'] }
]

const about = [
    'I came to engineering the long way round. I started in Computer Engineering at Purdue, switched to ' +
    'Art Studio at the University of Louisville with a focus in graphic design and illustration, then ' +
    'spent years in hospitality. I returned to code at the end of 2021: CS50x first, then Code ' +
    'Louisville, then a support role at Global Payments that got me inside the industry. The ' +
    'internship that followed turned into a career.',

    'That route left me with three things I still use in software development. A designer’s eye for how ' +
    'an interface reads, which decides whether a user takes in a screen or has to decode it. Years of ' +
    'anticipating what a guest wanted before they asked, which is the same reflex that catches a ' +
    'requirement nobody wrote down. And a year of explaining technical problems to people ' +
    'under pressure, which turns out to be most of what code review and cross-team work are.',

    'I was born in the Philippines and raised in Kentucky, and I live just across the river from ' +
    'Louisville, in southern Indiana. My family and I share a love of the outdoors, and we have an ongoing ' +
    'project to visit every waterfall in Kentucky and Indiana — we’re nowhere near finished.'
]

const gallery = [
    { src: '/Portfolio/images/design/decca_flyer_2015.jpg', alt: 'Short film festival poster, 2015' },
    { src: '/Portfolio/images/design/uncorked_poster_2015.jpg', alt: 'Short film festival poster, 2015' },
    { src: '/Portfolio/images/design/prettygoslings_promo_2015.jpg', alt: 'Short film festival promotion, 2015' },
    { src: '/Portfolio/images/design/wesfest_poster_2015.jpg', alt: 'Multimedia festival event poster, 2015' },
    { src: '/Portfolio/images/design/wesfest_poster_2016.jpg', alt: 'Multimedia festival event poster, 2016' },
    { src: '/Portfolio/images/design/wesfest_subpromo_2016.jpg', alt: 'Multimedia festival sub-promotion, 2016' },
    { src: '/Portfolio/images/design/moulin_louge_poster_2016.jpg', alt: 'Multimedia festival event poster, 2016' },
    { src: '/Portfolio/images/design/reconstruction_logo.jpg', alt: 'REConstruction LLC logo design' },
    { src: '/Portfolio/images/design/gattaca_poster.jpg', alt: 'Experimental poster' },
    { src: '/Portfolio/images/design/setmefree_poster_2017.jpg', alt: 'Multimedia festival event poster, 2017' },
    { src: '/Portfolio/images/design/feva_modernad_2017.jpg', alt: 'Two-page promotional print advertisement, 2017' },
    { src: '/Portfolio/images/design/feva_prideguide_2018.jpg', alt: 'Two-page event promotional print advertisement, 2018' },
    { src: '/Portfolio/images/design/chewie_forceyall_tshirt.jpg', alt: 'T-shirt design' }
]

export function useContent() {
    return { profile, work, projects, experience, education, skills, about, gallery }
}
