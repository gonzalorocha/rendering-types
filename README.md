# Rendering Types in Next.js

This project demonstrates different rendering strategies in Next.js 14+ with App Router.

## Available Pages

- **Home** (`/`) - Overview and comparison of rendering types
- **SSR** (`/ssr`) - Server-Side Rendering example
- **SSG** (`/ssg`) - Static Site Generation example
- **ISR** (`/isr`) - Incremental Static Regeneration example
- **CSR** (`/csr`) - Client-Side Rendering example

## Rendering Types Explained

### SSR (Server-Side Rendering)

- Pages are rendered on the server for each request
- Data is fetched on the server before sending HTML to the client
- Great for SEO and dynamic content
- Example: `/ssr` - Fetches SpaceX launches data on every request

### SSG (Static Site Generation)

- Pages are pre-built at build time
- Data is fetched during the build process
- Extremely fast loading times
- Perfect for content that doesn't change frequently
- Example: `/ssg` - Pre-generates pages for the first 5 pages of SpaceX launches

### ISR (Incremental Static Regeneration)

- Combines benefits of SSG and SSR
- Pages are pre-built but can be regenerated after build time
- Uses `revalidate` to set regeneration intervals
- Example: `/isr` - Pre-generates pages and revalidates every 60 seconds

### CSR (Client-Side Rendering)

- Pages are rendered in the browser using JavaScript
- Data is fetched after the page loads
- Good for highly interactive applications
- Example: `/csr` - Fetches data using `useEffect` in the browser

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Key Differences

| Aspect          | SSR                  | SSG                 | ISR                           | CSR              |
| --------------- | -------------------- | ------------------- | ----------------------------- | ---------------- |
| Build Time      | No pre-build         | Pre-built           | Pre-built                     | No pre-build     |
| Data Fetching   | Server (per request) | Server (build time) | Server (build + revalidation) | Client (browser) |
| Performance     | Good                 | Excellent           | Excellent                     | Varies           |
| SEO             | Excellent            | Excellent           | Excellent                     | Poor             |
| Content Updates | Real-time            | Requires rebuild    | Automatic (with revalidation) | Real-time        |
