<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
    UserOutlined,
    HomeOutlined,
    WarningOutlined,
    LogoutOutlined,
    MenuOutlined,
    QuestionCircleOutlined
} from '@ant-design/icons-vue';
import MainTab from './tabs/MainTab.vue';
import ProfileTab from './tabs/ProfileTab.vue';
import IncidentsTab from './tabs/IncidentsTab.vue';

import { getUserProfile } from '@/api/mockUser';

const selectedKeys = ref(['1']);
const showLogoutModal = ref(false);
const router = useRouter();
const username = ref('Loading...');
const sidebarVisible = ref(true);
const isMobile = ref(false);

// Handle sidebar margin based on platform
const mainContentStyle = computed(() => {
  if (!sidebarVisible.value || isMobile.value) {
    return { marginLeft: '0' };
  }
  return { marginLeft: '220px' };
});

function showProfile() {
    selectedKeys.value = ['3'];
}

// Handle avatar container style
const avatarContainerStyle = computed(() => {
    return {
        cursor: 'pointer'
    };
});

function handleLogoutTab() {
    showLogoutModal.value = true; // Show the confirmation modal
}

function confirmLogout() {
    showLogoutModal.value = false;
    // Clear the login token
    localStorage.removeItem('token');
    localStorage.removeItem('currentUserEmail');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    router.push('/'); // Redirect to the landing page
}

const fetchUsername = async () => {
  try {
    const currentEmail = localStorage.getItem('currentUserEmail');
    const profile = await getUserProfile(currentEmail);
    username.value = profile.fullName || 'Guest User'; // Fallback to 'Guest User' if fullName is not available
  } catch (error) {
    console.error('Get username failed', error);
    username.value = 'Guest User';
  }
};

function handleResize() {
    if(window.innerWidth <= 768) {
        sidebarVisible.value = false;
        isMobile.value = true;
    } else {
        sidebarVisible.value = true;
        isMobile.value = false;
    }
}

// Function to toggle sidebar visibility
function toggleSidebar() {
    sidebarVisible.value = !sidebarVisible.value;
}

// Function to handle tab switching from MainTab component
function handleSwitchToIncidents() {
    console.log('Switching to Incidents tab from Dashboard component');
    selectedKeys.value = ['2'];
}

onMounted(() => {
  fetchUsername();
  handleResize();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<template>
    <a-layout style="min-height: 100vh">
        <div class="hamburger-menu" @click="toggleSidebar">
            <a-button type="primary" shape="circle" size="large">
                <template #icon><MenuOutlined /></template>
            </a-button>
        </div>
        
        <!-- Overlay for mobile view -->
        <transition name="fade">
            <div v-if="sidebarVisible && isMobile" class="sidebar-overlay" @click="sidebarVisible = false"></div>
        </transition>
          
        <!-- Sidebar -->
        <transition name="slide">
            <a-layout-sider 
                v-if="sidebarVisible"
                width="220" 
                theme="light"
                class="sidebar">            
            <div class="logo-container">
                <div class="avatar-container" @click="showProfile" :style="avatarContainerStyle">                    
                    <a-avatar :size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }">
                        <template #icon><UserOutlined /></template>
                    </a-avatar>
                    <div class="username">{{ username }}</div>
                </div>
            </div>
            <a-menu v-model:selectedKeys="selectedKeys" theme="light" mode="inline" class="custom-menu">
                <a-menu-item key="1" class="custom-menu-item">
                    <HomeOutlined />
                    <span>Main</span>
                </a-menu-item>
                <a-menu-item key="2" class="custom-menu-item">
                    <WarningOutlined />
                    <span>Incidents</span>
                </a-menu-item>
            </a-menu>
            
            <!-- Bottom buttons -->
            <div class="sidebar-bottom">
                <div class="bottom-buttons">
                    <a-button type="text" class="bottom-btn accessibility-btn">
                        <QuestionCircleOutlined />
                    </a-button>
                    <a-button type="text" class="bottom-btn logout-btn" @click="handleLogoutTab">
                        <LogoutOutlined />
                    </a-button>
                </div>
            </div>
        </a-layout-sider>
        </transition>

        <!-- Main Content -->
        <a-layout class="main-content-wrapper" :style="mainContentStyle">
            <a-layout-content style="margin: 24px 16px 0">
                <template v-if="selectedKeys[0] === '1'">
                    <!-- Added the event listener to handle switchToIncidents events -->
                    <MainTab @switchToIncidents="handleSwitchToIncidents" />
                </template>
                <template v-else-if="selectedKeys[0] === '2'">
                    <IncidentsTab />
                </template>
                <template v-else-if="selectedKeys[0] === '3'">
                    <ProfileTab />
                </template>
            </a-layout-content>
        </a-layout>
    </a-layout>

    <!-- Logout Confirmation Modal -->
    <a-modal 
        v-model:open="showLogoutModal" 
        title="Confirm Logout" 
        @ok="confirmLogout" 
        @cancel="() => showLogoutModal.value = false">
        <p>Are you sure you want to log out?</p>
    </a-modal>
</template>

<style scoped>
.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background-color: #e6e6e6;
}

.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.avatar-container:hover {
  transform: scale(1.05);
  opacity: 0.9;
}

.username {
  color: #333;
  font-size: 16px;
  font-weight: 500;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-title span {
  font-weight: 500;
}

.dashboard-card {
  height: 350px;
  background-color: #2d6596;
}

:deep(.custom-menu .ant-menu-item:hover) {
  background-color: #e4f0f8 !important; /* Light blue hover color */
  color: #042f56;
}

:deep(.ant-menu-item-selected) {
  background-color: #2d6596;
  color: #e4f0f8;
}

:deep(.custom-menu .ant-menu-item-selected:hover) {
  background-color: #042f56  !important; /* Keep the selected color when hovering on already selected item */
  color: #e4f0f8 !important;
}

.hamburger-menu {
    display: none;
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 1000;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.sidebar-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 998;
}

/* Main content wrapper */
.main-content-wrapper {
    margin-left: 220px;
    transition: margin-left 0.3s ease;
}

@media (max-width: 768px) {
    .hamburger-menu {
        display: inline-block;
    }
    
    /* No need applying margin when sidebar is hidden */
    .main-content-wrapper {
        margin-left: 0;
    }
    
    /* When sidebar is visible on mobile, make it fixed */
    .sidebar {
        position: fixed !important;
        height: 100vh;
        z-index: 999;
        left: 0;
        top: 0;
        box-shadow: 2px 0 8px rgba(0,0,0,0.15);
    }
}

/* Fade in/out animation for overlay */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* Slide in/out animation for sidebar */
.slide-enter-active,
.slide-leave-active {
    transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
    transform: translateX(-100%);
}

/* Sidebar fixed style */
.sidebar {
    position: fixed;
    height: 100vh;
    overflow-y: auto;
    left: 0;
    top: 0;
    z-index: 999;
    display: flex;
    flex-direction: column;
}

/* Extended sidebar */
.custom-menu {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
}

/* Bottom sidebar buttons */
.sidebar-bottom {
    margin-top: auto;
    padding: 16px;
    border-top: 1px solid #f0f0f0;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: #fff;
}

.bottom-buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

.bottom-btn {
    font-size: 18px;
    height: 40px;
    width: 40px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.bottom-btn:hover {
    background-color: #e4f0f8;
    color: #042f56;
}

.accessibility-btn {
    color: #2d6596;
}

.logout-btn {
    color: #ff4d4f;
}
</style>