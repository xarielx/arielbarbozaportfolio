# arielbarboza.com

This is the personal site of Ariel Barboza. The first screen is a command line. A manual page with the same facts is below it, and it works without JavaScript.

The site uses Astro and plain TypeScript. No language model runs on the page. The command line matches words to topics, and it reads all the facts from one file.

## Run the site

Use Node.js 22.

```bash
npm ci
```

```bash
npm run dev
```

## Change the content

Edit `src/data/record.ts`. The command line, the manual page and the SPARQL command all read it.

- `src/cli/answers.ts` has the commands and the topics.
- `src/cli/sparql.ts` runs `SELECT` queries with one basic graph pattern.
- `src/cli/games.ts` has the coaster and the penalty kick.

## Deploy

A push to `main` builds the site and publishes it to GitHub Pages. The build does not need a Font Awesome token.
