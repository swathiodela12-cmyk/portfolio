# Swathi Odela — Portfolio

A modern, responsive personal portfolio built with React + Vite.

## 🚀 Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

To build for production (e.g. to deploy on Vercel/Netlify/GitHub Pages):

```bash
npm run build
npm run preview   # preview the production build locally
```

## ✏️ How to personalize (everything lives in ONE file)

Open **`src/data/portfolioData.js`** — every piece of text, every link, and your project details are in that file. You do not need to touch any component code to update your content.

Specifically, edit these values there:

| What | Where | How |
|---|---|---|
| **Profile photo** | `personalInfo.profileImage` | Put your photo in the `public/` folder (e.g. `public/profile.jpg`), then set `profileImage: "/profile.jpg"`. Leave it as `""` to keep the auto "SO" initials avatar. |
| **Email** | `personalInfo.email` | Replace with your real email. |
| **GitHub URL** | `personalInfo.github` | Replace with your GitHub profile link. |
| **LinkedIn URL** | `personalInfo.linkedin` | Replace with your LinkedIn profile link. |
| **Resume PDF** | `personalInfo.resumeUrl` | Put your resume as `public/resume.pdf`, keep the default path, and the "Resume" button in the navbar will work automatically. |
| **Project links** | `projects[].github` / `projects[].link` | Add your repo URL and/or live demo URL for each project. Empty strings show the link as disabled/greyed out. |
| **Bio, facts, skills, experience, achievements, education** | rest of the file | Edit the text/arrays directly — the layout updates automatically. |

## 🌓 Dark / Light mode

Defaults to dark mode. The toggle (sun/moon icon in the navbar) switches themes and remembers the user's choice via `localStorage`.

## 📁 Folder structure

```
portfolio-swathi/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── profile.jpg      <- add your photo here (see above)
│   └── resume.pdf       <- add your resume here (see above)
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx            # assembles all sections
    ├── index.css          # design tokens + all styling
    ├── data/
    │   └── portfolioData.js   # ← ALL your content lives here
    ├── hooks/
    │   ├── useTheme.js    # dark/light mode logic
    │   └── useReveal.js   # scroll-reveal animation logic
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectCard.jsx
        ├── Experience.jsx
        ├── Achievements.jsx
        ├── Education.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── SectionHeading.jsx
```

## 🎨 Design notes

- **Fonts:** Space Grotesk (headings), Inter (body text), JetBrains Mono (labels, dates, tags) — loaded from Google Fonts in `index.html`.
- **Colors:** defined as CSS variables in `src/index.css` under `:root`, `[data-theme="dark"]`, and `[data-theme="light"]` — change them there to re-theme the whole site instantly.
- **Icons:** from the `lucide-react` package.
- **Animations:** sections fade/slide in on scroll (respects `prefers-reduced-motion`); skill bars animate in when visible; hero has a typing effect cycling through your two career goals.

## 🌐 Deploying

The easiest options:
- **Vercel** — import the GitHub repo, framework preset "Vite", done.
- **Netlify** — build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — run `npm run build`, then deploy the `dist/` folder (you may need to set a `base` path in `vite.config.js` matching your repo name).
