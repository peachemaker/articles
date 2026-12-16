import { createApp } from 'vue'
import { createStore } from 'vuex'
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import router from './router'
import api from './services/api'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import App from './App.vue'
import './style.css'

const store = createStore({
    state() {
        return {
            articles: []
        }
    },
    mutations: {
        setArticles(state, articles) {
            state.articles = articles
        }
    },
    actions: {
        async fetchArticles({ commit }) {
            const response = await api.get('/articles')
            commit('setArticles', response.data)
        }
    }
})

const vuetify = createVuetify({
    components,
    directives
})

createApp(App)
    .use(store)
    .use(vuetify)
    .use(router)
    .mount('#app')