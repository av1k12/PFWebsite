# Portfolio Website

Personal portfolio for Avaneesh Konda — Purdue CS & Math '28.

Live at **[pf-website-seven.vercel.app](https://pf-website-seven.vercel.app/)**

## What it is

A single-page portfolio with a dark-first, glassmorphic UI: hero and contact links, experience (internships and research roles), featured projects (the GNN options-pricing engine and the Hoppr campus delivery platform), a technical skills breakdown, Purdue coursework, and a few things beyond the terminal.

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## Project structure

```
app/            App Router entry: layout, page, global styles
components/     Hero, experience, projects, skills, interests, navbar, footer, …
lib/            Site content (experience, projects, skills) and motion helpers
public/         Static assets
```

Site content lives in `lib/data.ts` — experience, projects, and skills are data, not hardcoded JSX, so updating the resume means editing one file.

## Running locally

```bash
git clone https://github.com/av1k12/PFWebsite.git
cd PFWebsite
npm install
npm run dev     # http://localhost:3000
```
