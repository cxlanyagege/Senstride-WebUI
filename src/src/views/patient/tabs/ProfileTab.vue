<template>
    <div v-if="isLoaded">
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
        </div>                    
        <a-row gutter="16">
        <a-col :span="8">                            
            <a-card :bordered="false" class="profile-card full-name" style="margin-bottom: 24px;">
                <div class="card-icon">
                    <IdcardOutlined />
                </div>
                <h3>Name</h3>
                <template v-if="isEditing">
                    <a-input v-model:value="editableProfile.fullName" placeholder="Enter full name" />
                </template>
                <template v-else>
                    <p>{{ userProfile.fullName }}</p>
                </template>
            </a-card>
        </a-col>                        
        <a-col :span="8">                            
            <a-card :bordered="false" class="profile-card age-group" style="margin-bottom: 24px;">
                <div class="card-icon">
                    <CalendarOutlined />
                </div>
                <h3>Birthday</h3>                                
                <template v-if="isEditing">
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
        <a-col :span="8">                            
            <a-card :bordered="false" class="profile-card email" style="margin-bottom: 24px;">
                <div class="card-icon">
                    <MailOutlined />
                </div>                                
                <h3>Email</h3>
                <template v-if="isEditing">
                    <a-input v-model:value="editableProfile.email" placeholder="Enter email" />
                </template>
                <template v-else>
                    <p>{{ userProfile.email }}</p>
                </template>
            </a-card>
        </a-col>
        <a-col :span="24">                            
            <a-card :bordered="false" class="profile-card risk-assessment" style="margin-bottom: 24px;">
                <div class="card-icon">
                    <AlertOutlined />
                </div>                <h3>Risks Form</h3>                <div class="questions-container">
                    <div class="scrolling-questions">
                        <div v-for="(question, qIndex) in questionList" :key="qIndex" class="scroll-question-item">
                            {{ question.text }}
                        </div>
                    </div>
                </div>
            </a-card>
        </a-col>
    </a-row>
    </div>
    <div v-else class="loading-container">
        <a-spin size="large" tip="Loading..." />
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { 
    CheckOutlined,
    IdcardOutlined,
    CalendarOutlined,
    MailOutlined,
    AlertOutlined
} from '@ant-design/icons-vue';
import { DatePicker } from 'ant-design-vue';
import dayjs from 'dayjs';
import { getUserProfile, updateUserProfile } from '@/api/mockUser';
import riskQuestionsData from '@/data/formquestions.json';

const userProfile = ref(null); // User profile data
const isLoaded = ref(false); // Data loading state
const editableProfile = ref({}); // Editable profile data
const birthdayDate = ref(null); // DatePicker value
const isEditing = ref(false); // Edit mode state
const showCheckmark = ref(false); // Checkmark visibility state
const isButtonFading = ref(false); // Button fading state
const riskQuestions = ref(riskQuestionsData); // 风险评估问题数据
const questionList = ref([]); // 问题列表

// 初始化滚动问题
const initScrollingQuestions = () => {
  // 直接使用问题数据
  questionList.value = [...riskQuestions.value];
};

// Retrieve user profile data
const fetchUserProfile = async () => {
  try {
    const currentEmail = localStorage.getItem('currentUserEmail');
    userProfile.value = await getUserProfile(currentEmail);
    isLoaded.value = true;
  } catch (error) {
    console.error('Get user profile failed', error);
    userProfile.value = {
      fullName: "Guest User",
      birthday: "1960-01-01",
      email: "guest@example.com"
    };
    isLoaded.value = true;
  }
};

// Fetch user profile data on component mount
fetchUserProfile();

// 初始化滚动问题
onMounted(() => {
  initScrollingQuestions();
});

