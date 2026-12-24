# My Portfolio

A personal portfolio built with **React + Vite**. Dark/light theme, responsive layout, scroll animations, and automatic deployment to **GitHub Pages**.

## Customize

All content lives in [`src/data.js`](src/data.js): name, role, about, skills, experience, projects, education and social links. Edit that file and the whole site updates.

- Profile photo: put `avatar.jpg` in `public/` and set `avatar: './avatar.jpg'`
- Resume: put `resume.pdf` in `public/` and set `resumeUrl: './resume.pdf'`
- Colors: change the CSS variables at the top of `src/index.css`

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a repo on GitHub (name it `<your-username>.github.io` for a root URL, or any name).
2. Push this project to the `main` branch.
3. In the repo: **Settings → Pages → Source: GitHub Actions**.
4. Every push to `main` builds and deploys automatically via `.github/workflows/deploy.yml`.

Your site will be at `https://<your-username>.github.io/` (or `https://<your-username>.github.io/<repo-name>/`).
