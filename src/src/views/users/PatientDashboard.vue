<!-- PatientDashboard.vue -->
<script setup>
import { markRaw } from 'vue';
import { 
    HomeOutlined,
    WarningOutlined 
} from '@ant-design/icons-vue';
import UserDashboard from './UserDashboard.vue';
import MainTab from './tabs/MainTab.vue';
import ProfileTab from './tabs/ProfileTab.vue';
import IncidentsTab from './tabs/IncidentsTab.vue';

// Define menu items for user dashboard
const userMenuItems = [
  { key: '1', icon: markRaw(HomeOutlined), label: 'Main' },
  { key: '2', icon: markRaw(WarningOutlined), label: 'Incidents' }
];

// Define tab components mapping to menu items
const userTabs = {
  '1': markRaw(MainTab),
  '2': markRaw(IncidentsTab),
  'profile': markRaw(ProfileTab)
};
</script>

<template>
  <UserDashboard 
    :menuItems="userMenuItems"
    :tabs="userTabs"
  />
</template>