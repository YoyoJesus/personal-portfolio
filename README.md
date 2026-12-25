# Personal Portfolio

Serves to show case my work and experience. Originally based on the astro-zen vercel template, now running on SvelteKit.

The "When I'm Not Coding" section (Letterboxd, Spotify, Steam) is rendered on the server and cached at Vercel's edge. After 60 seconds a cached page is refreshed in the background, so it stays current without redeploying. Games load separately from `/api/games` because the Xbox API is slow.

Project icons come from a subset of Devicon. After adding a `devicon-*` icon to `src/lib/config.ts`, run `python scripts/devicon-subset.py` (needs `fonttools` and `brotli`).

## Getting Started

Copy `.env.example` to `.env` and fill in the keys.

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Installs dependencies                       |
| `npm run dev`     | Starts local dev server at `localhost:5173` |
| `npm run build`   | Builds the production site                  |
| `npm run preview` | Previews the production build locally       |
| `npm run check`   | Type-checks the project                     |
| `npm test`        | Runs the parser tests                       |
