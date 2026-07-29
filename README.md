# Remo — Resume move (MVP)

This repository contains an MVP scaffold for Remo ("Resume move"): an AI-assisted resume and interview preparation web app built with Next.js 15, TypeScript, Tailwind CSS, and MongoDB.

Getting started

1. Install dependencies

```bash
cd c:\Users\jct\Desktop\abico
npm install
```

2. Environment

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

3. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000

What is included (MVP)

- Basic Next.js app router scaffold
- Tailwind CSS + PostCSS
- Simple UI components (Navbar, Footer, Dashboard cards, Resume builder skeleton)
- MongoDB connection helper and basic Mongoose models for `User` and `Resume`
- API route for resumes

Next steps

- Run `npm install` to fetch packages and type defs.
- Wire up NextAuth providers in `app/api/auth` and secure routes.
- Implement full resume schema, PDF generation endpoint, and AI interview assistant endpoints (use OpenAI or similar; do not enable autonomous behavior).
- Add tests, CI, and Vercel deployment configuration.

Notes

This scaffold is deliberately minimal to give you a working base. After installing packages, run the dev server and open the browser to verify. If anything fails, paste the terminal output and I will iterate.
