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
    WarningOutlined
} from '@ant-design/icons-vue';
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

function handleLogout() {
    showLogoutModal.value = true;
}

function confirmLogout() {
    showLogoutModal.value = false;
    router.push('/');
}

// Get user profile data
onMounted(async () => {
  userProfile.value = await getUserProfile();
});

// Function to handle accessibility button click
function toggleAccessibility() {
    console.log('Accessibility button clicked');
    // TODO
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

const graphs = [
    {
        title: 'Stability - Straight Walking',
        icon: 'BarChartOutlined',
        component: graph1,
    },
    {
        title: 'Stability - Uneven Ground',
        icon: 'LineChartOutlined',
        component: graph2,
    },
    {
        title: 'Stability - Wet Environment',
        icon: 'LineChartOutlined',
        component: graph3,
    },
    {
        title: 'Stability - Stair Climbing',
        icon: 'LineChartOutlined',
        component: graph4,
    },
];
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
            <a-layout-content style="margin: 24px 16px 0">
                <template v-if="selectedKeys[0] === '6'">
                    <h1 style="margin-bottom: 24px; font-size: 28px">Profile</h1>
                    <a-row gutter="16">
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card full-name" style="margin-bottom: 24px;">
                                <h3>Full Name</h3>
                                <p>{{ userProfile.fullName }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card role" style="margin-bottom: 24px;">
                                <h3>Role/Occupation</h3>
                                <p>{{ userProfile.role }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card age-group" style="margin-bottom: 24px;">
                                <h3>Age Group</h3>
                                <p>{{ userProfile.ageGroup }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card location" style="margin-bottom: 24px;">
                                <h3>Location</h3>
                                <p>{{ userProfile.location }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card tech-proficiency" style="margin-bottom: 24px;">
                                <h3>Tech Proficiency</h3>
                                <p>{{ userProfile.techProficiency }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card pref-communication" style="margin-bottom: 24px;">                                
                                <h3>Preferred Communication Channels</h3>
                                <p>{{ userProfile.preferredCommunication }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card info-sources" style="margin-bottom: 24px;">                                
                                <h3>Information Sources</h3>
                                <p>{{ userProfile.informationSources }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card tools-used" style="margin-bottom: 24px;">                                
                                <h3>Common Tools & Technologies Used</h3>
                                <p>{{ userProfile.toolsUsed }}</p>
                            </a-card>
                        </a-col>
                    </a-row>
                    <a-button type="primary" style="position: fixed; bottom: 16px; right: 16px;" @click="handleLogout">Log out</a-button>
                </template>
                <template v-else>
                    <h1 style="margin-bottom: 24px; font-size: 28px">Risk Score: 1-100</h1>

                    <a-card :bordered="false" style="margin-bottom: 24px;">
                        <template #title>
                            <div class="card-title">
                                <warning-outlined />
                                <span>Warnings</span>
                            </div>
                        </template>
                        <p>Item in walkway: (photo/image)</p>
                        <p>Stability on uneven ground deteriorating: 10</p>
                        <p>Near miss: 7:21 AM, 22/3/2025 (Wet floor, bathroom)</p>
                        <p>Near miss: 8:27 PM, 1/4/2025 (Clutter, hallway)</p>
                    </a-card>
                    <a-row :gutter="[16, 16]">
                        <a-col :span="24" :md="12" v-for="(graph, index) in graphs" :key="index">
                            <a-card :bordered="false" class="dashboard-card">
                                <template #title>
                                    <div class="card-title">
                                        <component :is="graph.icon" />
                                        <span>{{ graph.title }}</span>
                                    </div>
                                </template>
                                <component :is="graph.component" />
                            </a-card>
                        </a-col>
                    </a-row>
                </template>
            </a-layout-content>
        </a-layout>
    </a-layout>

    <a-button 
        type="primary" 
        shape="circle" 
        style="position: fixed; bottom: 80px; right: 16px; z-index: 1000;" 
        @click="toggleAccessibility">
        ♿
    </a-button>

    <a-modal v-model:open="showLogoutModal" title="Confirm Logout" @ok="confirmLogout" @cancel="() => showLogoutModal.value = false">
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
  background-color: #e6e6e6;
}

:deep(.ant-menu-item-selected) {
  background-color: #b3b3b3;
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