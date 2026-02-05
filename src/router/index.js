import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import ArticleDetail from '@/views/ArticleDetail.vue'
import Articles from '@/views/Articles.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/articles', component: Articles },
  { path: '/articles/:slug', component: ArticleDetail },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
