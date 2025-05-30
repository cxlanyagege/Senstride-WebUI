<template>
    <div v-if="isLoaded" class="profile-tab">
        <h2 class="profile-title">Profile</h2>
        <a-row :gutter="{ xs: 8, sm: 16, md: 24, lg: 32 }">

            <!-- User Info -->
            <a-col :xs="24" :sm="24" :md="8" :lg="6" :xl="6">
                <a-card :bordered="false" class="profile-card user-info animate-card" style="margin-bottom: 24px;">
                    <div class="user-avatar-container">
                        <div class="avatar-upload-wrapper" :class="{ 'editable': isEditing }">
                            <a-avatar :size="100" class="user-avatar" :style="{ minWidth: '100px', minHeight: '100px' }"
                                :src="avatarSrc">
                                <template #icon><UserOutlined /></template>
                            </a-avatar>
                            <div v-if="isEditing" class="avatar-upload-overlay" @click="triggerFileUpload">
                                <upload-outlined />
                                <div class="upload-text">Upload</div>
                            </div>
                            <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" accept="image/*" />
                        </div>
                    </div><div class="user-info-details">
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

            <!-- Patient: Risk Assessment Form / Clinician: User Manual -->
            <a-col :xs="24" :sm="24" :md="16" :lg="18" :xl="18">
                <a-card :bordered="false" class="profile-card risks-form animate-card animate-delay-1" style="margin-bottom: 24px;" v-if="isPatient">
                    <h3>Risk Form</h3>
                    <div class="questions-list">
                        <div
                            v-for="(question, qIndex) in questionList"
                            :key="qIndex"
                            class="question-list-item"
                            :style="{ animationDelay: `${qIndex * 0.1}s` }"
                            @click="toggleQuestion(qIndex)"
                            :class="{ 'expanded': expandedQuestions[qIndex] }"
                        >
                            <div class="question-header">
                                <div class="question-number">{{ qIndex + 1 }}.</div>
                                <div class="question-text">{{ question.text }}</div>
                                <div class="question-icon">
                                    <up-outlined v-if="expandedQuestions[qIndex]" class="collapse-icon" />
                                    <down-outlined v-else class="expand-icon" />
                                </div>
                            </div>
                            <transition name="slide-fade">
                                <div v-if="expandedQuestions[qIndex]" class="question-answer">
                                    <div class="options-list">
                                        <div v-for="(option, oIndex) in question.options"
                                            :key="oIndex"
                                            class="option-item"
                                            :class="{ 'selected': userAnswers[qIndex]?.optionIndex === oIndex }"
                                            @click.stop="selectAnswer(qIndex, oIndex, option)">
                                            <div class="option-circle" :class="{ 'selected': userAnswers[qIndex]?.optionIndex === oIndex }"></div>
                                            <span>{{ option.label }}</span>
                                        </div>
                                    </div>
                                </div>
                            </transition>
                        </div>
                    </div>
                </a-card>
                <a-card :bordered="false" class="profile-card clinician-info animate-card animate-delay-1" style="margin-bottom: 24px;" v-else>
                    <div class="clinician-message">
                        <Carousel autoplay class="user-manual-carousel" :dots="true" :autoplaySpeed="5000">
                            <div class="manual-slide">
                                <div class="slide-icon-container"><team-outlined /></div>
                                <h4>Welcome to Senstride</h4>
                                <p>Learn about the latest features and usage instructions, including patient management, risk data view, and report generation.</p>
                            </div>
                            <div class="manual-slide">
                                <div class="slide-icon-container"><user-add-outlined /></div>
                                <h4>Patient Management</h4>
                                <p>Add new patients, view their profiles and manage their treatment plans efficiently.</p>
                            </div>
                            <div class="manual-slide">
                                <div class="slide-icon-container"><safety-outlined /></div>
                                <h4>Risk Assessment</h4>
                                <p>View and analyze patient risk data with our comprehensive visualization tools.</p>
                            </div>
                            <div class="manual-slide">
                                <div class="slide-icon-container"><file-text-outlined /></div>
                                <h4>Report Generation</h4>
                                <p>Create detailed reports with a single click and export them in multiple formats.</p>
                            </div>
                            <div class="manual-slide">
                                <div class="slide-icon-container"><book-outlined /></div>
                                <h4>Need More Information?</h4>
                                <p>Visit our comprehensive Wiki for detailed documentation: <a href="https://github.com/FEIT-COMP90082-2025-SM1/SE-RedBack/wiki/User-Manual" target="_blank" class="manual-link">User Manual</a></p>
                            </div>
                        </Carousel>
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
import { ref, computed, onMounted } from 'vue';
import {
    CheckOutlined,
    UserOutlined,
    EditOutlined,
    DownOutlined,
    UpOutlined,
    BookOutlined,
    UploadOutlined,
    TeamOutlined,
    UserAddOutlined,
    SafetyOutlined,
    FileTextOutlined
} from '@ant-design/icons-vue';
import { Carousel } from 'ant-design-vue';
import { getUserProfile, updateUserProfile } from '@/api/mockUser';
import riskQuestionsData from '@/data/formquestions.json';

const userProfile = ref(null);                              // User profile data
const isLoaded = ref(false);                                // Data loading state
const editableProfile = ref({});                            // Editable profile data
const isEditing = ref(false);                               // Edit mode state
const riskQuestions = ref(riskQuestionsData);               // Risk assessment questions data
const questionList = ref([]);                               // Question list
const expandedQuestions = ref({});                          // Expanded question states
const userAnswers = ref({});                                // Answers to risk questions
const fileInput = ref(null);                                // File input reference
const avatarSrc = ref('');                                  // Avatar source URL

// Check current user role from localStorage
const userRole = ref(localStorage.getItem('userRole') || 'user');
const isPatient = computed(() => userRole.value === 'user');

// Initialize scrolling questions
const initScrollingQuestions = () => {

  // Only patient has risk assessments
  if (isPatient.value) {

    // Prepare question list
    questionList.value = [];
    setTimeout(() => {

      // Repopulate the question list
      questionList.value = [...riskQuestions.value];

    }, 50);
  }
};

// Switch between edit and view modes
const toggleQuestion = (index) => {
  if (expandedQuestions.value[index]) {
    expandedQuestions.value[index] = false;
  } else {
    expandedQuestions.value[index] = true;
  }
  expandedQuestions.value = {...expandedQuestions.value};
};

// Select and save new answer
const selectAnswer = (questionIndex, optionIndex, option) => {
  // Update the user answer for the selected question
  userAnswers.value[questionIndex] = {
    questionIndex: questionIndex,
    optionIndex: optionIndex,
    optionLabel: option.label,
    score: option.score
  };
  
  // Save the updated answers to the user profile
  if (userProfile.value) {
    userProfile.value.riskAnswers = userAnswers.value;
    
    // Save the updates to localStorage
    const profiles = JSON.parse(localStorage.getItem('mock-user-profiles') || '{}');
    if (profiles[userProfile.value.email]) {
      profiles[userProfile.value.email].riskAnswers = userAnswers.value;
      localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
    }
  }
  
  // Make sure the question is expanded after selection
  expandedQuestions.value[questionIndex] = true;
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

    // Use the profile data if available
    userProfile.value = profile;

    // Set avatar source
    if (profile && profile.avatarSrc) {
      avatarSrc.value = profile.avatarSrc;
    }
      
    // Only patient has risk assessments
    if (isPatient.value) {

      // Initialize risk assessment questions
      if (profile && profile.riskAnswers) {
        userAnswers.value = profile.riskAnswers;
      } else {

        // Create default risk assessment answers if not present
        userAnswers.value = {};
        riskQuestions.value.forEach((question, index) => {
          
          // Randomly select an option for each question
          const randomOptionIndex = Math.floor(Math.random() * question.options.length);
          userAnswers.value[index] = {
            questionIndex: index,
            optionIndex: randomOptionIndex,
            optionLabel: question.options[randomOptionIndex].label,
            score: question.options[randomOptionIndex].score
          };
        });
        
        // Save the default answers to the user profile
        if (profile) {
          profile.riskAnswers = userAnswers.value;
          
          // Update the user profile in localStorage
          const profiles = JSON.parse(localStorage.getItem('mock-user-profiles') || '{}');
          if (profiles[profile.email]) {
            profiles[profile.email].riskAnswers = userAnswers.value;
            localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
          }
        }
      }
    }
    
    // Initialize editable profile
    isLoaded.value = true;
    
  } catch (error) {
    console.error('Get user profile failed', error);
    userProfile.value = {
      fullName: "Guest User",
      birthday: "1970-01-01",
      email: "guest@example.com"
    };
    
    // Create default answers
    userAnswers.value = {};
    riskQuestions.value.forEach((question, index) => {
      const randomOptionIndex = Math.floor(Math.random() * question.options.length);
      userAnswers.value[index] = {
        questionIndex: index,
        optionIndex: randomOptionIndex,
        optionLabel: question.options[randomOptionIndex].label,
        score: question.options[randomOptionIndex].score
      };
    });
    
    // Initialize editable profile with default values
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

// File upload reference
const triggerFileUpload = () => {
    if (isEditing.value) {
        fileInput.value.click();
    }
};

// Handle file upload
const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    // Check if the file is an image
    if (!file.type.match('image.*')) {
        alert('Please upload a valid image file.');
        return;
    }
    
    // Read file as DataURL (base64)
    const reader = new FileReader();
    reader.onload = (e) => {
        avatarSrc.value = e.target.result;

        // Add the avatar source to editable profile
        editableProfile.value.avatarSrc = e.target.result;

    };
    reader.readAsDataURL(file);
};

function toggleEdit() {
    if (isEditing.value) {

        // Save logic - use updated API
        const currentEmail = userProfile.value.email;
        updateUserProfile(currentEmail, editableProfile.value)
            .then(updatedProfile => {
                userProfile.value = updatedProfile;

                // If avatarSrc has been updated, set it to userProfile
                if (avatarSrc.value) {
                    userProfile.value.avatarSrc = avatarSrc.value;
                }
                  // Exit edit mode
                isEditing.value = false;
                
                // Notify other components of profile update
                window.dispatchEvent(new CustomEvent('profile-updated'));
            })
            .catch(error => {
                console.error('Failed to update profile', error);
            });

    } else {

        // Ensure deep copy of user profile and ensure all fields have values instead of undefined
        editableProfile.value = {
            fullName: userProfile.value?.fullName || '',
            birthday: userProfile.value?.birthday || '',
            email: userProfile.value?.email || '',
            avatarSrc: userProfile.value?.avatarSrc || ''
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
  background-color: #2d6596;
  box-shadow: 0 2px 10px rgba(45, 101, 150, 0.3);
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
  color: #2d6596;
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

.profile-card.risks-form {
  padding: 24px;
  background-color: #fff;
}

.profile-card.clinician-info {
  padding: 24px;
  background-color: #fff;
}

.clinician-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px;
}

.clinician-icon {
  font-size: 48px;
  color: #2d6596;
  margin-bottom: 20px;
}

.clinician-message h3 {
  color: #2d6596;
  margin-bottom: 16px;
}

.clinician-message p {
  color: #555;
  font-size: 16px;
  line-height: 1.6;
  max-width: 500px;
}

.learn-button {
  margin-top: 20px;
  background-color: #2d6596;
  color: white;
  font-weight: 500;
  border: none;
  height: 40px;
  border-radius: 6px;
  padding: 0 25px;
  transition: all 0.3s ease;
}

.learn-button:hover {
  background-color: #1e4b72;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(45, 101, 150, 0.25);
}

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
  color: #2d6596;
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
  background-color: rgba(45, 101, 150, 0.1);
  transform: rotate(15deg) scale(1.1);
}

.card-save-icon {
  background-color: #2d6596;
  color: white;
}

.card-save-icon:hover {
  background-color: #1e4b72;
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

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  width: 100%;
}

.questions-list {
  width: 100%;
  max-height: 300px;
  overflow-y: scroll;
  overflow-x: hidden;
  padding: 5px 0;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.questions-list::-webkit-scrollbar {
  width: 0px;
  background: transparent;
  display: none;
}

.question-list-item {
  display: flex;
  flex-direction: column;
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
  cursor: pointer;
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

.question-header {
  display: flex;
  align-items: center;
  width: 100%;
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

.question-icon {
  margin-left: 10px;
  font-size: 14px;
}

.expand-icon, .collapse-icon {
  color: rgba(245, 34, 45, 0.6);
}

.question-answer {
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px dashed rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

.selected-option {
  margin-bottom: 10px;
  font-size: 14px;
  color: #555;
}

.selected-option strong {
  color: rgba(245, 34, 45, 0.8);
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.5);
  transition: all 0.2s;
  cursor: pointer;
}

.option-item:hover {
  background-color: rgba(245, 34, 45, 0.02);
  transform: translateX(3px);
}

.option-item.selected {
  background-color: rgba(245, 34, 45, 0.05);
}

.option-circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #d9d9d9;
  margin-right: 10px;
  position: relative;
}

.option-circle.selected {
  border-color: rgba(245, 34, 45, 0.8);
}

.option-circle.selected::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: rgba(245, 34, 45, 0.8);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.avatar-upload-wrapper {
  position: relative;
  display: inline-block;
  border-radius: 50%;
}

.avatar-upload-wrapper.editable {
  cursor: pointer;
}

.avatar-upload-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.avatar-upload-wrapper.editable:hover .avatar-upload-overlay {
  opacity: 1;
}

.avatar-upload-overlay .anticon {
  color: white;
  font-size: 24px;
  margin-bottom: 5px;
}

.upload-text {
  color: white;
  font-size: 12px;
}

.animate-card {
  animation: cardEnter 0.6s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

.animate-delay-1 {
  animation-delay: 0.3s;
}

@keyframes cardEnter {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.user-manual-carousel {
  width: 100%;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
}

.manual-slide {
  padding: 30px 20px;
  text-align: center;
  background: #ffffff;
  border-radius: 0;
  display: flex !important;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.slide-icon-container {
  margin-bottom: 20px;
  font-size: 52px;
  color: #2d6596;
  height: 52px;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0.85;
}

.manual-slide h4 {
  font-size: 26px;
  color: #2d6596;
  margin-bottom: 18px;
  font-weight: 600;
}

.manual-slide p {
  color: #555;
  font-size: 15px;
  line-height: 1.6;
  max-width: 90%;
  margin-bottom: 40px;
}

.manual-link {
  color: #2d6596;
  text-decoration: underline;
  font-weight: 500;
  transition: all 0.3s;
}

.manual-link:hover {
  color: #1e4b72;
  text-decoration: underline;
}

:deep(.ant-carousel .slick-dots) {
  bottom: 20px;
}

:deep(.ant-carousel .slick-dots li) {
  margin: 0 4px;
}

:deep(.ant-carousel .slick-dots li button) {
  background: rgba(45, 101, 150, 0.3);
  height: 8px;
  width: 8px;
  border-radius: 4px;
  transition: all 0.3s;
}

:deep(.ant-carousel .slick-dots li.slick-active button) {
  background: #2d6596;
  width: 24px;
}

:deep(.ant-carousel .slick-prev),
:deep(.ant-carousel .slick-next) {
  color: #2d6596;
  font-size: 18px;
  z-index: 2;
}

:deep(.ant-carousel .slick-prev:hover),
:deep(.ant-carousel .slick-next:hover) {
  color: #042f56;
}

:deep(.ant-carousel .slick-slide) {
  transition: opacity 0.5s ease;
}

@media (max-width: 768px) {
  .manual-slide {
    height: 220px;
    padding: 20px 15px;
  }
  
  .slide-icon-container {
    margin-bottom: 15px;
    font-size: 42px;
    height: 42px;
  }
  
  .manual-slide h4 {
    font-size: 22px;
    margin-bottom: 14px;
  }
  
  .manual-slide p {
    font-size: 14px;
    margin-bottom: 30px;
  }
  
  :deep(.ant-carousel .slick-dots) {
    bottom: 15px;
  }
}

.clinician-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0;
}

.profile-card.clinician-info {
  padding: 0;
  overflow: hidden;
}
</style>