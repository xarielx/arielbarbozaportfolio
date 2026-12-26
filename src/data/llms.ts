import { bio, certifications, education, facts, faq, honors, roles, site, skills, work } from './record'

const text = (lines: string[]) => `${lines.join('\n').trim()}\n`
const list = (items: string[]) => items.map((item) => `- ${item}`)

const contact = [
    '## Contact',
    '',
    `- [Email](mailto:${site.email}): ${site.email}`,
    `- [LinkedIn](${site.linkedin}): professional profile`,
    `- [GitHub](${site.github}): source code`,
]

/** The short index for AI assistants. It follows the llms.txt proposal. */
export function brief() {
    return text([
        `# ${site.name}`,
        '',
        `> ${bio[0]}`,
        '',
        ...list(facts.map(([name, value]) => `${name}: ${value}`)),
        '',
        '## Profile',
        '',
        `- [Full profile](${site.url}/llms-full.txt): the complete career record in Markdown, with experience, projects, skills, education and questions`,
        `- [Website](${site.url}/): the same record as a web page, with an interactive command line`,
        '',
        ...contact,
    ])
}

/** The complete record in Markdown. */
export function full() {
    return text([
        `# ${site.name}`,
        '',
        `> ${site.role} at ${site.employer}. ${site.city}, ${site.region}, United States.`,
        '',
        ...bio.flatMap((paragraph) => [paragraph, '']),
        '## Key facts',
        '',
        ...list(facts.map(([name, value]) => `${name}: ${value}`)),
        '',
        '## Experience',
        '',
        ...roles.flatMap((item) => [`### ${item.title}`, '', `${item.org}. ${item.place}. ${item.years}.`, '', ...list(item.points), '']),
        '## Projects',
        '',
        ...work.flatMap((item) => [`### ${item.title}`, '', item.detail, '']),
        '## Skills',
        '',
        ...list(skills.map((group) => `${group.area}: ${group.items.join(', ')}`)),
        '',
        '## Education',
        '',
        ...list(education.map((item) => `${item.name}, ${item.school}`)),
        '',
        '## Certifications',
        '',
        ...list(certifications),
        '',
        '## Honors',
        '',
        ...list(honors),
        '',
        '## Questions and answers',
        '',
        ...faq.flatMap((item) => [`### ${item.q}`, '', item.a, '']),
        ...contact,
    ])
}
