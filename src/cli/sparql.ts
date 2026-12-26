import { triples } from '../data/record'

type Row = Record<string, string>

export const EXAMPLE = 'SELECT ?thing ?tool WHERE { :ariel :built ?thing . ?thing :uses ?tool }'

/** Run a SELECT with one basic graph pattern. Other SPARQL features are not supported. */
export function select(query: string): { names: string[]; rows: Row[] } {
    const match = /^\s*select\s+(distinct\s+)?(\*|(?:\?\w+\s*)+)\s*(?:where\s*)?\{(.*)\}\s*$/is.exec(query)
    if (!match) throw new Error('Use SELECT, one or more ?names, and a WHERE block.')
    const patterns = match[3].split(/\s+\.\s*|\.\s*$/).map((part) => part.trim()).filter(Boolean)
    let rows: Row[] = [{}]
    for (const pattern of patterns) {
        const terms = pattern.split(/\s+/)
        if (terms.length !== 3 || !terms.every((term) => /^(\?\w+|\w*:\w+)$/.test(term))) {
            throw new Error(`Each pattern needs three terms, such as :ariel :built ?thing. Got: ${pattern}`)
        }
        rows = rows.flatMap((row) =>
            triples.flatMap((triple) => {
                const next = { ...row }
                const fits = terms.every((term, i) => {
                    if (!term.startsWith('?')) return term.slice(term.indexOf(':') + 1) === triple[i]
                    const name = term.slice(1)
                    next[name] ??= triple[i]
                    return next[name] === triple[i]
                })
                return fits ? [next] : []
            }),
        )
    }
    const bound = [...new Set(patterns.join(' ').match(/\?\w+/g) ?? [])].map((name) => name.slice(1))
    const names = match[2].trim() === '*' ? bound : match[2].trim().split(/\s+/).map((name) => name.slice(1))
    const unknown = names.find((name) => !bound.includes(name))
    if (unknown) throw new Error(`?${unknown} is not in the WHERE block.`)
    if (match[1]) {
        const seen = new Set<string>()
        rows = rows.filter((row) => {
            const key = names.map((name) => row[name]).join()
            return !seen.has(key) && seen.add(key)
        })
    }
    return { names, rows }
}
