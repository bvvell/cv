import {execFileSync} from 'node:child_process'

/**
 * The date the CV content last changed, as `YYYY-MM-DD`.
 *
 * Why:
 * - The date of the last commit that touched the CV text, not the build date: a deploy
 *   that only changes a post or a style must not make the CV look freshly updated.
 * - One source for every place that shows it: the "updated" line on the CV page and in
 *   its JSON-LD (via `vite.config.js`), and the sitemap's `lastmod` for `/cv/`.
 * - A shallow clone would report its single commit for any file, which is a wrong date
 *   that looks right, so it fails the build instead. The deploy job checks out full history;
 *   PR CI does not build, so its shallow checkout never gets here.
 */
const CV_CONTENT_FILES = ['src/data/cv.json']

const git = (args, cwd) => execFileSync('git', args, {cwd, encoding: 'utf8'}).trim()

export const cvUpdatedAt = (root = process.cwd()) => {
    if (git(['rev-parse', '--is-shallow-repository'], root) === 'true') {
        throw new Error('cvUpdatedAt: the repository is a shallow clone; check out with full history (fetch-depth: 0).')
    }
    const date = git(['log', '-1', '--format=%cs', '--', ...CV_CONTENT_FILES], root)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(`cvUpdatedAt: no commit found for ${CV_CONTENT_FILES.join(', ')}.`)
    }
    return date
}
