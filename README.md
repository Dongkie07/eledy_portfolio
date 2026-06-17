# Eledy Jumawid | LabGuard Professional Portfolio

A Vercel-ready professional portfolio built with React, TypeScript, Tailwind CSS, and Vite. The design uses a soft polished palette inspired by the uploaded portrait while keeping the wording workplace-ready and focused on skills, case studies, credentials, and contact.

## Updates in this version

- Rewritten wording to sound more professional and job-ready.
- Contact section simplified to one direct **Send me email** button.
- Certificate and recognition filter buttons fixed so every category displays properly.
- `package-lock.json` is intentionally removed so npm installs from the public registry.
- `.npmrc` is included to avoid the previous internal registry timeout issue.

## Run locally

```bash
npm install --no-audit --no-fund
npm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Upload or push this folder to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.

## Personal details to edit

Open `src/data/portfolioContent.ts` and replace:

- `your.email@example.com`
- `+63 900 000 0000`
- Social media links

Then save and run the project again.
