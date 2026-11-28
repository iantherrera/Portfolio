// Every piece of content on the site lives here, so a view is only ever
// layout. Nothing below is reactive on its own: it is read once and the
// components that filter it own that state themselves.

const profile = {
    name: 'Ian Herrera',
    role: 'Software Engineer',
    headline: 'I build web applications that stay correct when they get busy.',
    summary:
        'Full-stack engineer with three years on a demand response platform serving utilities, ' +
        'thousands of their customers and thousands of managed devices. Promoted from intern to ' +
        'Software Engineer along the way. Strongest on the unglamorous work: slow queries, ' +
        'payments that must not run twice, and integrations with hardware that answers when it feels like it.',
    location: 'Jeffersonville, Indiana — Louisville metro',
    availability: 'Open to new roles',
    headshot: '/Portfolio/images/headshot.jpg',
    email: 'iantherrera@gmail.com',
    github: 'https://github.com/iantherrera',
    linkedin: 'https://linkedin.com/in/iantherrera'
}

const work = [
    {
        id: 'performance',
        title: 'Minutes to seconds',
        org: 'Virtual Peaker',
        tags: ['Performance', 'Back end'],
        problem:
            'The data-heavy tables utility managers worked in every day took minutes to load, which made the ' +
            'part of the product they used most the part they dreaded.',
        approach:
            'Added pagination at the interface, then followed the cost down through the stack — the back-end ' +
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
            'Incentive processing moves real money to utility customers. A retry after a partial failure must ' +
            'not pay twice, and must not quietly pay nothing.',
        approach:
            'Made transaction processing idempotent and replayable, so a run can be repeated safely and ' +
            'reconciled afterwards rather than reasoned about from logs.',
        result: 'Financial transactions that can be trusted and re-run.',
        stack: ['Node.js', 'MySQL', 'Tango']
    },
    {
        id: 'vehicle-integrations',
        title: 'Cars as grid resources',
        org: 'Virtual Peaker',
        tags: ['Integrations'],
        problem:
            'Electric vehicles are useful to a utility only once the platform can talk to them, and every ' +
            'manufacturer exposes a different API with different silences.',
        approach:
            'Engineered the Smartcar and Tesla integrations that let a homeowner connect a vehicle during ' +
            'signup, then determined incentive eligibility from it and triggered the messaging that followed.',
        result: 'Vehicles enrolled at signup and paid like any other device.',
        stack: ['Smartcar API', 'Tesla API', 'Node.js', 'Vue']
    },
    {
        id: 'messaging',
        title: 'Messaging at event scale',
        org: 'Virtual Peaker',
        tags: ['Messaging', 'Integrations'],
        problem:
            'When a demand response event starts, thousands of customers need to hear about it inside the same ' +
            'few minutes, and the ones who do not hear cost the utility its result.',
        approach:
            'Built and supported every utility-to-customer message on the platform, integrating Twilio for ' +
            'delivery and AWS SQS for queueing.',
        result: 'One messaging path behind every program on the platform.',
        stack: ['Twilio', 'AWS SQS', 'Node.js']
    },
    {
        id: 'reporting',
        title: 'Reporting managers trust',
        org: 'Virtual Peaker',
        tags: ['Reporting', 'Front end'],
        problem:
            'Utility managers configured incentive programs they could not then measure, so nobody could say ' +
            'whether a program had worked.',
        approach:
            'Overhauled the incentive program interfaces to widen what a utility could configure, and rebuilt ' +
            'the reporting around them.',
        result: 'Participation, program success and demand impact, visible to the people running them.',
        stack: ['Vue', 'Node.js', 'MySQL']
    },
    {
        id: 'diagnostics',
        title: 'Logs worth reading',
        org: 'Virtual Peaker',
        tags: ['Platform'],
        problem:
            'Support tickets arrived without enough signal to tell a device problem from a platform problem, ' +
            'so triage meant reproducing the issue first.',
        approach:
            'Improved diagnostic logging across the platform, and served as the team’s platform expert in ' +
            'cross-team work where those traces were the shared language.',
        result: 'Shorter debugging and faster support ticket resolution.',
        stack: ['Node.js', 'Observability']
    }
]

