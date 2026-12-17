import fs from 'node:fs'
import path from 'node:path'
import {TOKENS, escapeHtml, renderCovers, renderFontFaces} from './generate-post-cover.mjs'

/**
 * Renders the site's share cards (OG images) into `dist/images/`:
 * - `og-default.jpg`: home, post lists, posts without a cover, 404;
 * - `og-cv.jpg`: the CV page.
 *
 * Why:
 * - Built from `cv.json` on every deploy, like `cv.pdf`, so a new role, stack or years
 *   of experience reach the cards without anyone remembering to redraw them.
 * - Same renderer as post covers, so every preview of the site shares palette and type.
 *
 * Both paths are also in `src/composables/useSiteHead.ts`, which points pages at them.
 */
const root = process.cwd()
const cv = JSON.parse(fs.readFileSync(path.join(root, 'src/data/cv.json'), 'utf8'))
const outDir = path.join(root, 'dist', 'images')

// The first few items read as the stack; the full list is on the page.
const CARD_STACK_ITEMS = 4

// What the site holds, one line each; the card's whole point is to show there is more than a CV.
const DEFAULT_CARD_CONTENTS = [
  'CV',
  'Gravel races, with GPX tracks',
  'Photo series',
  'Side projects: an app, a bot, YouTube'
]

const WIDTH = 1200
const HEIGHT = 630

const renderDefaultCard = () => `
<style>
  ${renderFontFaces()}
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; position: relative;
    font-family: 'Golos Text', -apple-system, 'Helvetica Neue', Arial, sans-serif;
    background: radial-gradient(120% 120% at 0% 0%, #f3ece0 0%, rgba(243, 236, 224, 0) 45%), ${TOKENS.paper};
  }
  /* Dot grid, as on the post covers. */
  .dots {
    position: absolute; inset: 0;
    background-image: radial-gradient(${TOKENS.dot} 2px, transparent 2px);
    background-size: 26px 26px; opacity: 0.35;
    -webkit-mask-image: linear-gradient(105deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 58%);
  }
  .text {
    position: relative; height: 100%;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 72px 80px 64px;
  }
  h1 { font-size: 88px; font-weight: 600; letter-spacing: -0.035em; line-height: 0.98; color: ${TOKENS.ink}; }
  .subtitle { margin-top: 22px; font-size: 30px; line-height: 1.3; color: ${TOKENS.inkBody}; }
  ul { list-style: none; display: grid; grid-template-columns: repeat(2, auto); justify-content: start; gap: 14px 64px; }
  li { font-size: 24px; line-height: 1.3; color: ${TOKENS.inkBody}; padding-left: 22px; position: relative; }
  li::before {
    content: ''; position: absolute; left: 0; top: 0.5em;
    width: 9px; height: 9px; border-radius: 50%; background: ${TOKENS.highlight};
  }
</style>
<div class="dots"></div>
<div class="text">
  <div>
    <h1>${escapeHtml(cv.personal.name)}</h1>
    <div class="subtitle">${escapeHtml(cv.personal.siteTagline)}</div>
  </div>
  <ul>${DEFAULT_CARD_CONTENTS.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>
</div>`

// `cv.json` strings carry `{experienceYears}`; the app fills it in `src/data/cvData.ts`.
const fillYears = (text) => text.split('{experienceYears}').join(cv.experienceYears)

await renderCovers([
  {
    out: path.join(outDir, 'og-default.jpg'),
    // Card-only layout and copy: the person behind the whole site, not just the CV.
    html: renderDefaultCard()
  },
  {
    out: path.join(outDir, 'og-cv.jpg'),
    // Who and what, in the words the home page uses for the same.
    eyebrow: `CV · ${cv.personal.homeSubtitle}`,
    title: cv.personal.name,
    subtitle: fillYears(cv.personal.homeMeta),
    caption: cv.coreStack.slice(0, CARD_STACK_ITEMS).join(' · ')
  }
])
