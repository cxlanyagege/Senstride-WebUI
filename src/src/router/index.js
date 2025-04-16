import Dashboard from '@/views/patient/dashboard.vue'
import PatientTest from '@/views/patient/patientTest.vue'
import { createWebHashHistory, createRouter } from 'vue-router'

const routes = [
    { path: '/test', component: PatientTest },
    { path: '/patient', component: Dashboard },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router