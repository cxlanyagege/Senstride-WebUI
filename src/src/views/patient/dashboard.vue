<script setup>
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { 
    UserOutlined, 
    HomeOutlined, 
    BarChartOutlined,
    LineChartOutlined,
    PieChartOutlined, 
    AreaChartOutlined,
    WarningOutlined,
    CheckOutlined,
    IdcardOutlined,
    CalendarOutlined,
    MailOutlined
} from '@ant-design/icons-vue';
import { DatePicker } from 'ant-design-vue';
import dayjs from 'dayjs';
import graph1 from '@/components/graph1.vue';
import graph2 from '@/components/graph2.vue';
import graph3 from '@/components/graph3.vue';
import graph4 from '@/components/graph4.vue';
import { getUserProfile, updateUserProfile } from '@/api/mockUser';

const selectedKeys = ref(['1']);
const showLogoutModal = ref(false);
const router = useRouter();
const userProfile = ref(null);
const editableProfile = ref({});
const birthdayDate = ref(null); // 日期选择器使用的日期对象
const isEditing = ref(false);
const isCollapsed = ref(false); // Sidebar collapsed state
const showCheckmark = ref(false); // 控制显示勾头的状态
const isButtonFading = ref(false); // 控制按钮淡入淡出效果

// 获取用户名显示
const username = computed(() => {
  return userProfile.value ? userProfile.value.fullName : 'user';
});

function handleLogout() {
    showLogoutModal.value = true;
}

function confirmLogout() {
    showLogoutModal.value = false;
    // 清除localStorage中的用户相关信息
    localStorage.removeItem('token');
    localStorage.removeItem('currentUserEmail');
    router.push('/');
}

// 获取用户个人资料的函数，增加错误处理
const fetchUserProfile = async () => {
  try {
    // 从localStorage获取当前登录用户的email
    const currentEmail = localStorage.getItem('currentUserEmail');
    userProfile.value = await getUserProfile(currentEmail);
  } catch (error) {
    console.error('获取用户资料失败', error);
    // 可以添加默认用户资料作为备选
    userProfile.value = {
      fullName: "Guest User",
      birthday: "1960-01-01",
      email: "guest@example.com"
    };
  }
};

// Get user profile data
onMounted(() => {
  fetchUserProfile();
});

