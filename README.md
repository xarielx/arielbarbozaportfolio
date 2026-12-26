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

Edit `src/data/record.ts`. The command line, the manual page, the SPARQL command, the structured data and the `llms.txt` files all read it.

- `src/cli/answers.ts` has the commands and the topics.
- `src/cli/sparql.ts` runs `SELECT` queries with one basic graph pattern.
- `src/cli/games.ts` has the coaster and the penalty kick.

## Search engines and AI assistants

The build makes these outputs from the record:

- The manual page has the full career record as static HTML. Crawlers do not need JavaScript to read it. The role details, the questions and the full description are in closed `details` elements. This keeps the page short for people, and the text stays in the HTML.
- `src/data/schema.ts` makes the schema.org graph for the home page: `WebSite`, `ProfilePage`, `Person` and `FAQPage`.
- `src/data/llms.ts` makes `/llms.txt`, a short index, and `/llms-full.txt`, the full record in Markdown.
- `public/robots.txt` permits all crawlers and names the AI crawlers.
- `public/og.png` is the image that link previews show. It is 1200 by 630 pixels. Make a new image if the name or the role changes.

Write each answer in `faq` as a complete statement with the full name. AI assistants quote one answer at a time.

## Deploy

A push to `main` builds the site and publishes it to GitHub Pages. The build does not need a Font Awesome token.
