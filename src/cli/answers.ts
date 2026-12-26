import { certifications, education, honors, life, role, roles, site, skills, summary, triples, work } from '../data/record'
import { EXAMPLE, select } from './sparql'

export type Line =
    | string
    | { head: string }
    | { row: [string, string] }
    | { link: string; label: string }
    | { run: string; label: string }

export interface Answer {
    lines: Line[]
    /** What the answer was read from. Enterprise mode shows it. */
    sources: string[]
}

export const commands: { name: string; hint: string }[] = [
    { name: '/work', hint: 'What I built and what it changed' },
    { name: '/career', hint: 'Tank crew to AI engineering' },
    { name: '/skills', hint: 'AI, ontologies, software, leadership' },
    { name: '/defense', hint: 'Lockheed Martin and the U.S. Army' },
    { name: '/army', hint: 'Four years on an M1A2 Abrams' },
    { name: '/sparql', hint: 'Query my career graph' },
    { name: '/coaster', hint: 'Ride one in the terminal' },
    { name: '/penalty', hint: 'Take a shot: left, center or right' },
    { name: '/life', hint: 'Coffee, surf, coasters, match days' },
    { name: '/agi', hint: 'Check for general intelligence' },
    { name: '/enterprise', hint: 'Show the evidence for each answer' },
    { name: '/education', hint: 'Degrees, certifications and honors' },
    { name: '/contact', hint: 'Email, LinkedIn, GitHub' },
    { name: '/clear', hint: 'Start over' },
]

const say = (lines: Line[], ...sources: string[]): Answer => ({ lines, sources })
const army = role('army')

export const topics: Record<string, () => Answer> = {
    about: () => say([summary, 'I started on help desks in Costa Rica and spent four years on an M1A2 Abrams tank crew. I work in English and Spanish.'], 'record.summary', 'record.roles'),
    work: () => say(work.flatMap((item): Line[] => [{ head: item.title }, item.detail]), 'record.work'),
    career: () => say(roles.map((role): Line => ({ row: [role.years, `${role.title}, ${role.org}`] })), 'record.roles'),
    now: () => say([{ head: `${roles[0].title}, ${roles[0].org}` }, ...roles[0].points], 'record.roles[0]'),
    army: () => say([{ head: `${army.title}, ${army.org}, ${army.place}` }, ...army.points, `Honors: ${honors.join(', ')}.`], 'record.roles.army', 'record.honors'),
    defense: () =>
        say(
            [
                'I have worked at Lockheed Martin, a global aerospace and defense company, since 2019. I started as an intern, became a staff engineer, and now manage AI engineering.',
                'Before that, I served four years in the U.S. Army on an M1A2 Abrams tank crew.',
                'Enterprise results: one ETL pipeline in place of more than 500 manual reports, 18 to 22% better velocity across Agile teams, and time to delivery down by 20%.',
                { run: '/career', label: 'See each role' },
                { run: '/army', label: 'See the Army years' },
            ],
            'record.roles',
        ),
    education: () =>
        say(
            [
                { head: 'Degrees' },
                ...education.map((item) => `${item.name}, ${item.school}`),
                { head: 'Certifications' },
                ...certifications,
                { head: 'Honors' },
                ...honors,
            ],
            'record.education',
            'record.certifications',
            'record.honors',
        ),
    ontology: () =>
        say(
            [
                'An ontology is the part of an AI system that says what things mean. A knowledge graph is where that meaning gets used. I build both so that automation and people read the same facts.',
                { run: `/sparql ${EXAMPLE}`, label: 'Query the graph behind this page' },
            ],
            'record.summary',
            'record.triples',
        ),
    leadership: () =>
        say(
            [
                'I lead AI engineering teams now. Before that I was Release Train Engineer for more than 50 developers, coached 10 of them, and ran 10 Agile teams.',
                'First leadership job: gunner and tank commander on an M1A2 Abrams, with $6.2M in equipment.',
            ],
            'record.roles',
        ),
    skills: () => say(skills.flatMap((group): Line[] => [{ head: group.area }, group.items.join(', ')]), 'record.skills'),
    contact: () =>
        say(
            [
                { link: `mailto:${site.email}`, label: site.email },
                { link: site.linkedin, label: 'LinkedIn' },
                { link: site.github, label: 'GitHub' },
            ],
            'record.site',
        ),
    life: () =>
        say(
            [life, { run: '/coaster', label: 'Ride a coaster' }, { run: '/penalty', label: 'Take a penalty' }],
            'record.life',
        ),
    agi: () =>
        say(
            [
                'Scanning for general intelligence.',
                { row: ['reasoning', 'keyword matching'] },
                { row: ['world model', `${triples.length} triples`] },
                { row: ['goals', 'get you to email Ariel'] },
                'AGI not found. No model runs on this page. The only general intelligence here wrote the graph.',
            ],
            'src/cli/answers.ts',
            'record.triples',
        ),
    hola: () => say(['Hola. Trabajo en inglés y en español. Dirijo equipos de ingeniería de IA en Lockheed Martin.', { run: '/contact', label: 'Escríbeme' }], 'record.summary'),
}

