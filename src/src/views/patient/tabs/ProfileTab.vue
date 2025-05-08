<template>
    <h1 style="margin-bottom: 24px; font-size: 28px">Profile</h1>
    <a-row gutter="16">
        <a-col :span="8" v-for="(field, index) in profileFields" :key="index">
            <a-card :bordered="false" class="profile-card" style="margin-bottom: 24px;">
                <h3>{{ field.label }}</h3>
                <p>{{ field.value }}</p>
            </a-card>
        </a-col>
    </a-row>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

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