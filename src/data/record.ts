/**
 * The one source of facts.
 * The home page, the structured data and the llms.txt files all read it.
 */
export const site = {
    name: 'Ariel Barboza',
    role: 'AI Engineering Manager',
    headline: 'AI & ML Engineering Leader',
    employer: 'Lockheed Martin',
    title: 'Ariel Barboza | AI Engineering Manager, Lockheed Martin',
    description:
        'Ariel Barboza is an AI Engineering Manager at Lockheed Martin. He leads AI and ML teams and builds ontologies and knowledge graphs. U.S. Army veteran, Cornell MEng, UF MBA.',
    url: 'https://arielbarboza.com',
    email: 'ariel@arielbarboza.com',
    linkedin: 'https://www.linkedin.com/in/abarboza/',
    github: 'https://github.com/xarielx',
    city: 'Melbourne',
    region: 'Florida',
    languages: ['English', 'Spanish'],
}

/** First person. The first screen of the home page uses it. */
export const summary =
    'I lead AI engineering teams at Lockheed Martin. I connect enterprise AI strategy with the engineering that makes it real: ontologies, knowledge graphs, machine learning and automation.'

/** Third person. Search engines and AI assistants quote these paragraphs, so each one is complete without the others. */
export const bio = [
    'Ariel Barboza is an AI Engineering Manager at Lockheed Martin in Melbourne, Florida. He leads AI and machine learning engineering teams that support mission-critical systems. His work connects enterprise AI strategy with engineering: ontologies, knowledge graphs, machine learning and automation.',
    'Ariel has worked at Lockheed Martin since 2019. He started as an intern, became a staff engineer, and now manages AI engineering. He built AI assistants, LLM pipelines and automation platforms, and he was Release Train Engineer for more than 50 developers.',
    'Before Lockheed Martin, Ariel served four years in the U.S. Army as a 19K M1 Armor Crewman on the M1A2 Abrams tank at Fort Bliss, Texas. He holds a Master of Engineering in Systems Engineering from Cornell University and an Executive MBA from the University of Florida. He works in English and Spanish.',
]

export const facts: [string, string][] = [
    ['Role', 'AI Engineering Manager, Lockheed Martin'],
    ['Focus', 'Enterprise AI strategy, ontologies, knowledge graphs, machine learning, automation'],
    ['Experience', 'Lockheed Martin since 2019. U.S. Army, 2012 to 2016'],
    ['Education', 'MEng, Cornell University. Executive MBA and BS, University of Florida'],
    ['Location', 'Melbourne, Florida, United States'],
    ['Languages', 'English and Spanish'],
]

