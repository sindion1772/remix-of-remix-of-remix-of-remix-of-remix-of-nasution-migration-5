# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploy to Vercel

All page data, Reel covers, illustrations, favicon, and the Storyline PDF are committed locally in this repository. No Lovable CDN connection is needed to display the site.

1. Push this repository to GitHub and import it into Vercel.
2. Keep the included `vercel.json` build command: `bun run build`.
3. Deploy. When Vercel sets its `VERCEL` environment variable, the build automatically uses Nitro's `vercel` preset and generates Vercel's serverless output.

The site has no AI features and does not require AI credentials.

## Content and remixing

Page content, package details, gallery metadata, review covers, menu previews, the banner videos, and icons are stored in the repository (`src/` and `public/`). They travel with a project remix or GitHub export; no media needs to be copied from the original project's storage.

Google Fonts supplies fonts only. Instagram, TikTok, and Threads links open their respective services; linked social posts remain controlled by those services, not this repository.

Run `bunx vitest run src/test/content-portability.test.ts --maxWorkers=2` to check that local media exists and is tracked, and that page content does not reference temporary or project-specific media storage.