const projects = [
    {
        id: 'cinemafile',
        name: 'cinemafile',
        tagline:
            'Keep your own copy of the AFI top 100 — mark what you have seen, flag favourites, drop the ones ' +
            'you never will.',
        detail:
            'A full-stack React application with accounts. Passwords are hashed with scrypt from node:crypto, ' +
            'each with its own salt and compared in constant time; sessions live in httpOnly cookies backed by ' +
            'MongoDB, so a script on the page cannot read the credential and signing out invalidates it on the ' +
            'server. 94 tests run on every push — 66 server integration tests against a real mongod, and 28 ' +
            'component tests.',
        stack: ['React 18', 'Vite', 'Express', 'MongoDB', 'Vitest', 'GitHub Actions'],
        image: '/Portfolio/images/projects/cinemafile.jpg',
        imageAlt:
            'cinemafile gallery view: a grid of film posters on a dark background, each card showing a rank ' +
            'badge, title, year and Viewed and Favorite toggles',
        repo: 'https://github.com/iantherrera/cinemafile'
    },
    {
        id: 'portfolio',
        name: 'This site',
        tagline: 'The portfolio you are reading, rebuilt as a small Vue application.',
        detail:
            'Vue 3 with the composition API, Vue Router for the section routes, and Vite for the build. The work ' +
            'browser filters reactively by tag and free text; the design gallery and its lightbox are components ' +
            'with their own keyboard handling. Component tests run in Vitest, and GitHub Actions builds and ' +
            'deploys it to Pages.',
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
            'Contributed to architecture decisions and served as the team’s platform expert in cross-team work',
            'Mentored junior engineers and performed the final code review before QA handoff',
            'Halved delivery times with agentic coding, across test writing, code review and legacy refactoring'
        ]
    },
    {
        id: 'vp-jse',
        role: 'Junior Software Engineer',
        org: 'Virtual Peaker',
        place: 'Louisville, KY — Remote',
        period: 'Jul 2023 – Jul 2026',
        points: [
            'Delivered full-stack features across four web apps: utility platform, homeowner app, signup portal, admin tool',
            'Engineered device integrations determining incentive eligibility, including Smartcar and Tesla vehicles',
            'Owned incentive processing from per-utility configuration through distribution via Tango',
            'Built and supported all utility-to-customer messaging on Twilio and AWS SQS'
        ]
    },
    {
        id: 'vp-intern',
        role: 'Software Development Intern',
        org: 'Virtual Peaker',
        place: 'Louisville, KY — Remote',
        period: 'Mar 2023 – Jul 2023',
        points: ['Bug fixes and front-end refinements inside an Agile development workflow']
    },
    {
        id: 'gp',
        role: 'Technical Support Specialist',
        org: 'Global Payments Inc.',
        place: 'Jeffersonville, IN',
        period: 'Mar 2022 – Mar 2023',
        points: [
            'Resolved point-of-sale and payment processing issues for merchants, including driver updates and training'
        ]
    }
]

const education = [
    { id: 'cs50x', award: 'CS50x: Introduction to Computer Science', org: 'Harvard University, Online', year: 'Completed 2022' },
    { id: 'codelou', award: 'Web Development Program', org: 'Code Louisville', year: 'Graduated 2022' }
]

const skills = [
    { id: 'languages', label: 'Languages & frameworks', items: ['JavaScript', 'Vue', 'Node.js', 'Express', 'HTML', 'CSS'] },
    { id: 'data', label: 'Databases', items: ['MySQL', 'MongoDB'] },
    { id: 'apis', label: 'APIs & integrations', items: ['REST APIs', 'AWS SQS', 'Twilio', 'Tango', 'Smartcar API', 'Tesla API'] },
    { id: 'tools', label: 'Tools', items: ['Git', 'GitHub Actions', 'Mocha', 'Vitest', 'Claude', 'GitHub Copilot'] }
]

const about = [
    'I came to engineering the long way round. I trained formally in Art Studio at the University of ' +
    'Louisville, with a focus in graphic design and illustration, and spent years in hospitality before ' +
    'turning back to my original vocation at the end of 2021. CS50x came first, then Code Louisville, then ' +
    'a support role at Global Payments that got me inside the industry. The internship that followed turned ' +
    'into a career.',

    'That route left me with two things I still use. One is a designer’s eye for how an interface reads, ' +
    'which matters more in an internal admin tool than anywhere else. The other is a year of explaining ' +
    'technical problems to people under pressure, which is most of what code review and cross-team work turn ' +
    'out to be.',

    'I was born in the Philippines and raised in Kentucky. My partner and I are raising our two' +
    'children, just across the river from Louisville. We have an ongoing family project to ' +
    'visit every waterfall in the state, and we are nowhere near finished.'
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
