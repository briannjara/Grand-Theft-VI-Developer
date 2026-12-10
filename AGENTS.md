# Grand Theft Developer: a GTA VI-style developer portfolio

A developer portfolio built on the layout and motion of the GTA VI website (https://www.rockstargames.com/VI). Fan-made, not affiliated with Rockstar Games.

- **Layout and motion** match the live site exactly: layout, type scale, colours, timing and easing.
- **Content and artwork** are ours: the text in `CONTENT.md`, and the illustrations, logo and videos in `src/assets/`.

## Inputs

1. The user's prompts.
2. This file, and `CONTENT.md` for every word on the page.
3. `src/assets/` (artwork, logo, fonts, `hosted-media.json`) and the screen recordings in `src/references/`.
4. The live site: the source for layout, sizes, timing and motion only.

There is no earlier code, notes or known values. Never assume a value from memory or from how similar sites usually work; find it on the live site.

## Stack

React + Vite, Tailwind CSS, GSAP (ScrollTrigger), Lenis for smooth scrolling. Plain JavaScript, no TypeScript.

## Method: Record → Measure → Extract → Rebuild → Diff

1. **Record:** `src/references/` holds one screen recording per section of the live site. They are the reference for motion and never ship.
2. **Measure:** with playwright-core and headless Chrome, dump computed styles and bounding boxes from the live site, sampling every 50px of scroll at 375, 768, 1024, 1440, 1920 and 2560px wide, plus phone landscape.
3. **Extract:** read the live site's front-end code for exact triggers, durations, eases and values. Prefer these to values fitted from recordings.
4. **Rebuild:** build from the numbers.
5. **Diff:** run the same measurement on localhost and compare.

Rules:
- Measure before building. When something looks off, measure both sites; never adjust by eye.
- Before trusting live-site numbers, check that headless Chrome received the same page a real browser does (compare with the recordings).
- When a value breaks the pattern found so far, measure it at every width instead of forcing it into the pattern.

## Definition of done

A section is done only when:
- its diff is within 1px / 1% at every width above. Mobile is part of the section, never a follow-up;
- its motion matches its recording, checked frame by frame;
- its handoffs work: what happens to the previous section as it arrives, pins, navbar changes, and the cursor glow (a soft light behind the page that follows the pointer: match its size, colour, blur, layering, and when it fades or returns);
- its text fits its artwork;
- `prefers-reduced-motion: reduce` gives a readable, static version, and everything clickable works by keyboard with a visible focus outline;
- nothing earlier broke: re-run earlier sections' checks after changing shared code.

Report what was checked and what still doesn't match.

## Tools

- Measuring and diff scripts live in `tools/` and stay reusable: they take a URL, a viewport width and selectors.
- Measurement output and temporary files go in `.measure/`, which is git-ignored.

## Assets

```
src/assets/
  brand/              the logo poster (VI + wordmark) and the loader logo
  fonts/              Outfit and Barlow Condensed (free, Google Fonts)
  site/               every image the page loads, already cut to size
    hero/             collage pieces + logo layers, desktop + mobile
    meet-the-developer/  services/  highlights/  clients/  blog/  footer/
  source/             the original artwork, grouped by shape, and the hero piece outlines
  hosted-media.json   Cloudinary links to the two scroll-scrubbed videos
```

- Use `site/` as delivered and never edit it by hand. If a slot needs a different crop, re-cut it from `source/` with a script in `tools/`.
- On the first pass through the assets, record which file belongs to which section under Findings, and keep that map current.

## Artwork

Our own artwork only. Never download, hotlink or trace Rockstar's images, video, logos or fonts.

- Measure each artwork slot on the live site (box size, aspect ratio, crop, focal point) at every width and fit our art to it. Never upscale past the original size. When square art fills a wide or tall slot, place it whole and fill the rest with a blurred extension, so text baked into the art stays readable.
- Check every crop at desktop and phone widths: the subject stays in view and clear of the text over it. Put a card's text on the side where the art leaves room.
- **Hero:** match the live site's layer count, canvas size and positions so the intro lines up; measure them first. The poster shown after the intro must match the intro's last frame pixel for pixel, or the logo flickers at the swap. All logo layers come from the same source, so they stack exactly.
- If no asset fits a slot, use a plain placeholder of the right size and list it under Open differences.

## Scroll-scrubbed videos

- Import their links from `src/assets/hosted-media.json`; never copy URLs into components.
- Build renditions with Cloudinary URL transformations: keep every frame, add a keyframe every few frames, drop the audio, and give portrait phones a 9:16 crop that follows the subject. The poster is the first frame of the same crop, so nothing jumps when the video takes over.
- Check each video's real length and frame count before mapping it to scroll, and how many pixels of scroll each frame gets. If a short clip would step, play it over part of the scroll range and hold the first and last frames either side.

## Page map

| Live section | Our section |
|---|---|
| Loader | Loader, with our loader logo as the shape |
| Navbar | GTD monogram, menu icon, and a "Hire Me" pill that appears as the hero scrolls away |
| Hero (layered intro) | Our collage and logo, tagline, "Hire Me" button, tech tags, fan-made line |
| Launch Trailer | Meet the Developer: pinned scene, a wide featured card, and three project cards |
| Ultimate Edition | Services: scroll-scrubbed video backdrop and two service cards |
| Vice City, USA. | Miami, USA.: bio over the scroll-scrubbed city video |
| Feature cards | Four wide cards: Open to Work, After Hours, Case Study, Off the Clock |
| Shop | Clients: two cards |
| Featured News | Blog: three posts |
| Footer | Logo, "Build Your Own" pill, socials, links, disclaimer, "Rated D for Developer" badge |

Keep our own titles whatever the live site's headings say, and don't build promo strips or banners above the page. When the live page has something this page map doesn't, ask the user before building it.

## Content

Use the content from `CONTENT.md`, next to this file: it holds every word on the page, section by section. Put it in one content file, `src/content.js`, with one object per section, and have components read from it. `CONTENT.md` is the source of truth: when it changes, update `src/content.js` to match. A viewer makes the site theirs by editing `CONTENT.md` and swapping the artwork. Several images have titles painted into them; the copy in `CONTENT.md` matches them, so if you change one, change the other.

- **Voice:** first person ("I build…"). The developer's name appears only in the page title, the meta description and the bio.
- **Samples:** the name, projects, clients, numbers and links are samples for viewers to replace. Keep every link in one `LINKS` object, all set to `#`. Never present samples as real: where artwork shows real company logos or badges, label it "Sample".
- **Disclaimer:** "Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games." appears in the hero, the footer and the meta description. Never remove it.

## Project memory

This file is the only context that carries between prompts and sessions. Keep it current so a new session can pick up exactly where the last one stopped.

- **Progress:** update it at the end of every task, before replying: done, in progress, next, and open differences from the live site. Write it for someone with no other context.
- **Findings:** add facts as they're established (asset map, how sizes scale, breakpoints, colours, fonts, code layout, non-obvious problems) with where each was measured.
- Keep both short. Delete anything proven wrong, and collapse finished work into one line.

## Git

- Commits are authored by the user. **Never add an AI co-author or attribution line** to commits or PRs.
- Commit only when asked. Never force-push.

## Progress

**Done:** full responsive page is in place. Updated the bio to Njaramba, matched the live cursor glow, and made scroll-scrubbed videos catch up to the latest scroll position after each seek. Desktop and phone checks found no horizontal overflow; both portrait video renditions loaded and scrubbed to the sampled scroll position. Synced the visible copy and footer social labels in `src/content.js` to `CONTENT.md`, including BNM, Nairobi copy, and Website.

**In progress:** comparing section motion and artwork crops against the supplied recordings.

**Next:** complete frame-by-frame diffs at the target desktop and phone widths; tune measured mismatches and recheck earlier sections after shared-motion changes.

**Open differences:** hero timing and section motion are not yet frame-by-frame verified. The current live site has post-launch content absent from the recordings; the browser cannot play the supplied `.mov` references, and ffprobe/ffmpeg are unavailable for local frame extraction. The Meet scene's Play links and all sample links remain `#`; the menu icon is visual-only. Cloudinary rendition frame counts have not been independently verified.

## Findings

### Asset map

- `assets/brand/`: `loader-logo.svg` is the loader mark; `logo-poster.png` supplies the full gradient VI/Grand Theft Developer hero and footer logo artwork.
- `assets/fonts/`: Outfit variable, Barlow Condensed 700 and Barlow Condensed 900 (WOFF2, Latin subset).
- `assets/hosted-media.json`: Cloudinary links for the Services scrub video (neck rotation, 1280x720, 24 fps, 34 scrubbed frames) and the Miami city scrub video (sportbike to street/palms, 1280x720, 24 fps, 149 frames).
- `assets/site/hero/`: Desktop/mobile shard pieces, poster, poster logo, GTA letters and VI letters for the layered hero intro.
- `assets/site/meet-the-developer/`: `scene.avif` uses the project-supercar scene; `featured-desktop.avif`/`featured-mobile.avif` use sportbike art; `card-1.avif` through `card-3.avif` use the AI, 3D and React Native project artwork.
- `assets/site/services/`: `card-tall-desktop.avif` and `card-tall-mobile.avif` use the hotel-sign neon art; `card-short.avif` uses the rooftop art.
- `assets/site/highlights/`: `open-to-work.avif` (sunset coast), `after-hours.avif` (nightclub), `the-heist.avif` (vault heist), `off-the-clock.avif` (alligator float).
- `assets/site/clients/`: `clients.avif` is the happy-clients key rack; `testimonial.avif` is the Miami postcard testimonial.
- `assets/site/blog/`: `post-1.avif` through `post-3.avif` are the three blog covers.
- `assets/site/footer/logo.avif`: Footer logo.
- `assets/source/`: Original/cut-source artwork grouped by shape: posters, squares, scenes, banners, projects, clients, blog and 10 hero-mask outlines for desktop and mobile.
- Live site body background measured as `rgb(12, 13, 27)` at 750 x 341; use `#0c0d1b`. The live heading font is `ArtDecoMedium` and is not reused.
- `src/assets/`: Vite starter assets were removed; page artwork and fonts are delivered under the project-root `assets/`.
- `public/favicon.svg` is the custom GTD favicon; the previous Vite icon sprite was removed.
- `references/` at the project root contains the live-section screen recordings used for motion review: `01-hero-intro.mp4` plus five `.mov` files covering hero scroll through features/footer. The custom instructions also reference `src/references/`, but that folder does not exist in the current project.
- `assets/README.md` documents the delivered asset package and replacement workflow.
- Hero static poster artwork is `assets/site/hero/desktop/poster.avif` (2560x1440) and `assets/site/hero/mobile/poster.avif` (640x640); use these instead of the shard/logo pieces reserved for the intro animation.
- Desktop intro shards and logo layers share a 2560x1440 canvas; mobile layers share a 1366x1366 canvas. `poster-logo.avif` is layered over `poster.avif` for the final still. The loader uses `assets/brand/loader-logo.svg`.
- `references/01-hero-intro.mp4` is 12.884s at 2988x1666. 100ms frame samples show the poster first, a dark hold through about 4.4s, shard/logo assembly from roughly 4.5–6.4s, then the settled hero through about 7.8s. The implementation starts that assembly immediately after preloading rather than reproducing the recording's blank hold.
- Live-site measurements from the browser: at 1440x900 the fixed navbar sat at y=60 with a 115px height and the hero art measured about 1066x599; at 375x812 the fixed navbar measured about 90px tall. A live promotional strip accounts for the navbar's y offset and is intentionally excluded from this portfolio.
- Live cursor glow measured at 1440x900: 2160px square, centered on the pointer, radial `rgb(31, 31, 56)` fading to transparent at 50% opacity; at 375x812 it measured 1218px square. The portfolio now hides it on touch/narrow screens and for reduced motion.
- Navbar and hero content live in `src/App.jsx` and `src/content.js`; `LINKS` is the single link map. The poster switches at 720px. Local browser checks: hero art is 1066x599 at 1440x900 and 328x328 in the current 375x812 Windows emulation (360px layout width with its scrollbar); neither has horizontal overflow. Reduced motion uses the static poster.
- Scroll behavior and Meet/Services markup live in `src/App.jsx`; their copy lives in `src/content.js`. Local 1440x900 measurements: hero 900px tall; Meet scene sticky at 900px with a 1066x470px featured card; Services stage 900px tall in a 1845px section. At 375x812 emulation there is no horizontal overflow; the Windows browser scrollbar leaves a 360px layout viewport.
- The Services video URL is derived from `assets/hosted-media.json`; Cloudinary keeps the source frame rate, removes audio, sets 0.15s keyframe intervals, and uses `c_fill,ar_9:16,g_auto,w_720` on phones up to 720px. Local browser checks returned 1280x720 desktop and 720x1280 portrait media, both 1.5s after transformation; exact transformed frame count is not independently verified.
- Miami, the four alternating highlight cards, Clients, Blog and footer are now rendered in `src/App.jsx`; all copy and `#` links are centralized in `src/content.js`. Clients and Blog share a swipeable, scroll-snapping `CardCarousel`.
- Both video sections derive scrub renditions and first-frame posters from `assets/hosted-media.json`. Cloudinary poster checks returned 1280x720 desktop and 720x1280 portrait images. Local browser metadata: Services 1.5s; City 6.291667s; exact frame counts remain unverified.
- Video seeking is coalesced during an in-flight seek and reapplies the latest scroll progress on `seeked`; browser samples at the midpoint matched both desktop and portrait renditions within 0.003s.
- Local responsive checks found no horizontal overflow at 375, 720, 768, 1024, 1440, 1920, 2560px and 844x390. At 1440x900, City is 1980px tall and highlight cards are 1066x430; at 375x812 (360px layout width), City is 1462px tall and highlight cards are 328x345. Reduced motion removes City pinning and image transitions; keyboard focus outlines and mobile carousel controls were verified.
