# Priyansh Kashyap’s portfolio

A React portfolio with projects, work history and short engineering articles. The site uses hash links so article URLs work on a static host without routing rules.

## Run locally

Install dependencies with `npm ci`. Run `npm start` and open [localhost:3000](http://localhost:3000). Run `npm test -- --watchAll=false` for the article tests and `npm run build` to produce the static site in `build/`.

## Add an article

Append an entry in [src/posts.js](src/posts.js). Use a unique lowercase slug with hyphens and keep it stable when editing a title. The article index is at `#articles/all`, and each post has a link at `#articles/<slug>`.

Each section starts with a heading followed by paragraphs or a code block such as `{ code: "SELECT 1;" }`. An optional reference is a pair containing the link text and URL. The first three posts appear on the homepage and use the cover names `servers`, `world` and `rocket` from the shared illustration.

## Update the portfolio

Edit the introduction and social links in [Home.js](src/components/Home.js), employment in [About.js](src/components/About.js) and project details in [Projects.js](src/components/Projects.js). The résumé download uses [Priyansh_SDE1.pdf](src/assets/Priyansh_SDE1.pdf).

The header and article artwork were generated for this portfolio. Inter and Space Grotesk are served locally through Fontsource. Their licenses are in [font-licenses.txt](public/font-licenses.txt).
