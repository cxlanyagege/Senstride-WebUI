<template>
    <a-layout style="background-color: #e4f0f8;">
        <!-- Header -->
        <a-layout-header style="background: #e4f0f8; padding: 12px;">
            <div class="logo-title">
                <h2>Mobility Risk Summary</h2>
            </div>
        </a-layout-header>

        <!-- Main Content -->
        <a-layout-content class="main-content">
            <div class="container">
                <!-- Summary Card -->
                <a-card class="summary-card">
                    <div class="summary-content">
                        <div class="risk-info-container">
                            <div class="risk-label">Risk Score:</div>
                            <div class="risk-level-container">
                                <span class="risk-level">Medium</span>
                                <div class="risk-score">
                                    <span class="score">68</span>
                                    <span class="trend positive">
                                        <ArrowUpOutlined style="font-size: 30px;" />
                                        <span>+5 from last month</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </a-card>

                <!-- Incidents Over Time -->
                <a-card class="content-card">
                    <template #title>
                        <div class="card-title" @click="toggleSection('incidents')">
                            <span>Incidents Over Time</span>
                            <a-icon :type="expandedSection === 'incidents' ? 'up' : 'down'" />
                        </div>
                    </template>

                    <div v-if="expandedSection === 'incidents'" class="chart-container">
                        <incidents />
                    </div>
                </a-card>

            </div>
        </a-layout-content>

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
    </a-layout>

</template>

<script setup>
import { ref, defineEmits, onMounted, h } from 'vue';
import { notification } from 'ant-design-vue';
import { ArrowUpOutlined, WarningOutlined } from '@ant-design/icons-vue';
import graph1 from '@/components/graph1.vue';
import graph2 from '@/components/graph2.vue';
import graph3 from '@/components/graph3.vue';
import graph4 from '@/components/graph4.vue';
import incidents from '@/components/ChartTotalEvents.vue';

// Define the expandedSection variable
const expandedSection = ref(null);

// Define the toggleSection method
const toggleSection = (section) => {
    expandedSection.value = expandedSection.value === section ? null : section;
};

const graphs = [
    { title: 'Stability - Straight Walking', icon: 'LineChartOutlined', component: graph1 },
    { title: 'Stability - Uneven Ground', icon: 'LineChartOutlined', component: graph2 },
    { title: 'Stability - Wet Environment', icon: 'LineChartOutlined', component: graph3 },
    { title: 'Stability - Stair Climbing', icon: 'LineChartOutlined', component: graph4 },
];

// Define the emits explicitly
const emit = defineEmits(['switchToIncidents']);

// Function to show notification
function showIncidentNotification() {
    console.log('Showing notification...');
    notification.open({
        message: 'New Incident Alert',
        description: 'A new incident has been reported. Click here to view details.',
        onClick: () => {
            console.log('Notification clicked, emitting switchToIncidents event');
            // Emit an event to switch to the "Incidents" tab
            emit('switchToIncidents');
        },
        placement: 'topRight', // Position the notification at the top-right
        duration: 0, // Keep notification until manually closed
        icon: () => h(WarningOutlined, { style: 'color: #f5222d' }),
        btn: () => h('a-button', {
            type: 'primary',
            size: 'small',
            onClick: (e) => {
                e.stopPropagation();
                console.log('View button clicked, emitting switchToIncidents event');
                emit('switchToIncidents');
                notification.close('incidentNotification');
            }
        }, 'View Details'),
        key: 'incidentNotification' // Add a key for reference
    });
}

// Show notification when component is mounted
onMounted(() => {
    
    // Then try the incident notification after a delay
    setTimeout(() => {
        showIncidentNotification();
    }, 2000);
});
</script>

<style scoped>
.dashboard-container {
    min-height: 100vh;
    background-color: #f0f2f5;
}

.header {
    background-color: #fff;
    padding: 0 24px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    height: 64px;
    line-height: 64px;
}

.logo-title h2 {
    color: #042f56;
}

.container {
    margin-top: 12px;
}

.summary-content {
    display: flex;
    justify-content: flex-start;
    align-items: center;
}

.risk-info-container {
    display: flex;
    align-items: center;
    width: 100%;
}

.risk-label {
    font-size: 18px;
    font-weight: 600;
    margin-right: 12px;
}

.risk-level-container {
    display: flex;
    align-items: center;
}

.risk-score {
    display: flex;
    align-items: baseline;
    margin-top: 8px;
    margin-left: 30px;
}

.score {
    font-size: 28px;
    font-weight: 600;
}

.trend {
    display: flex;
    align-items: baseline;
    font-size: 20px;
    margin-left: 8px;
}

.trend.positive {
    color: #f5222d;
}

.trend.negative {
    color: #52c41a;
}

.risk-level {
    font-size: 30px;
    font-weight: 600;
    color: rgba(253, 169, 0, 0.948);
}

.content-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

@media (max-width: 768px) {
    .content-grid {
        grid-template-columns: 1fr;
    }
}

.content-card {
    margin-top: 12px;
    margin-bottom: 24px;
}

.card-title {
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    gap: 8px;
}
</style>