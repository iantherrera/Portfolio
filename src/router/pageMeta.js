// One source for per-route document metadata. The router sets the title on
// navigation; the build writes the same values into each route's static HTML,
// so a deep link is served with its own title and preview text — and with a
// 200, which a lone 404.html fallback cannot give it.
export const SITE_URL = 'https://iantherrera.github.io/Portfolio/'

export const PAGE_META = {
    // An empty path marks the one page Vite already emits; the rest get a
    // directory of their own.
    home: {
        path: '',
        title: 'Ian Herrera — Software Engineer',
        description:
            'Full-stack software engineer near Louisville, open to new roles. Three and a half ' +
            'years on a production SaaS platform: performance, payments, integrations.'
    },
    work: {
        path: 'work',
        title: 'Work — Ian Herrera',
        description:
            'Seven case studies from three and a half years on a production SaaS platform: ' +
            'performance, payments that run once, device integrations and messaging at scale.'
    },
    design: {
        path: 'design',
        title: 'Design — Ian Herrera',
        description:
            'Graphic design and illustration by Ian Herrera — event posters, print advertising, ' +
            'logos and apparel, mostly 2015 to 2018.'
    },
    connect: {
        path: 'connect',
        title: 'Connect — Ian Herrera',
        description:
            'Get in touch with Ian Herrera, a full-stack software engineer near Louisville who ' +
            'is open to new roles.'
    }
}