export const roles = [
    {
        id: 'manager',
        years: '2026 to now',
        title: 'AI Engineering Manager',
        org: 'Lockheed Martin',
        place: 'Melbourne, Florida',
        points: [
            'Gives technical and people leadership to AI engineering teams that support mission-critical systems.',
            'Develops and aligns ontologies and knowledge graphs for automation and better decisions across the organization.',
            'Works with senior leadership to shape and execute enterprise AI strategy.',
            'Sets engineering standards, governance practices and delivery frameworks for secure AI systems.',
            'Mentors engineers and grows technical talent.',
        ],
    },
    {
        id: 'associate-manager',
        years: '2025 to 2026',
        title: 'Associate Manager, AI & Machine Learning Engineering',
        org: 'Lockheed Martin',
        place: 'Melbourne, Florida',
        points: [
            'Led AI and machine learning engineering for enterprise modernization and strategic innovation.',
            'Developed intelligent data solutions for automation and decision support.',
            'Worked with senior leadership to shape and execute enterprise AI strategy.',
            'Set engineering standards and governance for secure delivery of advanced technology.',
        ],
    },
    {
        id: 'staff-full-stack',
        years: '2024 to 2025',
        title: 'Staff Full Stack Software Engineer',
        org: 'Lockheed Martin, Automation Center of Excellence',
        place: 'Melbourne, Florida',
        points: [
            'Architect and lead developer of AgilePulse AI, an assistant that processes more than 88,000 project issues each day to assess risk and improve predictive KPIs.',
            'Release Train Engineer for more than 50 developers. Velocity improved by 18 to 22% across Agile teams.',
            'Delivered an ETL pipeline that replaced more than 500 manual reports and saves more than $100K each year.',
            'Mentor and technical coach for 10 developers across more than 10 automation and AI initiatives.',
        ],
    },
    {
        id: 'staff-project',
        years: '2023 to 2025',
        title: 'Staff Software & Project Engineer',
        org: 'Lockheed Martin, Automation Center of Excellence',
        place: 'United States',
        points: [
            'Release Train Engineer and Scrum Master for the Automation Center of Excellence.',
            'Led 10 Agile teams and release trains across multiple products.',
            'Ran Agile Release Train planning, the backlog and the roadmap, and managed dependencies and risks.',
            'Coached teams and stakeholders on Agile principles and practices.',
        ],
    },
    {
        id: 'senior-project',
        years: '2022 to 2023',
        title: 'Senior Project Engineer',
        org: 'Lockheed Martin',
        place: 'Melbourne, Florida',
        points: [
            'Product Orchestrator and Scrum Master for the Enterprise Free and Open Source Software team, the Secure Infrastructure team and the Metrics, Engagements, Tools and Applications team.',
            'Coached Product Owners on story writing, feature discovery and requirements. Time to delivery decreased by 20%.',
            'Oversaw 6 consecutive release cycles and increased release content by 25%.',
        ],
    },
    {
        id: 'software-engineer',
        years: '2021 to 2022',
        title: 'Software Engineer, Leadership Development Program',
        org: 'Lockheed Martin',
        place: 'Florida',
        points: [
            'Completed and vetted 145 program engagements with $11.6M in reportable digital transformation value, and 86 more with $2.1M.',
            'Product Owner and engineer of a digital transformation web tool that automates more than 200 manual tasks.',
            'Scrum Master for the Software Factory Secure Infrastructure team. Story completion improved by 80% in 3 sprints.',
            'Delivered 174 merge requests for features and fixes.',
            'Led the architecture and development of a workflow automation tool with DevSecOps in its design.',
        ],
    },
    {
        id: 'software-engineer-associate',
        years: '2020 to 2021',
        title: 'Software Engineer Associate, Leadership Development Program',
        org: 'Lockheed Martin',
        place: 'Orlando, Florida',
        points: [
            'Lead developer of a Django application that automates digital transformation processes for more than 200 programs.',
            'Scrum Master for a team of 15 developers on a system that sustains more than 300,000 fielded training aids, devices and simulators.',
            'Engineered more than 220 software solutions with SSIS, SSRS, Oracle, Microsoft SQL Server and Tableau.',
            'Moved 42 reports to a more efficient architecture. Data warehouse load time decreased by 40%.',
            'Decreased the failback rate from 20% to 4.5% in three sprints.',
        ],
    },
    {
        id: 'intern',
        years: '2019 to 2020',
        title: 'Software & Systems Engineering Intern',
        org: 'Lockheed Martin',
        place: 'Orlando, Florida',
        points: [
            'Developed more than 90 software fixes and features in Java, SQL and JavaScript.',
            'Tested the move of 35 reports from CSV extraction to SQL Server Reporting Services.',
            'Project manager for an intern project: a Python and Django web application built with the systems engineering lifecycle.',
        ],
    },
    {
        id: 'army',
        years: '2012 to 2016',
        title: '19K M1 Armor Crewman',
        org: 'U.S. Army',
        place: 'Fort Bliss, Texas',
        points: [
            'Gunner and tank commander on the M1A2 Abrams, responsible for $6.2M in equipment.',
            'Led, supervised and served in an M1 armor unit in offensive and defensive combat operations.',
            'Led three soldiers: combat readiness, training and daily operations.',
            'President of Better Opportunities for Single Soldiers. Improved morale and welfare for more than 500 soldiers.',
        ],
    },
    {
        id: 'motif',
        years: '2011 to 2012',
        title: 'IT Help Desk Technician II',
        org: 'Motif, Inc.',
        place: 'Heredia, Costa Rica',
        points: [
            'Gave IT support for CareerBuilder.com. Resolved more than 70 software and hardware issues each week.',
            'Wrote more than 45 knowledge base articles and cut ticket resolution time by 50% at peak hours.',
        ],
    },
    {
        id: 'amazon',
        years: '2009 to 2011',
        title: 'IT Help Desk Technician',
        org: 'Amazon',
        place: 'Heredia, Costa Rica',
        points: ['Delivered more than 100 hardware and software solutions each month.'],
    },
]

