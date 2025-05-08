<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { 
    UserOutlined, 
    HomeOutlined, 
    BarChartOutlined,
    LineChartOutlined,
    PieChartOutlined, 
    AreaChartOutlined,
    WarningOutlined,
    LogoutOutlined
} from '@ant-design/icons-vue';
import MainTab from './tabs/MainTab.vue';
import ProfileTab from './tabs/ProfileTab.vue';
import graph1 from '@/components/graph1.vue';
import graph2 from '@/components/graph2.vue';
import graph3 from '@/components/graph3.vue';
import graph4 from '@/components/graph4.vue';
import { getUserProfile } from '@/api/mockUser';

const selectedKeys = ref(['1']);
const showLogoutModal = ref(false);
const router = useRouter();
const userProfile = ref(null);
const isCollapsed = ref(false); // Sidebar collapsed state

function showProfile() {
    selectedKeys.value = ['6'];
}

function handleLogoutTab() {
    showLogoutModal.value = true; // Show the confirmation modal
}

function confirmLogout() {
    showLogoutModal.value = false;
    router.push('/'); // Redirect to the login or home page
}

// Get user profile data
onMounted(async () => {
  userProfile.value = await getUserProfile();
});

// Function to handle accessibility button click
function toggleAccessibility() {
    console.log('Accessibility button clicked');
}

// Function to handle window resize event
function handleResize() {
    isCollapsed.value = window.innerWidth <= 768;
}

onMounted(() => {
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
                    <div class="username">user haha</div>
                </div>
            </div>
            <a-menu v-model:selectedKeys="selectedKeys" theme="light" mode="inline">
                <a-menu-item key="1">
                    <HomeOutlined />
                    <span>Main</span>
                </a-menu-item>
                <a-menu-item key="2">
                    <BarChartOutlined />
                    <span>Chart 1</span>
                </a-menu-item>
                <a-menu-item key="3">
                    <LineChartOutlined />
                    <span>Chart 2</span>
                </a-menu-item>
                <a-menu-item key="4">
                    <PieChartOutlined />
                    <span>Chart 3</span>
                </a-menu-item>
                <a-menu-item key="5">
                    <AreaChartOutlined />
                    <span>Chart 4</span>
                </a-menu-item>
                <a-menu-item key="6" @click="showProfile">
                    <UserOutlined />
                    <span>Profile</span>
                </a-menu-item>
                <a-menu-item key="7" @click="handleLogoutTab">
                    <LogoutOutlined />
                    <span>Log Out</span>
                </a-menu-item>
            </a-menu>
        </a-layout-sider>

        <!-- Main Content -->
        <a-layout>
            <a-layout-header style="background: #fff; padding: 0;">
                <a-button 
                    type="text" 
                    icon="menu" 
                    class="hamburger-menu" 
                    @click="isCollapsed = !isCollapsed" 
                    style="margin-left: 16px; display: none;"
                />
            </a-layout-header>
            <a-layout>
                <a-layout-content style="margin: 24px 16px 0">
                    <template v-if="selectedKeys[0] === '1'">
                        <MainTab />
                    </template>
                    <template v-else-if="selectedKeys[0] === '6'">
                        <ProfileTab />
                    </template>
                </a-layout-content>
            </a-layout>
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

:deep(.ant-menu-item-selected) {
  background-color: #042f56;
  color: #e4f0f8;
}

.profile-card {
  position: relative;
  overflow: hidden;
}

.profile-card::after {
  content: '';
  position: absolute;
  bottom: 16px; /* 调整距离底部的距离 */
  right: 16px; /* 调整距离右侧的距离 */
  width: 40px; /* 图标宽度 */
  height: 40px; /* 图标高度 */
  background-size: contain; /* 确保图标按比例缩放 */
  background-repeat: no-repeat;
  opacity: 0.5; /* 设置图标透明度 */
  pointer-events: none; /* 确保图标不会影响交互 */
}

.profile-card.full-name::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.role::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.age-group::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.location::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.tech-proficiency::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.pref-communication::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.info-sources::after {
  background-image: url('@/assets/full_name.svg');
}

.profile-card.tools-used::after {
  background-image: url('@/assets/full_name.svg');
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