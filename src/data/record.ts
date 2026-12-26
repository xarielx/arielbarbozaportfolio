/** The one source of facts. The man page and the command line both read it. */
export const site = {
    title: 'Ariel Barboza, AI Engineering Manager',
    description:
        'AI Engineering Manager at Lockheed Martin. Ontologies, knowledge graphs, machine learning and automation. Cornell MEng, UF MBA, U.S. Army veteran. Ask the command line anything.',
    url: 'https://arielbarboza.com',
    email: 'ariel@arielbarboza.com',
    linkedin: 'https://www.linkedin.com/in/abarboza/',
    github: 'https://github.com/xarielx',
}

export const summary =
    'I lead AI engineering teams at Lockheed Martin. I connect enterprise AI strategy with the engineering that makes it real: ontologies, knowledge graphs, machine learning and automation.'

export const roles = [
    {
        years: '2026 to now',
        title: 'AI Engineering Manager',
        org: 'Lockheed Martin',
        detail: 'Technical and people leadership for AI-focused teams that support mission-critical systems. Develops ontologies and knowledge graphs for automation and better decisions.',
    },
    {
        years: '2025 to 2026',
        title: 'Associate Manager, AI & Machine Learning Engineering',
        org: 'Lockheed Martin',
        detail: 'Led AI and ML engineering for enterprise modernization. Worked with senior leadership to shape and execute enterprise AI strategy.',
    },
    {
        years: '2024 to 2025',
        title: 'Staff Full Stack Software Engineer',
        org: 'Lockheed Martin',
        detail: 'Architect and lead developer of AgilePulse AI. Release Train Engineer for more than 50 developers, with 18 to 22% better velocity.',
    },
    {
        years: '2022 to 2025',
        title: 'Senior, then Staff Project Engineer',
        org: 'Lockheed Martin',
        detail: 'Release Train Engineer and Scrum Master for 10 Agile teams. Cut time to delivery by 20% and increased release content by 25%.',
    },
    {
        years: '2019 to 2022',
        title: 'Intern, then Software Engineer',
        org: 'Lockheed Martin Leadership Development Program',
        detail: 'Lead developer of a Django application that automates digital transformation for more than 200 programs. Led a Scrum team of 15 developers.',
    },
    {
        years: '2012 to 2016',
        title: '19K M1 Armor Crewman',
        org: 'U.S. Army, Fort Bliss',
        detail: 'Gunner and tank commander, responsible for $6.2M in equipment.',
    },
    {
        years: '2009 to 2012',
        title: 'IT Help Desk',
        org: 'Amazon and Motif, Costa Rica',
        detail: 'Wrote more than 45 knowledge base articles and cut ticket resolution time by 50% at peak hours.',
    },
]

export const work = [
    {
        id: 'agilepulse',
        title: 'AgilePulse AI',
        detail: 'An assistant that reads more than 88,000 project issues each day, flags risk early and sharpens predictive KPIs.',
    },
    {
        id: 'twingen',
        title: 'Twin Gen AI',
        detail: 'An NLP and LLM pipeline that turns internal technical data into engineering insight. It removed thousands of hours of manual analysis.',
    },
    {
        id: 'etl',
        title: 'Enterprise ETL platform',
        detail: 'One pipeline in Python, Docker and Kubernetes. It replaced more than 500 manual reports and saves more than $100K each year.',
    },
]

export const education = [
    'MEng, Systems Engineering, Cornell University',
    'Executive MBA, University of Florida',
    'BS, Computer Science, University of Florida',
]

export const honors = [
    'General George S. Patton Jr. Award',
    'Excellence in Armor',
    'Army Achievement Medal',
    'Army Good Conduct Medal',
    'Soldier of the Quarter',
]

export const life =
    'I am Costa Rican, so coffee comes first and surfing comes second. Hilary and I chase roller coasters across the world, and we never turn down a match day. Soccer, football, or both in one weekend.'

/** Subject, predicate, object. The /sparql command queries these. */
export const triples: [string, string, string][] = [
    ['ariel', 'leads', 'ai_engineering'],
    ['ariel', 'worksAt', 'lockheed_martin'],
    ['ariel', 'servedIn', 'us_army'],
    ['ariel', 'studiedAt', 'cornell'],
    ['ariel', 'studiedAt', 'university_of_florida'],
    ['ariel', 'speaks', 'english'],
    ['ariel', 'speaks', 'spanish'],
    ['ariel', 'develops', 'ontologies'],
    ['ariel', 'develops', 'knowledge_graphs'],
    ['ariel', 'built', 'agilepulse_ai'],
    ['ariel', 'built', 'twin_gen_ai'],
    ['ariel', 'built', 'etl_platform'],
    ['ariel', 'loves', 'coffee'],
    ['ariel', 'loves', 'surfing'],
    ['ariel', 'loves', 'roller_coasters'],
    ['ariel', 'loves', 'soccer'],
    ['ariel', 'loves', 'football'],
    ['agilepulse_ai', 'uses', 'machine_learning'],
    ['twin_gen_ai', 'uses', 'llms'],
    ['etl_platform', 'uses', 'python'],
    ['etl_platform', 'uses', 'docker'],
    ['etl_platform', 'uses', 'kubernetes'],
    ['ontologies', 'enables', 'automation'],
    ['knowledge_graphs', 'enables', 'automation'],
    ['us_army', 'awarded', 'patton_award'],
    ['us_army', 'awarded', 'excellence_in_armor'],
]
