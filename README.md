# Portfolio: Andras Perak

Next.js (App Router), TypeScript, Tailwind CSS, Motion. Exported as static files for GitHub Pages.

```
npm install
npm run dev        # local preview
npm run build      # static site in out/
```

Text such as name, tagline and email lives in `content/site.json`; the main menu in `content/menu.json`.

## Add a shoot or film
1. Put the original images in `media/<name>/`.
2. Copy a file in `content/visual/` to `content/visual/<name>.json` and edit it.
3. For video, put a short muted loop in `public/video/` and set `preview` and `youtubeId`.

The showreel is set under `reel` in `content/site.json`. Image sizes and blur placeholders are made automatically.

## Add a code project
1. Put screenshots in `media/code-<name>/`.
2. Copy a file in `content/code/` to `content/code/<name>.json` and edit it. Leave `github` or `demo` empty if there is none.

Skills are grouped in `content/skills.json`.

## Your details (`content/site.json`)
- `email`, `socials`, `bio`, `about`: shown on About and Contact.
- `formKey`: access key from web3forms.com; turns on the contact form. It is visible in the site's code, as such keys are meant to be.
- `about.portrait`, `about.cv`: put the files in `public/` and write e.g. `/cv.pdf`.

## Stages
- [x] 1. Layout and navigation
- [x] 2. Main menu (landing)
- [x] 3. Visual side
- [x] 4. Code side
- [x] 5. About and contact
- [x] 6. Animation polish