/** The words that point to each topic. The first topic with the most hits wins. */
const words: [keyof typeof topics & string, RegExp][] = [
    ['agi', /\bagi\b|general intelligence|sentient|conscious|are you (real|an? (ai|bot|llm))|chatgpt|\bclaude\b|\bgrok\b/g],
    ['hola', /\bhola\b|español|spanish|quién|habla/g],
    ['contact', /contact|e-?mail|reach|linkedin|github|hire|hiring|recruit|clearance|salary|availab|talk to/g],
    ['army', /army|tank|veteran|military|soldier|fort bliss|patton|m1|abrams|armor|19k/g],
    ['life', /coaster|coffee|surf|costa ric|soccer|football|hobb|fun\b|weekend|sport|free time|outside work|travel|hilary|theme park/g],
    ['ontology', /ontolog|knowledge graph|\bgraph\b|semantic|sparql|\bowl\b|triple/g],
    ['work', /project|built|build|work on|agilepulse|twin gen|etl|ship|portfolio|impact/g],
    ['defense', /defen[cs]e|aerospace|mission|enterprise|transformation|moderni[sz]/g],
    ['leadership', /lead|manag|team|coach|mentor|people|scrum|agile|release train/g],
    ['education', /school|degree|educat|cornell|mba|meng|universit|study|studied|award|honor|certif/g],
    ['skills', /skill|stack|python|language|tools?\b|kubernetes|docker|django|tech|expert|\bllms?\b|machine learning|\bml\b|\bnlp\b/g],
    ['now', /now\b|current|today|lockheed|job|role/g],
    ['career', /career|history|experience|resume|\bcv\b|before|background|timeline/g],
    ['about', /who|about|ariel|yourself|you\b|hello|\bhi\b|hey/g],
]

export function ask(text: string): Answer {
    const lower = text.toLowerCase()
    let best = ''
    let most = 0
    for (const [topic, pattern] of words) {
        const hits = lower.match(pattern)?.length ?? 0
        if (hits > most) {
            most = hits
            best = topic
        }
    }
    if (best) return topics[best]()
    return say([
        'I don’t have a fact for that, and I won’t make one up. These work:',
        { run: 'What have you built?', label: 'What have you built?' },
        { run: 'Why ontologies?', label: 'Why ontologies?' },
        { run: '/contact', label: 'Ask Ariel directly' },
    ])
}

export function sparql(query: string): Answer {
    const text = query.trim() || EXAMPLE
    try {
        const { names, rows } = select(text)
        const width = names.map((name) => Math.max(name.length + 1, ...rows.map((row) => row[name].length)))
        const format = (cells: string[]) => cells.map((cell, i) => cell.padEnd(width[i])).join('  ').trimEnd()
        return say(
            [
                ...(query.trim() ? [] : [text]),
                { head: format(names.map((name) => `?${name}`)) },
                ...rows.map((row) => format(names.map((name) => row[name]))),
                `${rows.length} ${rows.length === 1 ? 'row' : 'rows'}`,
            ],
            'record.triples',
        )
    } catch (error) {
        return say([(error as Error).message, { run: `/sparql ${EXAMPLE}`, label: 'Run an example' }])
    }
}
