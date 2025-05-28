<template>    
    <div v-if="isLoaded" class="profile-tab">
        <h2 class="profile-title">Profile</h2>
        <a-row :gutter="{ xs: 8, sm: 16, md: 24, lg: 32 }">
            <a-col :xs="24" :sm="24" :md="8" :lg="6" :xl="6">                <a-card :bordered="false" class="profile-card user-info" style="margin-bottom: 24px;">
                    <div class="user-avatar-container">
                        <a-avatar :size="100" class="user-avatar" :style="{ minWidth: '100px', minHeight: '100px' }">
                            <template #icon><UserOutlined /></template>
                        </a-avatar>
                    </div>                    <div class="user-info-details">
                        <div v-if="!isEditing">
                            <h3 class="username">{{ userProfile?.email?.split('@')[0] || 'Username' }}</h3>
                            <p class="fullname">{{ userProfile?.fullName || 'User' }}</p>
                            <div class="button-container">
                                <div class="card-edit-icon centered-edit-button" @click="toggleEdit">
                                    <edit-outlined />
                                </div>
                            </div>
                        </div>
                        <div v-else class="edit-form">
                            <a-input 
                                v-model:value="editableProfile.fullName" 
                                placeholder="Full Name" 
                                class="edit-input" 
                            />
                            <div class="button-container">
                                <div class="card-save-icon centered-edit-button" @click="toggleEdit">
                                    <check-outlined />
                                </div>
                            </div>
                        </div>
                    </div>
                </a-card>
            </a-col>
            <!-- 右侧内容区 -->            <a-col :xs="24" :sm="24" :md="16" :lg="18" :xl="18">
                <a-card :bordered="false" class="profile-card risks-form" style="margin-bottom: 24px;">                
                    <h3>Risk Form</h3>
                    <div class="questions-list">
                        <div 
                            v-for="(question, qIndex) in questionList" 
                            :key="qIndex" 
                            class="question-list-item"
                            :style="{ animationDelay: `${qIndex * 0.1}s` }"
                        >
                            <div class="question-number">{{ qIndex + 1 }}.</div>
                            <div class="question-text">{{ question.text }}</div>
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
    UserOutlined,
    EditOutlined
} from '@ant-design/icons-vue';
import { getUserProfile, updateUserProfile } from '@/api/mockUser';
import riskQuestionsData from '@/data/formquestions.json';

const userProfile = ref(null); // User profile data
const isLoaded = ref(false); // Data loading state
const editableProfile = ref({}); // Editable profile data
const isEditing = ref(false); // Edit mode state
const riskQuestions = ref(riskQuestionsData); // Risk assessment questions data
const questionList = ref([]); // Question list

// Initialize scrolling questions
const initScrollingQuestions = () => {
  // Clear the list
  questionList.value = [];
  
  // Use setTimeout to create a small delay to trigger animation reset
  setTimeout(() => {
    // Repopulate the question list
    questionList.value = [...riskQuestions.value];
  }, 50);
};

// Retrieve user profile data
const fetchUserProfile = async () => {
  try {
    const currentEmail = localStorage.getItem('currentUserEmail');
    
    // Retrieve user profile from legacy sign up
    let profile = await getUserProfile(currentEmail);
    
    // New Google OAuth sign up
    if (!profile || (profile.fullName === "Guest User" && localStorage.getItem('user'))) {
      try {
        // Retrieve Google user data
        const googleUser = JSON.parse(localStorage.getItem('user'));
        if (googleUser) {
          // Create or update user profile in localStorage
          const profiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || {};
          
          if (currentEmail) {
            // Create a new user profile
            profiles[currentEmail] = {
              fullName: googleUser.displayName || 'Google User',
              birthday: googleUser._json?.birthday || '1970-01-01',
              email: currentEmail,
              // TODO: Add logic to fetch and set the photo URL
              photoUrl: googleUser.photos?.[0]?.value || ''
            };
            
            localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
            console.log('Created user profile for OAuth user:', currentEmail);
            
            // Retrieve the profile again
            profile = profiles[currentEmail];
          }
        }
      } catch (err) {
        console.error('Failed to retrieve data from Google', err);
      }
    }
    
    userProfile.value = profile;
    isLoaded.value = true;
  } catch (error) {
    console.error('Get user profile failed', error);
    userProfile.value = {
      fullName: "Guest User",
      birthday: "1970-01-01",
      email: "guest@example.com"
    };
    isLoaded.value = true;
  }
};

// Fetch user profile data on component mount
fetchUserProfile();

// Initialize scrolling questions
onMounted(() => {
  // Add a short delay to ensure DOM rendering is complete before showing animations
  setTimeout(() => {
    initScrollingQuestions();
  }, 100);
});

