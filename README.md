# Portfolio

> **Work in progress.** Check back later.

Built with Vite, React 19, TypeScript and GSAP.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## What we learned

- **Hidden nav is not a mobile nav.** The template hid the links under 640px with `display: none` and never added a replacement, so phones had no way to move around. Hiding is not the same as adapting; check every breakpoint for a way back in.
- **GSAP ignores CSS motion preferences.** Inline styles set by GSAP bypass `prefers-reduced-motion` in CSS, so the guard has to live in JS (`gsap.globalTimeline.timeScale`) alongside the CSS one.
- **A GitHub number needs its right label.** The profile's 337 counts commits, PRs and issues together, so the site says "contributions", not "commits".
- **Scroll-scrubbed video needs a keyframe on every frame.** Normal encodes only have a keyframe every few seconds, so seeking to the frame under the scroll position stutters. Re-encoding with `ffmpeg -g 1 -keyint_min 1` makes every seek instant. Verifying it headlessly also needs a server that answers HTTP Range requests, or the browser reports nothing seekable.
- **Ship the résumé as a PDF from `public/`.** A .docx renders differently on every machine, while a PDF with embedded fonts looks the same everywhere. The `download` attribute only forces a save for same-origin files, so the PDF lives in `public/` instead of being linked from a file host.
- **Use `object-position` to choose a crop, not `transform`.** On wide screens `object-fit: cover` crops the 4:3 video top and bottom. Shifting it up with `translateY` cut the subject's head off even more. `object-position: 50% 0%` instead picks which part of the video stays visible.
- **Preview a PDF as an image, not an `<iframe>`.** Phone browsers don't render PDFs inline, so an embedded PDF shows up blank or as a bare link on mobile. A JPEG of the page (`pdftoppm -jpeg -scale-to-x 800 -singlefile`) looks the same everywhere. It has to be regenerated whenever the PDF changes.
