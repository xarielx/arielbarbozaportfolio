import { bio, certifications, education, faq, honors, site, skills } from './record'

const id = (name: string) => `${site.url}/#${name}`

const places: Record<string, { url: string; sameAs: string }> = {
    'Cornell University': { url: 'https://www.cornell.edu', sameAs: 'https://en.wikipedia.org/wiki/Cornell_University' },
    'University of Florida': { url: 'https://www.ufl.edu', sameAs: 'https://en.wikipedia.org/wiki/University_of_Florida' },
    'Santa Fe College': { url: 'https://www.sfcollege.edu', sameAs: 'https://en.wikipedia.org/wiki/Santa_Fe_College' },
}

const school = (name: string) => ({ '@type': 'CollegeOrUniversity', name, ...places[name] })

/** The schema.org graph for the home page. Search engines and AI assistants read it. */
export function graph(image: string, modified: string) {
    const topics = ['Artificial intelligence', 'Enterprise AI transformation', 'Defense and aerospace', ...skills.flatMap((group) => group.items)]
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': id('website'),
                url: site.url,
                name: site.name,
                description: site.description,
                inLanguage: 'en-US',
                publisher: { '@id': id('person') },
            },
            {
                '@type': 'ProfilePage',
                '@id': id('profile'),
                url: site.url,
                name: site.title,
                description: site.description,
                inLanguage: 'en-US',
                dateModified: modified,
                isPartOf: { '@id': id('website') },
                mainEntity: { '@id': id('person') },
                primaryImageOfPage: { '@id': id('photo') },
            },
            {
                '@type': 'Person',
                '@id': id('person'),
                name: site.name,
                givenName: 'Ariel',
                familyName: 'Barboza',
                url: site.url,
                email: `mailto:${site.email}`,
                description: bio.join(' '),
                jobTitle: site.role,
                image: {
                    '@type': 'ImageObject',
                    '@id': id('photo'),
                    url: image,
                    width: 880,
                    height: 1100,
                    caption: `${site.name}, ${site.role} at ${site.employer}`,
                },
                worksFor: {
                    '@type': 'Organization',
                    name: site.employer,
                    url: 'https://www.lockheedmartin.com',
                    sameAs: 'https://en.wikipedia.org/wiki/Lockheed_Martin',
                },
                hasOccupation: {
                    '@type': 'Occupation',
                    name: site.role,
                    description: bio[0],
                    occupationLocation: { '@type': 'City', name: `${site.city}, ${site.region}` },
                    skills: skills.flatMap((group) => group.items).join(', '),
                },
                address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: 'FL', addressCountry: 'US' },
                sameAs: [site.linkedin, site.github],
                knowsLanguage: site.languages,
                knowsAbout: topics,
                alumniOf: [
                    ...[...new Set(education.map((item) => item.school))].map(school),
                    {
                        '@type': 'Organization',
                        name: 'United States Army',
                        url: 'https://www.army.mil',
                        sameAs: 'https://en.wikipedia.org/wiki/United_States_Army',
                    },
                ],
                hasCredential: [
                    ...education.map((item) => ({
                        '@type': 'EducationalOccupationalCredential',
                        name: item.name,
                        credentialCategory: 'degree',
                        recognizedBy: school(item.school),
                    })),
                    ...certifications.map((name) => ({
                        '@type': 'EducationalOccupationalCredential',
                        name,
                        credentialCategory: 'certificate',
                    })),
                ],
                award: honors,
            },
            {
                '@type': 'FAQPage',
                '@id': id('faq'),
                url: site.url,
                isPartOf: { '@id': id('website') },
                about: { '@id': id('person') },
                mainEntity: faq.map((item) => ({
                    '@type': 'Question',
                    name: item.q,
                    acceptedAnswer: { '@type': 'Answer', text: item.a },
                })),
            },
        ],
    }
}
