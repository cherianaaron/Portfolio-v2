# Portfolio-v2

Aaron Cherian's personal site. One static page, built with [Astro](https://astro.build) and deployed by Vercel.

## Add photos

1. **Remove the location from each photo first.** This repository is public, so the original file can be downloaded from GitHub even though the website never serves it.
   - iPhone: in Photos, select the photos, tap Share, then Options, and turn off Location. Save or AirDrop the copies.
   - Mac: open the photo in Preview, then Tools > Show Inspector > GPS > Remove Location Info.
   - Windows: right-click the file, then Properties > Details > Remove Properties and Personal Information.
2. On GitHub, open the [`photos`](photos) folder and choose **Add file > Upload files**.
3. Drop in JPEG, PNG, WebP or AVIF files (up to 25 MB each) and commit to `main`. Export HEIC and RAW files as JPEG first; the build skips them.

The photos appear in the Photo section after Vercel finishes deploying. To remove one, delete its file.

- **Order** follows the file name, so start names with `01-`, `02-` and so on to choose it.
- **Captions** come from the file name: `01-big-bend-at-dusk.jpg` becomes "Big bend at dusk". Camera names such as `DSC_0123.jpg` get no caption.
- Any size and shape works. The build resizes and rotates each photo and removes its camera and GPS data. If any metadata were left in a published image, the build would fail.

The [`art`](art) folder works the same way for the Art section.

If you would rather not strip locations by hand, make this repository private. Files already uploaded stay in the git history either way.

## Change links

Email, GitHub, LinkedIn and blog are in [`src/config.ts`](src/config.ts). While `blog` is empty, its icon shows "Blog coming soon!". Put a URL there and it becomes a normal link.

Jobs, technologies, software and hardware projects are in [`src/content.ts`](src/content.ts). The intro line is in [`src/components/Hero.astro`](src/components/Hero.astro) and the About text is in [`src/pages/index.astro`](src/pages/index.astro).

## Add a portrait

Save a square photo as `src/assets/portrait.jpg` (PNG, WebP and AVIF also work). It appears beside the About text, and the layout adjusts by itself. The metadata advice above applies to it too.

The robot in the intro is drawn from `src/assets/hero-cutout.png`. Any picture with a transparent background works in its place: bright areas become dense characters and dark areas become dots.

## Run it locally

Needs Node 24.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # production build and photo metadata check
npm run lint
npm run typecheck
```
