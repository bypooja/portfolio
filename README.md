# Pooja.exe

A React portfolio featuring an interactive lab and a fast résumé page.

## Requirements

- Node.js 22.12+ or 24
- npm

## Getting started

From the project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Build the site and run the test suite |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Deploy the contents of `dist/` to a static web host. The site supports hosting from a subdirectory.

## Project files

- `src/profile.js` — portfolio content, projects, experience, and music
- `src/Details.jsx` — portfolio details and contact form
- `src/Lab.jsx` — interactive lab
- `src/main.jsx` — page entry points and résumé view
- `public/Pooja-Resume.pdf` — downloadable résumé

The contact form uses FormSubmit. Verify its activation from the deployed domain before relying on submissions. Tests use simulated responses and do not send email.

Font and icon license notices are in `public/licenses/`.
