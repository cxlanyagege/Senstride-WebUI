<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
    UserOutlined,
    HomeOutlined,
    WarningOutlined,
    LogoutOutlined,
    SettingOutlined,
    RightOutlined
} from '@ant-design/icons-vue';
import AccessibilityPanel from '@/components/AccessibilityPanel.vue';

import { getUserProfile } from '@/api/mockUser';

const props = defineProps({
  menuItems: {
    type: Array,
    default: () => [
      { key: '1', icon: HomeOutlined, label: 'Main' },
      { key: '2', icon: WarningOutlined, label: 'Incidents' }
    ]
  },
  defaultSelectedKey: {
    type: String,
    default: '1'
  },
  tabs: {
    type: Object,
    required: true
  },
});

const emit = defineEmits(['tabChange']);
const selectedKeys = ref([props.defaultSelectedKey]);
const showLogoutModal = ref(false);
const router = useRouter();
const username = ref('Loading...');
const sidebarVisible = ref(true);
const isMobile = ref(false);
const profileVisible = ref(true);
const showAccessibilityOptions = ref(false);

// Handle sidebar margin based on platform
const mainContentStyle = computed(() => {
  if (!sidebarVisible.value || isMobile.value) {
    return { marginLeft: '0' };
  }
  return { marginLeft: '240px' }; // Adjusted to match the new floating sidebar
});

// Handle logo container style
const logoContainerStyle = computed(() => {
  return {
    backgroundColor: profileVisible.value ? '#e4f0f8' : 'transparent',
    height: profileVisible.value ? (isMobile.value ? '160px' : '180px') : '46px',
    borderRadius: '8px'
  };
});

