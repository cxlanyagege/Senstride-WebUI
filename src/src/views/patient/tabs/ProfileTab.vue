<template>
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
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { getUserProfile } from '@/api/mockUser';

const router = useRouter();
const userProfile = ref({
    fullName: 'John Doe',
    role: 'Engineer',
    ageGroup: '30-40',
    location: 'New York',
    techProficiency: 'High',
    preferredCommunication: 'Email',
    informationSources: 'Online',
    toolsUsed: 'Laptop, Smartphone',
});


const profileFields = [
    { label: 'Full Name', value: userProfile.value.fullName },
    { label: 'Role/Occupation', value: userProfile.value.role },
    { label: 'Age Group', value: userProfile.value.ageGroup },
    { label: 'Location', value: userProfile.value.location },
    { label: 'Tech Proficiency', value: userProfile.value.techProficiency },
    { label: 'Preferred Communication Channels', value: userProfile.value.preferredCommunication },
    { label: 'Information Sources', value: userProfile.value.informationSources },
    { label: 'Common Tools & Technologies Used', value: userProfile.value.toolsUsed },
];

</script>

<style scoped>
.profile-card {
    position: relative;
    overflow: hidden;
}

.profile-card::after {
    content: '';
    position: absolute;
    bottom: 16px;
    /* 调整距离底部的距离 */
    right: 16px;
    /* 调整距离右侧的距离 */
    width: 40px;
    /* 图标宽度 */
    height: 40px;
    /* 图标高度 */
    background-size: contain;
    /* 确保图标按比例缩放 */
    background-repeat: no-repeat;
    opacity: 0.5;
    /* 设置图标透明度 */
    pointer-events: none;
    /* 确保图标不会影响交互 */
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
</style>