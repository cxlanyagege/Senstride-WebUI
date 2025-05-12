<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { 
    UserOutlined,
    HomeOutlined,
    WarningOutlined,
    LogoutOutlined
} from '@ant-design/icons-vue';
import MainTab from './tabs/MainTab.vue';
import ProfileTab from './tabs/ProfileTab.vue';
import IncidentsTab from './tabs/IncidentsTab.vue';

import { getUserProfile } from '@/api/mockUser';

const selectedKeys = ref(['1']);
const showLogoutModal = ref(false);
const router = useRouter();
const username = ref('Loading...');
const isCollapsed = ref(false); // Sidebar collapsed state

function showProfile() {
    selectedKeys.value = ['3'];
}

function handleLogoutTab() {
    showLogoutModal.value = true; // Show the confirmation modal
}

function confirmLogout() {
    showLogoutModal.value = false;
    router.push('/'); // Redirect to the login or home page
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

// Function to handle window resize event
function handleResize() {
    isCollapsed.value = window.innerWidth <= 768;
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
        <!-- Sidebar -->
        <a-layout-sider 
            :collapsed="isCollapsed" 
            collapsible 
            @collapse="isCollapsed = !isCollapsed" 
            width="220" 
            theme="light">
            <div class="logo-container">
                <div class="avatar-container">                    
                    <a-avatar :size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }" icon="user">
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
                <a-menu-item key="3" @click="showProfile" class="custom-menu-item">
                    <UserOutlined />
                    <span>Profile</span>
                </a-menu-item>
                <a-menu-item key="4" @click="handleLogoutTab" class="custom-menu-item">
                    <LogoutOutlined />
                    <span>Log Out</span>
                </a-menu-item>
            </a-menu>
        </a-layout-sider>

        <!-- Main Content -->
        <a-layout>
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
}

@media (max-width: 768px) {
    .hamburger-menu {
        display: inline-block;
    }
}
</style>