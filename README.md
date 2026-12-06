# 知时 — Chinese Zodiac & Daily Weather

A responsive Angular app for the current local time, location-based weather, and a Chinese zodiac and five-element birthday reading. Horoscope results can be shared with a URL.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Allow location access to load local weather; it is fetched from Open-Meteo.

## Verify

```bash
npm run build
npm test -- --watch=false
```

## Deploy on Vercel

The repository includes `vercel.json` with the Angular production output directory and a rewrite for client-side routes such as `/share`.

1. Push this repository to GitHub.
2. In Vercel, import the GitHub repository and select the repository root as the project root.
3. Use `npm run build` as the build command and `dist/china/browser` as the output directory. These values are also in `vercel.json`.
4. Deploy. Vercel will provide a public URL and can redeploy when you push changes to the connected branch.