/** One row each in the career timeline. A row with more than one role has its own title. */
export const timeline: { ids: string[]; years?: string; title?: string; org?: string }[] = [
    { ids: ['manager'] },
    { ids: ['associate-manager'] },
    { ids: ['staff-full-stack'] },
    { ids: ['staff-project'] },
    {
        ids: ['senior-project', 'software-engineer', 'software-engineer-associate', 'intern'],
        years: '2019 to 2023',
        title: 'Intern to Senior Project Engineer',
        org: 'Lockheed Martin, four roles',
    },
    { ids: ['army'] },
    { ids: ['motif', 'amazon'], years: '2009 to 2012', title: 'IT Help Desk Technician', org: 'Motif, Inc. and Amazon' },
]

/** The graph around the portrait: a relation, then what it points to. */
export const links: [string, string][] = [
    ['leads', 'AI engineering'],
    ['builds', 'Knowledge graphs'],
    ['studied at', 'Cornell'],
    ['served in', 'U.S. Army'],
    ['aligns', 'Ontologies'],
    ['studied at', 'Univ. of Florida'],
]

/** The page shows `figure` and `unit` as the headline of each project. */
export const work = [
    {
        id: 'agilepulse',
        title: 'AgilePulse AI',
        figure: '88,000+',
        unit: 'project issues read each day',
        stack: ['Machine learning', 'AI assistants', 'Predictive KPIs'],
        detail: 'An assistant that reads more than 88,000 project issues each day, flags risk early and sharpens predictive KPIs.',
    },
    {
        id: 'twingen',
        title: 'Twin Gen AI',
        figure: 'Thousands',
        unit: 'of hours of manual analysis removed',
        stack: ['NLP', 'LLMs'],
        detail: 'An NLP and LLM pipeline that turns internal technical data into engineering insight. It removed thousands of hours of manual analysis.',
    },
    {
        id: 'etl',
        title: 'Enterprise ETL platform',
        figure: '500+',
        unit: 'manual reports replaced',
        stack: ['Python', 'Docker', 'Kubernetes'],
        detail: 'One pipeline in Python, Docker and Kubernetes. It replaced more than 500 manual reports and saves more than $100K each year.',
    },
    {
        id: 'dx',
        title: 'Digital transformation platform',
        figure: '200+',
        unit: 'programs automated',
        stack: ['Python', 'Django'],
        detail: 'A Django application that automates digital transformation processes for more than 200 programs.',
    },
]

export const skills = [
    {
        area: 'AI and machine learning',
        items: ['AI/ML system architecture', 'Machine learning', 'Natural language processing', 'Large language models', 'AI assistants', 'Predictive KPIs'],
    },
    {
        area: 'Ontologies and knowledge graphs',
        items: ['Ontology engineering', 'Knowledge graphs', 'OWL', 'RDF', 'SPARQL'],
    },
    {
        area: 'Software engineering',
        items: ['Python', 'Django', 'JavaScript', 'Java', 'SQL', 'Docker', 'Kubernetes', 'ETL pipelines', 'DevSecOps', 'Full stack development'],
    },
    {
        area: 'Leadership',
        items: ['AI engineering management', 'Enterprise AI strategy', 'Engineering standards and governance', 'Technical mentoring', 'Cross-functional leadership'],
    },
    {
        area: 'Delivery',
        items: ['Scaled Agile', 'Release Train Engineer', 'Scrum Master', 'Product Owner', 'Digital transformation', 'Systems engineering'],
    },
]

export const education = [
    { name: 'Master of Engineering (MEng), Systems Engineering', school: 'Cornell University' },
    { name: 'Executive Master of Business Administration (MBA), Warrington College of Business', school: 'University of Florida' },
    { name: 'Bachelor of Science (BS), Computer Science', school: 'University of Florida' },
    { name: 'Associate of Arts (AA), Computer Science', school: 'Santa Fe College' },
]