// Format birthday for display
const formattedBirthday = computed(() => {
  if (!userProfile.value || !userProfile.value.birthday) return '';
  
  try {
    // Use toLocaleDateString for better formatting
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(userProfile.value.birthday);
    return date.toLocaleDateString('en-US', options);
  } catch (error) {
    console.error('Formatting date failed', error);
    return userProfile.value.birthday; // Return original string if formatting fails
  }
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
</script>

<style scoped>
.profile-card {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-card.full-name {
  background-color: rgba(24, 144, 255, 0.1);
  border-left: 3px solid rgba(24, 144, 255, 0.7);
}

.profile-card.full-name:hover {
  background-color: rgba(24, 144, 255, 0.15);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.2);
}

.profile-card.age-group {
  background-color: rgba(82, 196, 26, 0.1);
  border-left: 3px solid rgba(82, 196, 26, 0.7);
}

.profile-card.age-group:hover {
  background-color: rgba(82, 196, 26, 0.15);
  box-shadow: 0 4px 12px rgba(82, 196, 26, 0.2);
}

.profile-card.email {
  background-color: rgba(250, 173, 20, 0.1);
  border-left: 3px solid rgba(250, 173, 20, 0.7);
}

.profile-card.email:hover {
  background-color: rgba(250, 173, 20, 0.15);
  box-shadow: 0 4px 12px rgba(250, 173, 20, 0.2);
}

.profile-card.risk-assessment {
  background-color: rgba(245, 34, 45, 0.1);
  border-left: 3px solid rgba(245, 34, 45, 0.7);
}

.profile-card.risk-assessment:hover {
  background-color: rgba(245, 34, 45, 0.15);
  box-shadow: 0 4px 12px rgba(245, 34, 45, 0.2);
}

.profile-card h3 {
  color: #333;
  margin-bottom: 16px;
}

.profile-card p {
  color: #666;
  font-size: 16px;
}

.card-icon {
  position: absolute;
  top: 50%;
  right: 24px;
  font-size: 32px;
  opacity: 0.5;
  transform: translateY(-50%);
  transition: all 0.3s ease;
  color: inherit;
}

.profile-card.full-name .card-icon {
  color: rgba(24, 144, 255, 0.8);
}

.profile-card.age-group .card-icon {
  color: rgba(82, 196, 26, 0.8);
}

.profile-card.email .card-icon {
  color: rgba(250, 173, 20, 0.8);
}

.profile-card.risk-assessment .card-icon {
  color: rgba(245, 34, 45, 0.8);
  top: 32px;
}

.profile-card:hover .card-icon {
  opacity: 0.8;
  transform: translateY(-50%) scale(1.1);
}

.profile-card h3,
.profile-card p,
.profile-card .ant-input,
.profile-card .ant-picker {
  width: calc(100% - 50px);
  margin-right: 50px;
}

.edit-button {
  border: 1px solid #1890ff;
  color: #1890ff;
  background-color: white;
  transition: all 0.3s;
  opacity: 1;
}

.edit-button:hover {
  background-color: #1890ff;
  color: white;
}

.edit-button.primary {
  border: none;
  background-color: #1890ff;
  color: white;
}

.edit-button.checkmark {
  border: none;
  background-color: transparent;
  box-shadow: none;
  padding: 0;
  margin: 0;
  min-width: auto;
  height: auto;
  top: 0;
  z-index: 10;
  overflow: visible;
}

.edit-button.checkmark:hover {
  background-color: transparent;
  color: inherit;
}

.edit-button.fading {
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.success-circle {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #52c41a;
  color: white;
  box-shadow: 0 2px 8px rgba(82, 196, 26, 0.5);
  transform: scale(1);
  transition: transform 0.2s ease;
}

.profile-card .ant-picker,
.profile-card :deep(.ant-picker) {
  width: calc(100% - 50px) !important;
  margin-right: 50px !important;
  box-sizing: border-box;
}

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

:deep(.ant-picker-dropdown) {
  z-index: 1100;
}

.profile-card.age-group .card-icon {
  z-index: 1;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  width: 100%;
}

/* 风险评估滚动问题样式 */
.questions-container {
  position: relative;
  width: 100%;
  height: 60px;
  overflow: hidden;
  background-color: rgba(245, 34, 45, 0.05);
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.scrolling-questions {
  display: flex;
  position: absolute;
  white-space: nowrap;
  animation: scroll-questions 30s linear infinite;
  height: 100%;
  align-items: center;
}

.scroll-question-item {
  display: inline-block;
  margin-right: 60px;
  font-weight: 500;
  color: rgba(245, 34, 45, 0.9);
  padding: 5px 10px;
  background-color: rgba(245, 34, 45, 0.08);
  border-radius: 10px;
}

@keyframes scroll-questions {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}
</style>