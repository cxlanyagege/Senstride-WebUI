import Landing from '@/views/landing/Landing.vue';
import Login from '@/views/login/LogIn.vue';
import ForgotPassword from '@/views/login/ForgotPassword.vue';
import PatientDashboard from '@/views/users/PatientDashboard.vue'
import ClinicianDashboard from '@/views/users/ClinicianDashboard.vue'
import UserRoleSelect from '@/views/signup/UserRoleSelect.vue';
import UserRegister from '@/views/signup/UserRegister.vue';
import PreScreenForm from '@/views/signup/PreScreenForm.vue';
import { createWebHistory, createRouter } from 'vue-router';
import MapDashboard from '@/views/map/MapDashboard.vue';
import OAuthCallBack from '@/views/signup/OAuthCallback.vue';
import { fontSize, applyFontSize } from '@/services/fontSizeService';

const routes = [
    { path: '/', component: Landing },
    { path: '/login', component: Login },
    { path: '/forgotpw', component: ForgotPassword},
    { 
        path: '/patient', 
        component: PatientDashboard,
        meta: { requiresAuth: true } // Need authentication
    },
    { 
        path: '/clinician',
        component: ClinicianDashboard, 
        meta: { requiresAuth: true } // Need authentication
    },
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

// Global navigation guard
// This guard checks if the user is authenticated before accessing certain routes
// and redirects to the login page if not.
// It also saves the original route to redirect back after successful login.
// This is useful for protecting routes that require authentication.
router.beforeEach((to, from, next) => {
    // Check if the route requires authentication
    if (to.matched.some(record => record.meta.requiresAuth)) {
        // Check if the user is logged in - either via JWT token or OAuth user info
        const isLoggedIn = localStorage.getItem('token') !== null || localStorage.getItem('user') !== null;
        
        if (!isLoggedIn) {
            // If no, redirect to login page
            next({
                path: '/login',
                // Save the original route to redirect back after login
                query: { redirect: to.fullPath }
            });
        } else {
            next();
        }
    } else {
        // No authentication required, proceed to the route
        next();
    }
});

// Re-apply font size after each route change
router.afterEach(() => {
  // Delayed a bit to ensure the DOM is updated
  setTimeout(() => {
    const savedFontSize = localStorage.getItem('app-font-size');
    if (savedFontSize) {
      applyFontSize(parseInt(savedFontSize));
    }
  }, 50);
});

export default router
