# Momen Salama’s portfolio

A full-stack engineering portfolio with a frontend focus, featuring accessible interfaces, collaborative editing, REST APIs, and automated testing.

Adapted from the [Magic UI Portfolio template](https://github.com/magicuidesign/portfolio). Profile, experience, and project copy live in [`src/data/resume.ts`](./src/data/resume.ts).

## Run locally

Use Node.js 22.12 or later and npm.

```sh
git clone https://github.com/momensalama/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Sharing the portfolio

The homepage and `/portfolio` show the same content. Share `/portfolio` when a messaging app has cached an old homepage preview. Both pages use the portrait and role from the profile. Keep the portrait centered in the social card so it fits a square crop.

## Update the CV

Replace [the PDF](./public/Momen-Salama-CV.pdf) in place and keep its filename. **View CV** opens it directly in a new tab. The shareable link `/cv` and the previous `/Momen-Salama-Frontend.pdf` URL redirect to the same file. Update the website copy separately in [the profile](./src/data/resume.ts).

## Build for Cloudflare Pages

Run `npm run build:pages` to generate the static site in `out/`, then `npm run test:export` to verify the exported PDF, redirects, and case studies. Preview that directory with `wrangler pages dev out` so the server applies `_redirects`. The Pages project accepts this directory by Direct Upload.
