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
import { getIncidentMedia } from '@/api/mockIncidentMedia';

const selectedKeys = ref(['1']);
const showLogoutModal = ref(false);
const router = useRouter();
const userProfile = ref(null);
const isCollapsed = ref(false);
const mediaItems = ref([]);
const loadingMedia = ref(false);
const mediaError = ref(null);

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

function toggleAccessibility() {
    console.log('Accessibility button clicked');
    // TODO
}

function handleResize() {
    isCollapsed.value = window.innerWidth <= 768;
}

async function fetchIncidentMedia() {
  loadingMedia.value = true;
  mediaError.value = null;
  try {
    const incidents = await getIncidentMedia();
    mediaItems.value = incidents
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5)
      .map(item => ({ ...item, expanded: false }));
  } catch (error) {
    console.error('Failed to fetch incident media:', error);
    mediaError.value = 'Failed to load incident media';
  } finally {
    loadingMedia.value = false;
  }
}

function toggleMedia(index) {
  mediaItems.value[index].expanded = !mediaItems.value[index].expanded;
}

const graphs = [
    { title: 'Stability - Straight Walking', icon: BarChartOutlined, component: graph1 },
    { title: 'Stability - Uneven Ground', icon: LineChartOutlined, component: graph2 },
    { title: 'Stability - Wet Environment', icon: LineChartOutlined, component: graph3 },
    { title: 'Stability - Stair Climbing', icon: LineChartOutlined, component: graph4 },
];

onMounted(async () => {
  userProfile.value = await getUserProfile();
  await fetchIncidentMedia();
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
                    <!-- Profile Section -->
                    <h1 style="margin-bottom: 24px; font-size: 28px">Profile</h1>
                    <a-row gutter="16">
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card full-name" style="margin-bottom: 24px;">
                                <h3>Full Name</h3>
                                <p>{{ userProfile?.fullName || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card role" style="margin-bottom: 24px;">
                                <h3>Role/Occupation</h3>
                                <p>{{ userProfile?.role || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card age-group" style="margin-bottom: 24px;">
                                <h3>Age Group</h3>
                                <p>{{ userProfile?.ageGroup || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card location" style="margin-bottom: 24px;">
                                <h3>Location</h3>
                                <p>{{ userProfile?.location || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card tech-proficiency" style="margin-bottom: 24px;">
                                <h3>Tech Proficiency</h3>
                                <p>{{ userProfile?.techProficiency || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card pref-communication" style="margin-bottom: 24px;">
                                <h3>Preferred Communication Channels</h3>
                                <p>{{ userProfile?.preferredCommunication || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card info-sources" style="margin-bottom: 24px;">
                                <h3>Information Sources</h3>
                                <p>{{ userProfile?.informationSources || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                        <a-col :span="8">
                            <a-card :bordered="false" class="profile-card tools-used" style="margin-bottom: 24px;">
                                <h3>Common Tools & Technologies Used</h3>
                                <p>{{ userProfile?.toolsUsed || 'N/A' }}</p>
                            </a-card>
                        </a-col>
                    </a-row>
                    <a-button type="primary" style="position: fixed; bottom: 16px; right: 16px;" @click="handleLogout">Log out</a-button>
                </template>
                <template v-else>
                    <!-- Main Dashboard -->
                    <h1 style="margin-bottom: 24px; font-size: 28px">Risk Score: 1-100</h1>

                    <!-- Incident Media Section -->
                    <h2 style="margin: 32px 0 16px;">Incident Media (Near Miss / Falls)</h2>
                    <div class="incident-media-container">
                        <a-alert
                            v-if="mediaError"
                            :message="mediaError"
                            type="error"
                            show-icon
                            style="margin-bottom: 16px;"
                        />
                        <a-list
                            bordered
                            :data-source="mediaItems"
                            item-layout="vertical"
                            :loading="loadingMedia"
                        >
                            <template #renderItem="{ item, index }">
                                <a-list-item>
                                    <a-list-item-meta>
                                        <template #title>
                                            <a @click="toggleMedia(index)" style="cursor: pointer;">
                                                {{ item.title }}
                                            </a>
                                        </template>
                                        <template #description>
                                            {{ item.timestamp }}
                                        </template>
                                    </a-list-item-meta>
                                    <img
                                        v-if="!item.expanded && item.type === 'image'"
                                        :src="item.url"
                                        :alt="'Thumbnail of ' + item.title"
                                        style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
                                    />
                                    <video
                                        v-if="!item.expanded && item.type === 'video'"
                                        :src="item.url"
                                        muted
                                        style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
                                    />
                                    <div v-if="item.expanded" style="margin-top: 12px;">
                                        <img
                                            v-if="item.type === 'image'"
                                            :src="item.url"
                                            :alt="item.title"
                                            style="max-width: 100%; height: auto; border-radius: 8px;"
                                        />
                                        <video
                                            v-else-if="item.type === 'video'"
                                            :src="item.url"
                                            controls
                                            aria-label="Incident video"
                                            style="width: 100%; border-radius: 8px;"
                                        />
                                    </div>
                                </a-list-item>
                            </template>
                        </a-list>
                    </div>

                    <!-- Warnings Card -->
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

                    <!-- Graphs -->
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

.incident-media-container {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 24px;
  padding-right: 8px;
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
  bottom: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  background-size: contain;
  background-repeat: no-repeat;
  opacity: 0.5;
  pointer-events: none;
}

.profile-card.full-name::after,
.profile-card.role::after,
.profile-card.age-group::after,
.profile-card.location::after,
.profile-card.tech-proficiency::after,
.profile-card.pref-communication::after,
.profile-card.info-sources::after,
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