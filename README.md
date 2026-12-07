# Momen Salama’s portfolio

A frontend engineering portfolio focused on accessible product interfaces, design systems, API integration, and automated testing.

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

## Build for Cloudflare Pages

Run `npm run build:pages` to generate the static site in `out/`. Preview that directory with `wrangler pages dev out`. The Pages project accepts this directory by Direct Upload.
