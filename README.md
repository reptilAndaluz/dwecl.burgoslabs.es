# DWECL Labs (`dwecl.burgoslabs.es`)

Interactive Client-Side Web Development (DWECL) practice portal featuring 21 unit-tested JavaScript exercises, async katas, a browser code viewer with live TypeScript transpilation, and instructor testing guides, deployed on Cloudflare Workers Static Assets.

[![GitHub Stars](https://img.shields.io/github/stars/reptilAndaluz/dwecl.burgoslabs.es?style=for-the-badge&logo=github&label=Stars)](https://github.com/reptilAndaluz/dwecl.burgoslabs.es/stargazers) [![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![Jest](https://img.shields.io/badge/Jest-30.x-C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/) [![ESLint](https://img.shields.io/badge/ESLint-8.x-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/) [![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-Static%20Assets-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com/)

## Features

- Categorized exercise portal ([`public/index.html`](public/index.html)) with interactive block filters for first-term exercises (`trimestre-1`), async katas (`katas/asincronia-js`), and upcoming second-term exercises (`trimestre-2`).
- Co-located Jest test suites (`21` suites, `45` unit tests) across [`public/ejercicios/trimestre-1/`](public/ejercicios/trimestre-1), paired with shared browser/Node helpers in [`public/shared/`](public/shared).
- Browser-based GitHub source viewer ([`public/visor.html`](public/visor.html)) supporting syntax highlighting and sandboxed live execution for HTML, JavaScript, and TypeScript.
- Instructor guide ([`public/docs/guia-profesor.html`](public/docs/guia-profesor.html)) detailing Jest setup and test adaptation, plus automated edge hosting via [`wrangler.jsonc`](wrangler.jsonc).

## Installation

### Method 1: Local Development & Tests (Recommended)

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/reptilAndaluz/dwecl.burgoslabs.es.git
   cd dwecl.burgoslabs.es
   npm install
   ```
2. Run the Jest test suite, ESLint, and Prettier checks:
   ```bash
   npm test
   npm run lint
   npm run format
   ```
3. Preview the static portal locally with Wrangler:
   ```bash
   npm run dev
   ```

### Method 2: Deploy to Cloudflare Workers

1. Authenticate with Cloudflare:
   ```bash
   npx wrangler login
   ```
2. Deploy static assets and custom domain routing (`dwecl.burgoslabs.es`) configured in [`wrangler.jsonc`](wrangler.jsonc):
   ```bash
   npm run deploy
   ```

## Requirements

- **Node.js**: v20 or later with npm.
- **Cloudflare Account & Wrangler**: Required only for `npm run dev` / `npm run deploy` edge deployment to `dwecl.burgoslabs.es`.