// 格式化生日日期
const formattedBirthday = computed(() => {
  if (!userProfile.value || !userProfile.value.birthday) return '';
  
  try {
    // 将日期格式从YYYY-MM-DD转换为更友好的格式（例如：May 15, 1965）
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(userProfile.value.birthday);
    return date.toLocaleDateString('en-US', options);
  } catch (error) {
    console.error('格式化日期失败', error);
    return userProfile.value.birthday; // 返回原始日期字符串
  }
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

function toggleEdit() {
    if (isEditing.value) {        // 从日期选择器获取日期并格式化为YYYY-MM-DD字符串
        if (birthdayDate.value) {
            // 使用dayjs格式化日期为YYYY-MM-DD格式
            editableProfile.value.birthday = birthdayDate.value.format('YYYY-MM-DD');
        }
        
        // 保存逻辑 - 使用更新后的API
        const currentEmail = userProfile.value.email;
        updateUserProfile(currentEmail, editableProfile.value)
            .then(updatedProfile => {
                userProfile.value = updatedProfile;
                
                // 先切换到显示勾头状态，再退出编辑模式
                showCheckmark.value = true;
                // 立即退出编辑模式
                isEditing.value = false;
                
                // 3秒后恢复为Edit按钮
                setTimeout(() => {
                    isButtonFading.value = true;
                    
                    setTimeout(() => {
                        showCheckmark.value = false;
                        isButtonFading.value = false;
                    }, 300); // 淡出后切换
                }, 3000); // 显示勾头3秒
            })
            .catch(error => {
                console.error('更新个人资料失败', error);
                // 可以在这里添加错误提示
            });
    } else {
        // 确保深拷贝用户资料，并确保所有字段都有值而不是undefined
        editableProfile.value = {
            fullName: userProfile.value?.fullName || '',
            birthday: userProfile.value?.birthday || '',
            email: userProfile.value?.email || ''
        };
          // 将生日字符串转换为日期对象供日期选择器使用
        if (userProfile.value?.birthday) {
            try {
                birthdayDate.value = dayjs(userProfile.value.birthday);
            } catch (error) {
                console.error('日期转换失败', error);
                birthdayDate.value = dayjs(); // 如果转换失败，使用当前日期
            }
        } else {
            birthdayDate.value = dayjs(); // 如果没有生日数据，使用当前日期
        }
        
        isEditing.value = true;
    }
}

function showProfile() {
    selectedKeys.value = ['6'];
}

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
                <div class="avatar-container">                    <a-avatar :size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }" icon="user">
                        <template #icon><UserOutlined /></template>
                    </a-avatar>
                    <div class="username">{{ username }}</div>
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
                    <div style="display: flex; justify-content: space-between; align-items: center; position: relative; overflow: hidden;">
                        <h1 style="margin-bottom: 24px; font-size: 28px">Profile</h1>
                        <a-button 
                            :class="['edit-button', 
                                    isEditing && !showCheckmark ? 'primary' : '', 
                                    showCheckmark ? 'checkmark' : '',
                                    isButtonFading ? 'fading' : '']" 
                            @click="toggleEdit">
                            <template v-if="showCheckmark">
                                <div class="success-circle">
                                    <check-outlined />
                                </div>
                            </template>
                            <template v-else>
                                {{ isEditing ? 'Done' : 'Edit' }}
                            </template>
                        </a-button>
                    </div>                    <a-row gutter="16">
                        <a-col :span="8">                            <a-card :bordered="false" class="profile-card full-name" style="margin-bottom: 24px;">
                                <div class="card-icon"><IdcardOutlined /></div>
                                <h3>Name</h3>
                                <template v-if="isEditing">
                                    <a-input v-model:value="editableProfile.fullName" placeholder="Enter full name" />
                                </template>
                                <template v-else>
                                    <p>{{ userProfile.fullName }}</p>
                                </template>
                            </a-card>
                        </a-col>                        <a-col :span="8">                            <a-card :bordered="false" class="profile-card age-group" style="margin-bottom: 24px;">
                                <div class="card-icon"><CalendarOutlined /></div>
                                <h3>Birthday</h3>                                <template v-if="isEditing">
                                    <DatePicker 
                                        v-model:value="birthdayDate" 
                                        style="width: calc(100% - 50px); margin-right: 50px;"
                                        format="YYYY-MM-DD"
                                        placeholder="Select birthday" 
                                        :allow-clear="false"
                                    />
                                </template>
                                <template v-else>
                                    <p>{{ formattedBirthday }}</p>
                                </template>
                            </a-card>
                        </a-col>
                        <a-col :span="8">                            <a-card :bordered="false" class="profile-card email" style="margin-bottom: 24px;">
                                <div class="card-icon"><MailOutlined /></div>                                <h3>Email</h3>
                                <template v-if="isEditing">
                                    <a-input v-model:value="editableProfile.email" placeholder="Enter email" />
                                </template>
                                <template v-else>
                                    <p>{{ userProfile.email }}</p>
                                </template>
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
  transition: all 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 添加淡淡的背景色 */
.profile-card.full-name {
  background-color: rgba(24, 144, 255, 0.1); /* 淡蓝色背景 */
  border-left: 3px solid rgba(24, 144, 255, 0.7);
}

.profile-card.full-name:hover {
  background-color: rgba(24, 144, 255, 0.15);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.2);
}

.profile-card.age-group {
  background-color: rgba(82, 196, 26, 0.1); /* 淡绿色背景 - 生日信息 */
  border-left: 3px solid rgba(82, 196, 26, 0.7);
}

.profile-card.age-group:hover {
  background-color: rgba(82, 196, 26, 0.15);
  box-shadow: 0 4px 12px rgba(82, 196, 26, 0.2);
}

.profile-card.email {
  background-color: rgba(250, 173, 20, 0.1); /* 淡黄色背景 */
  border-left: 3px solid rgba(250, 173, 20, 0.7);
}

.profile-card.email:hover {
  background-color: rgba(250, 173, 20, 0.15);
  box-shadow: 0 4px 12px rgba(250, 173, 20, 0.2);
}