function toggleEdit() {
    if (isEditing.value) {        
        // Save logic - use updated API
        const currentEmail = userProfile.value.email;
        updateUserProfile(currentEmail, editableProfile.value)
            .then(updatedProfile => {
                userProfile.value = updatedProfile;
                
                // Exit edit mode
                isEditing.value = false;
                
                // Show success message or notification
                // You can add a toast notification here if needed
                
            })
            .catch(error => {
                console.error('Failed to update profile', error);
                // Error notification can be added here
            });
    } else {
        // Ensure deep copy of user profile and ensure all fields have values instead of undefined
        editableProfile.value = {
            fullName: userProfile.value?.fullName || '',
            birthday: userProfile.value?.birthday || '',
            email: userProfile.value?.email || ''
        };
        
        isEditing.value = true;
    }
}
</script>

<style scoped>
.profile-tab {
  padding: 24px;
  background-color: #e4f0f8;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.profile-title {
  margin-bottom: 24px;
  font-weight: 600;
  color: #042f56;
}

.profile-card {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background-color: #fff;
}

/* 个人信息卡片样式 */
.profile-card.user-info {
  padding: 20px;
  text-align: center;
}

.user-avatar-container {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
  width: 100%;
  overflow: visible;
}

.user-avatar {
  background-color: #1890ff;
  box-shadow: 0 2px 10px rgba(24, 144, 255, 0.3);
  aspect-ratio: 1 / 1;
  border-radius: 50% !important;
  object-fit: cover;
}

.user-info-details {
  margin-top: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: 20px;
}

.user-info-details .username {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #1890ff;
  text-align: center;
}

.user-info-details .fullname {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
  text-align: center;
}

.edit-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.edit-input {
  width: 80%;
  max-width: 250px;
  margin-bottom: 10px;
}

/* 风险表单样式 - 移除了底色 */
.profile-card.risks-form {
  padding: 24px;
  background-color: #fff;
}

/* Mobile style optimization */
@media (max-width: 768px) {
  .profile-card {
    margin-bottom: 16px !important;
  }
    .profile-card h3 {
    margin-bottom: 12px;
  }
  
  .questions-list {
    max-height: 250px;
  }
  
  .question-list-item {
    padding: 8px 12px;
    margin-bottom: 6px;
  }
  
  .user-avatar {
    width: 80px !important;
    height: 80px !important;
    min-width: 80px !important;
    min-height: 80px !important;
    line-height: 80px !important;
    font-size: 28px !important;
  }
}

.profile-card h3 {
  color: #333;
  margin-bottom: 16px;
}

.profile-card p {
  color: #666;
  font-size: 16px;
}

.card-edit-icon, .card-save-icon {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 18px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: #f0f2f5;
  color: #1890ff;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
}

.button-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.centered-edit-button {
  position: static;
}

.card-edit-icon:hover {
  background-color: #e6f7ff;
  transform: rotate(15deg) scale(1.1);
}

.card-save-icon {
  background-color: #1890ff;
  color: white;
}

.card-save-icon:hover {
  background-color: #40a9ff;
  transform: scale(1.1);
}

.profile-card.risks-form h3,
.profile-card.risks-form p {
  width: calc(100% - 50px);
  margin-right: 50px;
}

.profile-card.user-info h3,
.profile-card.user-info p {
  width: 100%;
  margin-right: 0;
}

/* 编辑状态样式已移至相应组件，此处已删除旧样式 */

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  width: 100%;
}

/* Question list styles */
.questions-list {
  width: 100%;
  max-height: 300px;
  overflow-y: scroll;
  overflow-x: hidden;
  padding: 5px 0;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

/* Hide scrollbar but keep scrolling functionality */
.questions-list::-webkit-scrollbar {
  width: 0px;
  background: transparent; /* Chrome/Safari/Webkit */
  display: none;
}

.question-list-item {
  display: flex;
  padding: 10px 15px;
  margin-bottom: 8px;
  background-color: rgba(0, 0, 0, 0.03);
  border-radius: 8px;
  border-left: 3px solid rgba(245, 34, 45, 0.7);
  transition: all 0.3s ease;
  overflow: hidden;
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
  will-change: transform, opacity;
  backface-visibility: hidden;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.question-list-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
  transform: translateX(5px);
}

.question-number {
  font-weight: bold;
  color: rgba(245, 34, 45, 0.9);
  margin-right: 10px;
  min-width: 25px;
}

.question-text {
  color: #333;
  font-weight: 500;
  flex: 1;
  word-break: break-word;
}
</style>