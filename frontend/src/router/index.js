import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('../views/ArticlesView.vue')
    },
    {
        path: '/articles/:id',
        name: 'article',
        component: () => import('../views/ArticleView.vue')
    },
    {
        path: '/analytics',
        name: 'analytics',
        component: () => import('../views/AnalyticsView.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router