.profile-card h3 {
  color: #333;
  margin-bottom: 16px;
}

.profile-card p {
  color: #666;
  font-size: 16px;
}

/* 删除旧的afterd伪元素CSS，因为现在使用card-icon组件 */

.card-icon {
  position: absolute;
  top: 50%;
  right: 24px; /* 增加了距离右侧的距离 */
  font-size: 32px; /* 增加图标大小从24px到32px */
  opacity: 0.5; /* 略微增加不透明度，使图标更明显 */
  transform: translateY(-50%);
  transition: all 0.3s ease; /* 修改为all，使所有属性变化都有过渡效果 */
  color: inherit;
}

.profile-card.full-name .card-icon {
  color: rgba(24, 144, 255, 0.8); /* 淡蓝色图标 */
}

.profile-card.age-group .card-icon {
  color: rgba(82, 196, 26, 0.8); /* 淡绿色图标 */
}

.profile-card.email .card-icon {
  color: rgba(250, 173, 20, 0.8); /* 淡黄色图标 */
}

.profile-card:hover .card-icon {
  opacity: 0.8; /* 悬停时增加图标的不透明度 */
  transform: translateY(-50%) scale(1.1); /* 悬停时图标略微放大 */
}

.profile-card h3,
.profile-card p,
.profile-card .ant-input,
.profile-card .ant-picker {
  width: calc(100% - 50px); /* 为图标预留空间 */
  margin-right: 50px; /* 确保文本内容与图标不重叠 */
}

.hamburger-menu {
    display: none;
}

.edit-button {
  border: 1px solid #1890ff; /* 蓝色边框 */
  color: #1890ff; /* 蓝色文字 */
  background-color: white; /* 白底 */
  transition: all 0.3s; /* 添加过渡效果 */
  opacity: 1;
}

.edit-button:hover {
  background-color: #1890ff; /* 鼠标悬停时蓝底 */
  color: white; /* 鼠标悬停时白字 */
}

.edit-button.primary {
  border: none; /* 移除边框 */
  background-color: #1890ff; /* 蓝底 */
  color: white; /* 白色文字 */
}

.edit-button.checkmark {
  border: none; /* 移除边框 */
  background-color: transparent; /* 透明背景 */
  box-shadow: none; /* 移除阴影 */
  padding: 0; /* 减少内边距 */
  margin: 0; /* 重置外边距 */
  min-width: auto; /* 允许按钮宽度适应内容 */
  height: auto; /* 允许按钮高度适应内容 */
  top: 0; /* 顶部对齐 */
  z-index: 10; /* 确保在其他元素之上 */
  overflow: visible; /* 确保内容不会被裁剪 */
}

.edit-button.checkmark:hover {
  background-color: transparent; /* 悬停时保持透明背景 */
  color: inherit; /* 保持原有颜色 */
}

.edit-button.fading {
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.success-circle {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px; /* 进一步减小尺寸 */
  height: 24px; /* 进一步减小尺寸 */
  border-radius: 50%;
  background-color: #52c41a;
  color: white;
  box-shadow: 0 2px 8px rgba(82, 196, 26, 0.5); /* 添加阴影效果 */
  transform: scale(1);
  transition: transform 0.2s ease; /* 添加轻微的动画效果 */
}

/* 确保日期选择器的容器也有正确的宽度 */
.profile-card .ant-picker,
.profile-card :deep(.ant-picker) {
  width: calc(100% - 50px) !important; /* 使用!important确保不被覆盖 */
  margin-right: 50px !important;
  box-sizing: border-box;
}

/* 日期选择器的自定义样式 */
:deep(.ant-picker) {
  border-radius: 4px;
  border: 1px solid #d9d9d9;
}

:deep(.ant-picker:hover) {
  border-color: #40a9ff;
}

:deep(.ant-picker-focused) {
  border-color: #1890ff;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

/* 确保日期选择器下拉面板在最上层显示 */
:deep(.ant-picker-dropdown) {
  z-index: 1100;
}

/* 确保图标与日期选择器之间的间距一致 */
.profile-card.age-group .card-icon {
  z-index: 1;
}

@media (max-width: 768px) {
    .hamburger-menu {
        display: inline-block;
    }
}
</style>