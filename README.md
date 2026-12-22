# Pooja.exe

A static React portfolio with an interactive lab and a fast résumé page. Both pages share the work history, project details, listening panel, contact form and downloadable résumé.

## Publish the ready-made site

1. Extract `Pooja-Static-Site.zip` into your site's web directory. Place `index.html` directly in the destination directory. Keep `fast/`, `assets/`, `art/`, `icons/`, `licenses/`, the PDF and the other files alongside it.
2. Open the hosted URL over HTTPS. Follow the link to the fast version, refresh that page, and check the résumé download. Both pages also work in a subdirectory.
3. Test the contact form from your published domain. Check Gmail and Spam for a FormSubmit activation request. If one arrives, confirm the form from that email and verify that the test message arrives.

The site needs standard static hosting with directory indexes. It works without an application server, database, URL rewrites or private keys. On a host with automated builds, use `npm ci && npm run build` and publish `dist`.

## Where messages go

Both forms send the visitor's name, email and message directly to [FormSubmit](https://formsubmit.co/documentation) for forwarding to **poojakhedhar@gmail.com**. Look for “New message from Pooja’s portfolio” in Gmail. The address is also public on the contact page.

The website keeps no submission files or local inbox. [FormSubmit says it retains submissions for 30 days](https://formsubmit.co/help). Messages in Gmail follow your inbox settings. Changing the destination email or hosting domain may require a new confirmation.

The portal shows success when FormSubmit accepts the request. The browser waits up to 35 seconds for a response. If confirmation fails, the form preserves the text on the page and offers a prefilled email draft. A timeout can happen even when Gmail receives the message. The website never retries automatically.

## Work on the source

Use Node.js 22.12+ or 24 with npm. From the extracted `portfolio` directory, run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` to build and check both pages, the PDF, the technology icons and simulated contact responses. Automated tests do not send email. Run `npm run preview` to inspect the production build locally.

- Edit `src/profile.js` for contact links, interests, projects, experience, technology categories and music.
- Edit `src/Details.jsx` for the bio, case windows, scan and form. The FormSubmit integration is in `src/contact.js`.
- Edit `src/main.jsx` for the header and fast résumé view. The lab scenes are in `src/Lab.jsx`.
- Replace `public/Pooja-Resume.pdf` to change the download. Review the personal details before publishing.
- After edits, run `npm run build` and upload the contents of `dist/`.

## Lab details

The monitor boots once per tab. Its power button replays the intro. Click the kitten or type ↑ ↑ ↓ ↓ ← → ← → B A to read the hidden note. Interface sounds start muted. The browser remembers the chosen theme. The Face Attendance demo uses an animated illustration and never asks for camera access.

The monitor and devices use lightweight WebP renders with CSS perspective and HTML controls. Portrait phones have a separate composition. Later rooms load artwork as visitors approach. A desktop Three.js module generates the flower on scroll, with a CSS fallback for browsers without WebGL. The fast page skips the lab artwork and Three.js. Reduced motion disables the intro, camera movement and cursor trail.

The experience section lists five roles. The playground groups twenty technology keys into five categories. The AI Skin Analysis project and revised PDF describe the React and TypeScript web app with FastAPI. The Centre for Special Surgery card reflects Pooja’s description of React, Node.js and PostgreSQL, plus Next.js from the résumé. The project Lighthouse scores come from the résumé.

The music panel plays Apple's 30-second previews of “Tu hai kahan” by AUR and “Bairan” by Banjaare on demand. The browser requests audio directly from Apple. Playback depends on connectivity and regional availability. The player pauses when scrolled out of view. Lab sound effects have a separate toggle.

The typefaces are DM Sans, Space Grotesk, Pixelify Sans, IBM Plex Mono and a subset of Caveat. The technology logos use Simple Icons. License notices are in `public/licenses/`.
