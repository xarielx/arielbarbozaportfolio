import { education, honors, life, roles, site, summary, triples, work } from '../data/record'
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
    { name: '/sparql', hint: 'Query my career graph' },
    { name: '/coaster', hint: 'Ride one in the terminal' },
    { name: '/penalty', hint: 'Take a shot: left, center or right' },
    { name: '/life', hint: 'Coffee, surf, coasters, match days' },
    { name: '/agi', hint: 'Check for general intelligence' },
    { name: '/enterprise', hint: 'Show the evidence for each answer' },
    { name: '/education', hint: 'Degrees and honors' },
    { name: '/contact', hint: 'Email, LinkedIn, GitHub' },
    { name: '/clear', hint: 'Start over' },
]

const say = (lines: Line[], ...sources: string[]): Answer => ({ lines, sources })

export const topics: Record<string, () => Answer> = {
    about: () => say([summary, 'I started on help desks in Costa Rica and spent four years on an M1 tank crew. I work in English and Spanish.'], 'record.summary', 'record.roles'),
    work: () => say(work.flatMap((item): Line[] => [{ head: item.title }, item.detail]), 'record.work'),
    career: () => say(roles.map((role): Line => ({ row: [role.years, `${role.title}, ${role.org}`] })), 'record.roles'),
    now: () => say([{ head: `${roles[0].title}, ${roles[0].org}` }, roles[0].detail], 'record.roles[0]'),
    army: () => say([{ head: `${roles[5].title}, ${roles[5].org}` }, roles[5].detail, `Honors: ${honors.join(', ')}.`], 'record.roles[5]', 'record.honors'),
    education: () => say([{ head: 'Degrees' }, ...education, { head: 'Honors' }, ...honors], 'record.education', 'record.honors'),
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
                'First leadership job: gunner and tank commander, with $6.2M in equipment.',
            ],
            'record.roles',
        ),
    stack: () => say(['Python, Django, Docker, Kubernetes, SQL, NLP, LLMs, ontologies and knowledge graphs.'], 'record.work', 'record.triples'),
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
    ['contact', /contact|e-?mail|reach|linkedin|github|hire|hiring|talk to/g],
    ['army', /army|tank|veteran|military|soldier|fort bliss|patton|m1\b/g],
    ['life', /coaster|coffee|surf|costa ric|soccer|football|hobb|fun\b|weekend|sport|free time|outside work|travel|hilary|theme park/g],
    ['ontology', /ontolog|knowledge graph|\bgraph\b|semantic|sparql|\bowl\b|triple/g],
    ['work', /project|built|build|work on|agilepulse|twin gen|etl|ship|portfolio|impact/g],
    ['leadership', /lead|manag|team|coach|mentor|people|scrum|agile|release train/g],
    ['education', /school|degree|educat|cornell|florida|mba|universit|study|studied|award|honor/g],
    ['stack', /stack|python|language|tools?\b|kubernetes|docker|django|tech/g],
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
