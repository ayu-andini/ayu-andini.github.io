# Ayu Andini, QA Engineer portfolio

Source code for [ayu-andini.github.io](https://ayu-andini.github.io), my personal portfolio. It covers my QA work (UAT and functional testing on two government web applications), my QA Engineer Bootcamp project, the web applications I built before moving into QA, and how to reach me.

## Tech stack

- Next.js 15 (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 3.4, with brand colors defined as CSS variables in `app/globals.css`
- No animation library: motion is plain CSS plus one small IntersectionObserver component
- GitHub Pages, deployed by GitHub Actions

## Run it locally

You need Node.js 20 (the version the deploy workflow uses).

```bash
git clone https://github.com/ayu-andini/ayu-andini.github.io.git
cd ayu-andini.github.io
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To check the production build, run `npm run build`. The static site is written to `out/`, which you can serve with any static file server, for example `python -m http.server 8000 --directory out`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies with `npm ci`, builds the site, and publishes `out/` to GitHub Pages. A push to `main` changes the live site within a few minutes, so make changes on a separate branch and merge when they are ready.

`out/` is build output. Do not commit it.

## Project structure

```
app/
  globals.css         Brand colors per theme, focus style, motion rules
  layout.tsx          Metadata and the script that applies the saved theme before first paint
  page.tsx            Section order
components/
  Navigation.tsx      Header, current-section marker, mobile menu
  Hero.tsx            Name, role, introduction, photo
  About.tsx           Background, education, certifications
  TechStack.tsx       Skills and tools (section id "skills")
  Experience.tsx      Work history
  Projects.tsx        QA project and development projects
  Contact.tsx         Email, LinkedIn, GitHub
  Footer.tsx
  RevealOnScroll.tsx  Fades sections in as they scroll into view
  ThemeContext.tsx    Light and dark theme state
  ThemeToggle.tsx
public/
  Ayu-Andini.webp     Profile photo
```

## Editing

- **Content:** all text lives in the component files listed above. Experience, projects, skills, and certifications are plain arrays at the top of each file.
- **Colors:** edit the `--color-primary`, `--color-secondary`, and `--color-accent` variables in `app/globals.css`. Light mode uses darker shades than dark mode so text keeps a WCAG AA contrast ratio of at least 4.5:1. Check contrast again after any color change.
- **Motion:** add the `reveal` class to an element to fade it in on scroll. Every animation is turned off when the visitor's system asks for reduced motion.

## Contact

- Email: [ayuandi517@gmail.com](mailto:ayuandi517@gmail.com)
- LinkedIn: [linkedin.com/in/ayu-andinii](https://www.linkedin.com/in/ayu-andinii)
- GitHub: [@ayu-andini](https://github.com/ayu-andini)
