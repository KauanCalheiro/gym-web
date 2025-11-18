// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: [
        '@nuxt/eslint',
        '@nuxt/ui',
        '@sidebase/nuxt-auth',
        '@nuxtjs/i18n',
    ],

    devtools: {
        enabled: true
    },

    css: ['~/assets/css/main.css'],

    ui: {
        theme: {
            defaultVariants: {
                size: 'xl',
            }
        }
    },

    routeRules: {
        '/': { prerender: true }
    },

    compatibilityDate: '2025-01-15',

    runtimeConfig: {
        public: {
            gymApi: process.env.GYM_API,
        },
    },

    i18n: {
        defaultLocale: 'en',
        strategy: 'no_prefix',
        locales: [{
            code: 'pt_br',
            file: 'pt_br.json',
        }, {
            code: 'en',
            file: 'en.json',
        },],
    },

    auth: {
        baseURL: process.env.GYM_API,
        globalAppMiddleware: {
            isEnabled: true,
            allow404WithoutAuth: true,
            addDefaultCallbackUrl: true,
        },
        provider: {
            type: 'local',
            pages: {
                login: '/auth/sign-in',
            },
            endpoints: {
                signIn: { path: '/auth/login', method: 'post' },
                signOut: { path: '/auth/logout', method: 'post' },
                signUp: { path: '/auth/register', method: 'post' },
                getSession: { path: '/auth/user', method: 'get' },
            },
            token: {
                sameSiteAttribute: 'lax',
                signInResponseTokenPointer: '/token',
            },
            refresh: {
                isEnabled: false,
            },
        }
    }
})
