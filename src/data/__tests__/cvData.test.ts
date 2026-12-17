import {describe, expect, it} from 'vitest'
import {EXPERIENCE_YEARS, cvData, formatCvDate} from '../cvData'

describe('cvData', () => {
    it('fills the experience years into the CV text', () => {
        expect(cvData.summary).toContain(`${EXPERIENCE_YEARS} years`)
        expect(cvData.personal.homeMeta).toContain(`${EXPERIENCE_YEARS} years`)
    })

    it('leaves no unresolved tokens anywhere in the data', () => {
        expect(JSON.stringify(cvData)).not.toMatch(/\{experienceYears\}/)
    })

    it('carries the build-time CV date, formatted the same on server and client', () => {
        expect(cvData.updatedAt).toEqual({iso: '2026-01-02', label: '2 January 2026'})
    })

    it('formats CV dates without depending on the runtime locale', () => {
        expect(formatCvDate('2026-12-17')).toBe('17 December 2026')
    })
})