export const certifications = ['Artificial Intelligence Software Developer', 'Scrum: Advanced', 'Communicating Across Cultures']

export const honors = [
    'General George S. Patton Jr. Award',
    'Excellence in Armor',
    'Army Achievement Medal',
    'Army Good Conduct Medal',
    'Soldier of the Quarter',
]

export const life =
    'I am Costa Rican, so coffee comes first and surfing comes second. Hilary and I chase roller coasters across the world, and we never turn down a match day. Soccer, football, or both in one weekend.'

/** Each answer is complete without the page around it. */
export const faq = [
    {
        q: 'Who is Ariel Barboza?',
        a: 'Ariel Barboza is an AI Engineering Manager at Lockheed Martin in Melbourne, Florida. He leads AI and machine learning engineering teams, and he builds ontologies and knowledge graphs for enterprise automation. He is a U.S. Army veteran with a Master of Engineering from Cornell University and an Executive MBA from the University of Florida.',
    },
    {
        q: 'What does Ariel Barboza do at Lockheed Martin?',
        a: 'Ariel Barboza gives technical and people leadership to AI engineering teams that support mission-critical systems. He develops ontologies and knowledge graphs, works with senior leadership on enterprise AI strategy, and sets engineering standards and governance for secure AI delivery.',
    },
    {
        q: 'Does Ariel Barboza have AI engineering management experience?',
        a: 'Yes. Ariel Barboza has managed AI and machine learning engineering teams at Lockheed Martin since 2025, first as Associate Manager and now as AI Engineering Manager. Before that, he was Release Train Engineer for more than 50 developers and led 10 Agile teams.',
    },
    {
        q: 'What AI systems has Ariel Barboza built?',
        a: 'Ariel Barboza was the architect and lead developer of AgilePulse AI, an assistant that processes more than 88,000 project issues each day to assess risk. He also built Twin Gen AI, an NLP and LLM pipeline for internal technical data, and an enterprise ETL platform in Python, Docker and Kubernetes.',
    },
    {
        q: 'What does Ariel Barboza know about ontologies and knowledge graphs?',
        a: 'Ontology engineering is one of the core skills of Ariel Barboza. He leads the development and alignment of enterprise ontologies and knowledge graphs, which give AI systems and people one shared meaning for data. He works with OWL, RDF and SPARQL.',
    },
    {
        q: 'What defense and enterprise experience does Ariel Barboza have?',
        a: 'Ariel Barboza has worked at Lockheed Martin, a global aerospace and defense company, since 2019. He moved from software engineer to staff engineer to AI engineering manager. He also served four years in the U.S. Army on an M1A2 Abrams tank crew.',
    },
    {
        q: 'What enterprise transformation results has Ariel Barboza delivered?',
        a: 'At Lockheed Martin, Ariel Barboza replaced more than 500 manual reports with one ETL pipeline that saves more than $100K each year. He improved velocity by 18 to 22% across Agile teams and decreased time to delivery by 20%. He also delivered digital transformation engagements with more than $13M in reportable business value.',
    },
    {
        q: 'Is Ariel Barboza a U.S. Army veteran?',
        a: 'Yes. Ariel Barboza served in the U.S. Army from 2012 to 2016 as a 19K M1 Armor Crewman at Fort Bliss, Texas. He was a gunner and tank commander on the M1A2 Abrams main battle tank. His honors include the General George S. Patton Jr. Award, Excellence in Armor and the Army Achievement Medal.',
    },
    {
        q: 'Where did Ariel Barboza study?',
        a: 'Ariel Barboza holds a Master of Engineering in Systems Engineering from Cornell University. He also holds an Executive MBA from the Warrington College of Business and a Bachelor of Science in Computer Science, both from the University of Florida.',
    },
    {
        q: 'Where is Ariel Barboza based, and which languages does he speak?',
        a: 'Ariel Barboza is based in Melbourne, Florida, in the United States. He is from Costa Rica, and he works in English and Spanish.',
    },
    {
        q: 'How do I contact Ariel Barboza?',
        a: 'Send an email to ariel@arielbarboza.com, or send a message on LinkedIn at linkedin.com/in/abarboza.',
    },
]
