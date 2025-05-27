<!-- ClinicianDashboard.vue -->
<script setup>
import { markRaw } from 'vue';
import { 
    TeamOutlined,
    FileTextOutlined,
    EnvironmentOutlined 
} from '@ant-design/icons-vue';
import UserDashboard from './UserDashboard.vue';
import ProfileTab from './tabs/ProfileTab.vue';
import PatientListTab from './tabs/PatientListTab.vue';
import ClinicianReportsTab from './tabs/ReportTab.vue';

// Define menu items for clinician dashboard
const clinicianMenuItems = [
  { key: '1', icon: markRaw(TeamOutlined), label: 'Patients' },
  { key: '2', icon: markRaw(FileTextOutlined), label: 'Reports' },
  { key: '3', icon: markRaw(EnvironmentOutlined), label: 'Map' }
];

// Import Map component
import Map from '@/components/Map.vue';

// Define tab components mapping to menu items
const clinicianTabs = {
  '1': markRaw(PatientListTab),
  '2': markRaw(ClinicianReportsTab),
  '3': markRaw(Map),
  'profile': markRaw(ProfileTab)
};
</script>

<template>
  <UserDashboard 
    :menuItems="clinicianMenuItems"
    :tabs="clinicianTabs"
    role="Clinician"
  />
</template>