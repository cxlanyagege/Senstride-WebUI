import Landing from '@/components/Landing.vue'
import Login from '@/components/LogIn.vue'
import ForgotPassword from '@/components/ForgotPassword.vue'
import Dashboard from '@/views/patient/dashboard.vue'
import PatientTest from '@/views/patient/patientTest.vue'
import { createWebHashHistory, createRouter } from 'vue-router'

const routes = [
    { path: '/', component: Landing },
    { path: '/login', component: Login },
    { path: '/forgotpw', component: ForgotPassword},
    { path: '/test', component: PatientTest },
    { path: '/patient', component: Dashboard },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router
