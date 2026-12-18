# Suryadeepan S — Portfolio Website

Personal developer portfolio for **Suryadeepan S** (Java Backend & Full Stack Developer), built with React and deployed on Vercel.

Live URL: https://suryadeepan-portfolio.vercel.app

## Easy Editing Guide

All personal details, bio, CGPA, location, projects, resume timeline, certifications, and blog posts live in one file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js) — Edit `CURRENT_CGPA`, `profile`, `projects`, `experience`, `education`, `certifications`, or `blogPosts`. Updating `CURRENT_CGPA`, `profile.location`, or `profile.college` updates every section automatically.
- [`src/assets/portraitUri.js`](src/assets/portraitUri.js) — Embedded studio portrait used in the hero and resume header.

## Local Development

```bash
npm install
npm start
```

Run tests and verify a production build before pushing:

```bash
npm test -- --watchAll=false
npm run build
```

## Auto-Deploy with GitHub + Vercel

1. Commit and push edits to your GitHub repository (`main` branch).
2. Connect that GitHub repository to the `suryadeepan-portfolio` project in Vercel (Settings -> Git) so every `git push` automatically builds and updates the live site.
