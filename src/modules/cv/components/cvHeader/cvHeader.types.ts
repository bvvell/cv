/**
 * Types for CV header props.
 *
 * Why:
 * - Keeps prop shape explicit and reusable.
 */
/** When the CV content last changed: `iso` for `<time datetime>`, `label` to show. */
export interface CvUpdatedAt {
    iso: string
    label: string
}

export interface Personal {
    name: string
    /** Role line under the name; the same string the home page and JSON-LD `jobTitle` use. */
    homeSubtitle?: string
    location: string
    contacts: {
        email: string
        linkedin: string
        github?: string
        telegram: string
    }
}
