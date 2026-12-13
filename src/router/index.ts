import type {RouteLocation, RouteRecordRaw} from 'vue-router'
import {NotFoundPage} from '@/modules/notFound/pages'
import {EXPERIENCE_YEARS} from '@/data/cvData'
import {RouteName} from './routeNames'

/**
 * Route table.
 *
 * Why:
 * - `route.meta.title/description` is the single source of truth for page-level SEO text.
 * - `src/composables/useSiteHead.ts` reads these meta fields to generate `<title>`, canonical, OG/Twitter, and JSON-LD.
 */
declare module 'vue-router' {
    interface RouteMeta {
        title?: string
        description?: string
        locale?: 'be' | 'ru'
    }
}

export const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: RouteName.Home,
        component: () => import('@/modules/home/pages/homePage/homePage.vue'),
        meta: {
            title: 'Uladzimir Biarnatski — UI Engineer / Front-end Developer',
            description: `Front-end developer with ${EXPERIENCE_YEARS} years of experience, building back-office platforms with Vue and TypeScript. CV, selected work, and short posts.`
        }
    },
    {
        path: '/cv',
        redirect: {name: RouteName.Cv}
    },
    {
        path: '/cv/',
        name: RouteName.Cv,
        strict: true,
        component: () => import('@/modules/cv/pages/cvPage/cvPage.vue'),
        meta: {
            title: 'Uladzimir Biarnatski — CV',
            description: `UI engineer / front-end developer, ${EXPERIENCE_YEARS} years: Vue 3, TypeScript and micro-frontends for back-office platforms. Full CV with a PDF to download.`
        }
    },
    {
        path: '/posts',
        redirect: {name: RouteName.Posts}
    },
    {
        path: '/posts/',
        name: RouteName.Posts,
        strict: true,
        component: () => import('@/modules/posts/pages/postsIndexPage/postsIndexPage.vue'),
        meta: {
            title: 'Запісы — Uladzimir Biarnatski',
            description: 'Запісы пра ровар і гравійныя гонкі, маршруты з GPX, здымкі і ўласныя невялікія праекты — ад Telegram-бота да YouTube-канала.',
            locale: 'be'
        }
    },
    {
        path: '/posts/ru',
        redirect: {name: RouteName.PostsRu}
    },
    {
        path: '/posts/ru/',
        name: RouteName.PostsRu,
        strict: true,
        component: () => import('@/modules/posts/pages/postsIndexPage/postsIndexPage.vue'),
        meta: {
            title: 'Заметки — Uladzimir Biarnatski',
            description: 'Заметки про велосипед и гравийные гонки, маршруты с GPX, съёмки и свои небольшие проекты — от Telegram-бота до YouTube-канала.',
            locale: 'ru'
        }
    },
    {
        path: '/posts/ru/:slug',
        redirect: (to: RouteLocation) => ({
            name: RouteName.PostsRuPost,
            params: to.params,
            query: to.query,
            hash: to.hash
        })
    },
    {
        path: '/posts/ru/:slug/',
        name: RouteName.PostsRuPost,
        strict: true,
        component: () => import('@/modules/posts/pages/postsPostPage/postsPostPage.vue'),
        meta: {
            title: 'Заметки — Uladzimir Biarnatski',
            description: 'Заметка.',
            locale: 'ru'
        }
    },
    {
        path: '/posts/:slug',
        redirect: (to: RouteLocation) => ({
            name: RouteName.PostsPost,
            params: to.params,
            query: to.query,
            hash: to.hash
        })
    },
    {
        path: '/posts/:slug/',
        name: RouteName.PostsPost,
        strict: true,
        component: () => import('@/modules/posts/pages/postsPostPage/postsPostPage.vue'),
        meta: {
            title: 'Запісы — Uladzimir Biarnatski',
            description: 'Запіс.',
            locale: 'be'
        }
    },
    {
        path: '/:pathMatch(.*)*',
        name: RouteName.NotFound,
        component: NotFoundPage,
        meta: {
            title: '404 — Uladzimir Biarnatski',
            description: 'Page not found.'
        }
    }
]
