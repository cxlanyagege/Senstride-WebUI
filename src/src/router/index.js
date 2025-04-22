import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../components/Landing.vue'
import Login from '../components/LogIn.vue'
import ForgotPassword from '@/components/ForgotPassword.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/login', component: Login },
  { path: '/forgotpw', component: ForgotPassword}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router