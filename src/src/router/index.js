import Landing from '@/views/landing/Landing.vue';
import Login from '@/views/login/LogIn.vue';
import ForgotPassword from '@/views/login/ForgotPassword.vue';
import Dashboard from '@/views/patient/dashboard.vue'
import UserRoleSelect from '@/views/signup/UserRoleSelect.vue';
import UserRegister from '@/views/signup/UserRegister.vue';
import PreScreenForm from '@/views/signup/PreScreenForm.vue';
import { createWebHistory, createRouter } from 'vue-router';
import MapDashboard from '@/views/map/MapDashboard.vue';
import OAuthCallBack from '@/views/signup/OAuthCallback.vue';

const routes = [
    { path: '/', component: Landing },
    { path: '/login', component: Login },
    { path: '/forgotpw', component: ForgotPassword},
    { path: '/patient', component: Dashboard },
    { path: '/prescreenform',  component: PreScreenForm},
    { path: '/mapdashboard', component: MapDashboard},
    { path: '/userroleselect', name: 'UserRoleSelect', component: UserRoleSelect},
    { path: '/userregister/:role?', name: 'UserRegister', component: UserRegister, props: true},
    { path: '/auth/callback', name: 'OAuthCallback', component: OAuthCallBack}
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
