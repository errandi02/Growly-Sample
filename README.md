# Growly Static Demo

This folder contains a static, GitHub Pages friendly demo of the original `client` app.

It keeps the original frontend structure and styling as much as possible, but replaces every backend call with a local mock API backed by `localStorage`.

## What is mocked

- Login and register
- Session and fake auth token
- Feed posts
- Profiles, experience, education and skills
- Community, follows and mentors
- Messages and conversations
- Marketplace, project detail pages and related sections
- Project creation and supporting forms
- AI/chat responses with canned demo output

All demo data persists in the browser via `localStorage`, so CRUD style interactions keep working between refreshes.

## Install dependencies

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Open [package.json](./package.json) and replace:

```json
"homepage": "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/"
```

with your real GitHub Pages URL.

3. Install dependencies if you have not done it yet:

```bash
npm install
```

4. Publish:

```bash
npm run deploy
```

5. In GitHub, confirm Pages is serving from the `gh-pages` branch if needed.

## Notes

- Routing uses `HashRouter`, so direct links work on GitHub Pages without a backend.
- Vite is configured with `base: "./"` for static hosting compatibility.
- The app does not use the original backend or database.
- No real secrets, credentials or production data are included.
