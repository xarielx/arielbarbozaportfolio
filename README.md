# arielbarboza.com

This is the personal site of Ariel Barboza. It is one page: projects, career, skills, about and contact. It has a dark theme and a light theme, and it works without JavaScript.

The site uses Astro, TypeScript and plain CSS. The page reads all the facts from one file.

## Run the site

Use Node.js 22.

```bash
npm ci
```

```bash
npm run dev
```

## Change the content

Edit `src/data/record.ts`. The page, the structured data and the `llms.txt` files all read it.

- `timeline` sets the rows of the career section. When you add a role to `roles`, add its `id` to `timeline`.
- `links` sets the labels around the portrait. Their positions are in `src/components/Portrait.astro`.
- The colors of the two themes are at the top of `src/styles/global.css`.

## Search engines and AI assistants

The build makes these outputs from the record:

- The home page has the full career record as static HTML. Some of it is in sections that open on a click. Crawlers do not need JavaScript to read it.
- `src/data/schema.ts` makes the schema.org graph for the home page: `WebSite`, `ProfilePage`, `Person` and `FAQPage`.
- `src/data/llms.ts` makes `/llms.txt`, a short index, and `/llms-full.txt`, the full record in Markdown.
- `public/robots.txt` permits all crawlers and names the AI crawlers.
- `public/og.png` is the image that link previews show. It is 1200 by 630 pixels. Make a new image if the name or the role changes.

Write each answer in `faq` as a complete statement with the full name. AI assistants quote one answer at a time.

## Deploy

A push to `main` builds the site and publishes it to GitHub Pages. The build does not need a Font Awesome token.
