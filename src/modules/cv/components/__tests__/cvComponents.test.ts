// @vitest-environment jsdom
import {mount} from '@vue/test-utils'
import {describe, expect, it} from 'vitest'
import CvHeader from '../cvHeader/cvHeader.vue'
import CvSkills from '../cvSkills/cvSkills.vue'
import CvSummary from '../cvSummary/cvSummary.vue'

describe('cv presentational components', () => {
    it('renders the core stack under the summary', () => {
        const wrapper = mount(CvSummary, {props: {summary: 'Front-end developer.', coreStack: ['Vue 3', 'TypeScript']}})
        expect(wrapper.find('.core-stack').text()).toBe('Core stack: Vue 3 · TypeScript')
    })

    it('omits the core stack line when there is none', () => {
        const wrapper = mount(CvSummary, {props: {summary: 'Front-end developer.'}})
        expect(wrapper.find('.core-stack').exists()).toBe(false)
    })

    it('renders the summary', () => {
        const wrapper = mount(CvSummary, {props: {summary: 'Front-end developer.'}})
        expect(wrapper.get('h2').text()).toBe('Summary')
        expect(wrapper.get('p').text()).toBe('Front-end developer.')
    })

    it('renders skills and technologies lists', () => {
        const wrapper = mount(CvSkills, {
            props: {
                skills: {title: 'Skills', items: ['Vue 3', 'TypeScript']},
                technologies: {title: 'Technologies', items: ['Vite', 'SCSS']}
            }
        })
        const text = wrapper.text()
        expect(text).toContain('Skills')
        expect(text).toContain('Technologies')
        expect(text).toContain('Vue 3')
        expect(text).toContain('Vite')
    })

    it('renders the header with name and contacts', () => {
        const wrapper = mount(CvHeader, {
            props: {
                personal: {
                    name: 'Uladzimir Biarnatski',
                    location: 'Europe / Remote',
                    contacts: {
                        email: 'a@b.com',
                        linkedin: 'https://linkedin.com/in/x',
                        telegram: 'https://t.me/x'
                    }
                }
            }
        })
        expect(wrapper.get('h1').text()).toBe('Uladzimir Biarnatski')
        expect(wrapper.text()).toContain('a@b.com')
        expect(wrapper.text()).toContain('LinkedIn')
    })

    it('shows when the CV was updated next to the PDF link', () => {
        const wrapper = mount(CvHeader, {
            props: {
                personal: {
                    name: 'Uladzimir Biarnatski',
                    location: 'Europe / Remote',
                    contacts: {email: 'a@b.com', linkedin: 'https://linkedin.com/in/x', telegram: 'https://t.me/x'}
                },
                updatedAt: {iso: '2026-12-17', label: '17 December 2026'}
            }
        })
        const time = wrapper.get('.cv-pdf time')
        expect(time.attributes('datetime')).toBe('2026-12-17')
        expect(wrapper.get('.cv-pdf').text()).toContain('updated 17 December 2026')
    })
})