function showProfile() {
    profileVisible.value = false; // Hide avatar view
    selectedKeys.value = ['profile'];

    if (isMobile.value) {
        sidebarVisible.value = false;
    }
    
    emit('tabChange', 'profile');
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

const userAvatar = ref('');

const fetchUsername = async () => {
  try {
    const currentEmail = localStorage.getItem('currentUserEmail');
    const profile = await getUserProfile(currentEmail);
    username.value = profile.fullName || 'Guest User'; // Fallback to 'Guest User' if fullName is not available
    
    // Set user avatar if available
    if (profile && profile.avatarSrc) {
      userAvatar.value = profile.avatarSrc;
    }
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

// Function to toggle accessibility options
function toggleAccessibilityOptions() {
    showAccessibilityOptions.value = !showAccessibilityOptions.value;
}

// Function to handle menu item clicks
function handleMenuItemClick(key) {
    if (key === 'profile') {
        // If clicking profile, hide the avatar view
        profileVisible.value = false;
    } else {
        // If clicking other menu items, show the avatar view
        profileVisible.value = true;
    }
    
    if (isMobile.value) {
        sidebarVisible.value = false;
    }
    
    selectedKeys.value = [key];
    emit('tabChange', key);
}

// Handle profile update event
const handleProfileUpdate = () => {
  fetchUsername(); // When profile is updated, fetch the latest username
};

onMounted(() => {
  fetchUsername();
  handleResize();
  window.addEventListener('resize', handleResize);
  
  // Handle storage event to update sidebar profile
  window.addEventListener('storage', (event) => {
    if (event.key === 'mock-user-profiles') {
      fetchUsername(); // Refetch username when user profiles are updated
    }
  });
  
  // Listen for custom profile update event
  window.addEventListener('profile-updated', handleProfileUpdate);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('profile-updated', handleProfileUpdate);
});
</script>

<template>
    <a-layout style="min-height: 100vh">
        <transition name="menu-slide">
            <div class="hamburger-menu" v-if="!sidebarVisible || !isMobile" @click="toggleSidebar">
                <a-button type="primary" class="menu-button">
                    <template #icon><RightOutlined class="menu-icon" /></template>
                </a-button>
            </div>
        </transition>
        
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
                <div class="logo-container" :style="logoContainerStyle">                
                    <transition name="profile-fade" mode="out-in">
                        <!-- Avatar -->
                    <div v-if="profileVisible" class="avatar-container" @click="showProfile" :style="avatarContainerStyle">                    
                        <a-avatar class="user-avatar" :size="isMobile ? 60 : 80" :src="userAvatar">
                            <template #icon><UserOutlined /></template>
                        </a-avatar>
                        <div class="username">{{ username }}</div>
                    </div>
                    <a-menu v-else class="custom-menu profile-menu" :selectedKeys="selectedKeys" theme="light" mode="inline">
                        <!-- 添加上方空白区域 -->
                        <div class="blank-spacer"></div>
                        <a-menu-item 
                            key="profile" 
                            class="custom-menu-item"
                            @click="handleMenuItemClick('profile')">
                            <UserOutlined />
                            <span>Profile</span>
                        </a-menu-item>
                    </a-menu>
                </transition>
            </div>
            <a-menu v-model:selectedKeys="selectedKeys" theme="light" mode="inline" class="custom-menu">
                <a-menu-item 
                  v-for="item in menuItems" 
                  :key="item.key" 
                  class="custom-menu-item"
                  @click="handleMenuItemClick(item.key)"
                >
                    <component :is="item.icon" />
                    <span>{{ item.label }}</span>
                </a-menu-item>
            </a-menu>
            
            <!-- Use standalone accessibility panel -->
            <AccessibilityPanel v-model:visible="showAccessibilityOptions" />
            
            <!-- Bottom buttons -->
            <div class="sidebar-bottom">
                <div class="bottom-buttons">
                    <a-button type="text" class="bottom-btn accessibility-btn" @click="toggleAccessibilityOptions">
                        <SettingOutlined />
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
                <component 
                  :is="tabs[selectedKeys[0]]" 
                  @switchToIncidents="handleMenuItemClick('2')"
                />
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
  padding: 0;
  margin: 0;
  overflow: hidden;
  transition: height 0.4s ease, background-color 0.4s ease, border-radius 0.4s ease;
}

.avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  transition: transform 0.2s ease, opacity 0.2s ease;
  padding: 16px 0;
  width: 100%;
}

.avatar-container:hover {
  transform: scale(1.05);
  opacity: 0.9;
}

.user-avatar {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.username {
  color: #333;
  font-size: 16px;
  font-weight: 500;
  text-align: center;
  max-width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.profile-menu {
  width: 100%;
  border-right: none !important;
  background-color: transparent !important;
  margin-top: 60px !important;
  margin-bottom: 60px !important;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}

.blank-spacer {
  height: 4px;
  width: 100%;
}

:deep(.profile-menu .ant-menu-item) {
  height: 40px;
  line-height: 40px;
  margin: 0;
  padding-left: 24px !important;
  padding-right: 16px;
  position: relative;
  margin-left: 0 !important;
}

:deep(.profile-menu-item) {
  margin-left: 0;
  margin-right: 0;
  height: 40px;
  line-height: 40px;
  padding: 0 24px;
  border-radius: 0;
  margin-top: 4px;
  margin-bottom: 8px;
  width: 100%;
  transition: all 0.4s ease;
}

:deep(.profile-menu-item span) {
  font-size: 14px;
  margin-left: 10px;
}

:deep(.profile-menu-item .anticon) {
  font-size: 16px;
  min-width: 16px;
  margin-right: 10px;
}

:deep(.profile-menu-item:hover) {
  background-color: #e4f0f8 !important;
  color: #042f56;
}

:deep(.profile-menu-item.ant-menu-item-selected) {
  background-color: #2d6596;
  color: #e4f0f8;
  font-weight: 600;
}

:deep(.profile-menu-item.ant-menu-item-selected:hover) {
  background-color: #042f56 !important;
  color: #e4f0f8 !important;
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

:deep(.ant-menu-item) {
  color: #042f56;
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
    left: 0;
    z-index: 1000;
    box-shadow: 1px 0 6px rgba(0,0,0,0.12);
    border-top-right-radius: 50%;
    border-bottom-right-radius: 50%;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    padding: 0;
    background-color: #ffffff;
    animation: slideIn 0.4s ease;
    line-height: 0;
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
    margin-left: 240px; /* Increased margin to accommodate floating sidebar */
    transition: margin-left 0.3s ease;
}

@media (max-width: 768px) {
    .hamburger-menu {
        display: inline-block;
    }
    
    .menu-button {
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
        border-top-right-radius: 50% !important;
        border-bottom-right-radius: 50% !important;
        box-shadow: 2px 0 8px rgba(0,0,0,0.15) !important;
        margin-left: -4px !important;
        width: 24px !important;
        height: 24px !important;
        font-size: 12px !important;
        transition: all 0.3s ease !important;
        padding: 0 !important;
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
        background-color: #2d6596 !important;
        border-color: #2d6596 !important;
    }
    
    .menu-button:hover {
        transform: translateX(1px) !important;
        box-shadow: 2px 0 6px rgba(0,0,0,0.15) !important;
        color: #ffffff !important;
        background-color: #042f56 !important;
        border-color: #042f56 !important;
    }
    
    .menu-icon {
        margin: 0 !important;
        padding: 0 !important;
        font-size: 14px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        margin-left: -1px !important;
    }
    
    /* No need applying margin when sidebar is hidden */
    .main-content-wrapper {
        margin-left: 0;
    }
    
    /* When sidebar is visible on mobile, adjust floating style */
    .sidebar {
        position: fixed !important;
        height: calc(100vh - 16px);
        z-index: 999;
        left: 8px;
        top: 8px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        border-radius: 8px;
        width: 200px !important;
    }
    
    .avatar-container {
        padding: 12px 0;
    }
    
    .username {
        font-size: 14px;
    }
}

/* Fade in/out animation for overlay and profile transition */
.fade-enter-active,
.fade-leave-active {
    transition: all 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(10px);
}

.profile-fade-enter-active,
.profile-fade-leave-active {
    transition: opacity 0.4s ease;
}

.profile-fade-enter-from,
.profile-fade-leave-to {
    opacity: 0;
}

@keyframes slideIn {
    from { 
        transform: translateX(-100%);
        opacity: 0;
    }
    to { 
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOut {
    from { 
        transform: translateX(0);
        opacity: 1;
    }
    to { 
        transform: translateX(-100%);
        opacity: 0;
    }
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

.menu-slide-enter-active {
    animation: slideIn 0.4s ease;
}

.menu-slide-leave-active {
    animation: slideOut 0.3s ease forwards;
}

/* Sidebar floating style */
.sidebar {
    position: fixed;
    height: calc(100vh - 20px);
    overflow-y: auto;
    left: 10px;
    top: 10px;
    z-index: 999;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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