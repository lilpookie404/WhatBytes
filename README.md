# WhatBytes Storefront

**Live demo:** [what-bytes-beryl-one.vercel.app](https://what-bytes-beryl-one.vercel.app/)

A responsive storefront assignment built with Next.js. The design follows the supplied product-listing reference, with category and price filters, product details, demo reviews, and a cart saved in the browser. New product reviews are saved locally in the current browser.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm test
npm run build
```

## Routes

- `/` — searchable product listing and filters
- `/product/[id]` — product details
- `/cart` — cart contents, quantities, and total

## Repository

Public GitHub repository: [github.com/lilpookie404/WhatBytes](https://github.com/lilpookie404/WhatBytes)
