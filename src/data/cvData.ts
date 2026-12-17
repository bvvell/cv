import rawCvData from './cv.json'

/**
 * Years of experience, shown on the CV, the home page and in SEO text.
 *
 * Why:
 * - One number, many places: the CV summary, the home meta line (en/be/ru) and the
 *   home page description all say it. Bumping it once a year should touch one line.
 * - A fixed string, not a value computed from the current date: the site is
 *   prerendered, and a number that changes between build and visit would flip on hydration.
 * - Kept in `cv.json`, not here: build scripts read it too (the CV share card), and they
 *   can read JSON but not TypeScript.
 */
export const EXPERIENCE_YEARS = rawCvData.experienceYears

const EXPERIENCE_YEARS_TOKEN = '{experienceYears}'

/**
 * `cv.json` with `{experienceYears}` filled in.
 *
 * Why:
 * - `cv.json` stays plain content; the token lets its strings mention the number
 *   without repeating it. Import CV data from here, not from the JSON directly,
 *   so no consumer ever sees the raw token.
 */
const filledCvData = JSON.parse(
    JSON.stringify(rawCvData).split(EXPERIENCE_YEARS_TOKEN).join(EXPERIENCE_YEARS)
) as typeof rawCvData

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/**
 * `2026-12-17` → `17 December 2026`.
 *
 * Why by hand, not `toLocaleDateString`: the page is prerendered in Node and hydrated
 * in the browser, and their locale data can format the same date differently.
 */
export const formatCvDate = (iso: string): string => {
    const [year, month, day] = iso.split('-').map(Number)
    return `${day} ${MONTHS[month - 1]} ${year}`
}

/**
 * CV data with placeholders filled in, plus the date its content last changed.
 *
 * Why `updatedAt` lives here: the CV page and its JSON-LD both show it, and both
 * already read CV data from this module; the date itself comes from git at build time.
 */
export const cvData = {
    ...filledCvData,
    updatedAt: {iso: __CV_UPDATED_AT__, label: formatCvDate(__CV_UPDATED_AT__)}
}
