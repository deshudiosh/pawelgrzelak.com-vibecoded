# Improvement ideas

The [project context](PROJECT_CONTEXT.md) records the agreed scope and the current implementation. The [release checklist](RELEASE.md) tracks work for the first publication, including the Specimens video exports and the Embroidery page. The items below are proposals.

## Content and navigation

- Finish the copy for Specimens vol2 and Mushrooms before featuring either work. Use the modular Specimens layout when the imagery supports a full presentation. Review the initial HTML titles, subtitles and descriptions as well as the text inserted by JavaScript.
- Review mobile navigation on Mushrooms, which lacks the hamburger button. Check keyboard focus, menu state (`aria-expanded` and `aria-controls`), scrollbar visibility, caption contrast and playback controls on public pages.
- Align copyright years and favicon markup. Check static navigation links alongside those generated from `PROJECTS` when changing the project sequence.

## Media and performance

- Measure transfer size, Largest Contentful Paint and video requests for the homepage and the heaviest project page at desktop and mobile widths. Check which orientation loads on a throttled mobile connection and whether off-screen gallery videos start together.
- Consider lazy loading gallery media and an H.264 alternative if browser tests identify a playback gap. Compare gradients, organic detail and slow movement when evaluating encodes.
- Review placeholder assets after replacing their references in the templates. Keep unused design references out of the published files. If filenames with repeated orientation tokens are renamed, update their consumers together.

## Search, sharing and dependencies

- Add individual meta descriptions to the homepage and project pages. The [All links page](../links/index.html) already has one. Once the production URL structure is confirmed, add canonical URLs and Open Graph titles, descriptions, images and page types. Consider JSON-LD afterwards.
- Review self-hosting or subsetting Google Fonts and Font Awesome. Evaluate the scrolling benefit and runtime cost of Lenis with reduced motion enabled and disabled.

## Presentation ideas

The [double-landing proposal](DOUBLE-LANDING-PLAN.md) has its own design and performance criteria. Scroll progress, parallax, cursor effects and animated grain have lower priority than the work itself. The current collection gives little reason to introduce infinite scrolling, filters, theme switching or gesture navigation.
