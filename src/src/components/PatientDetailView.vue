<!-- PatientDetailView.vue -->
<script setup>
import { ref, computed, onMounted } from 'vue';
import { 
    UserOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
    WarningOutlined 
} from '@ant-design/icons-vue';
import IncidentMedia from '@/components/IncidentMedia.vue';
import GraphContainer from '@/components/GraphContainer.vue';
import ChartTotalEvents from '@/components/ChartTotalEvents.vue';

const props = defineProps({
    patient: {
        type: Object,
        required: true
    }
});

const expandedSection = ref(null);
const mediaItems = ref([]);
const loadingMedia = ref(false);

// Toggle section visibility
const toggleSection = (section) => {
    expandedSection.value = expandedSection.value === section ? null : section;
};

// Risk level styling
const riskLevelConfig = computed(() => {
    const level = props.patient.riskLevel;
    switch (level) {
        case 'high':
            return { color: '#f5222d', label: 'High' };
        case 'medium':
            return { color: '#fa8c16', label: 'Medium' };
        case 'low':
            return { color: '#52c41a', label: 'Low' };
        default:
            return { color: '#1890ff', label: 'Unknown' };
    }
});

// Mock incidents data for the selected patient
const patientIncidents = computed(() => {
    // This would normally be fetched from an API based on patient ID
    const baseIncidents = [
        { id: 1, type: 'Near Miss', location: 'Staircase', date: '2025-05-02', time: '14:22 PM', title: 'Near miss on staircase', timestamp: '2025-05-02 14:22', url: '/api/placeholder/400/300', expanded: false },
        { id: 2, type: 'Fall', location: 'Wet Floor', date: '2025-04-28', time: '09:45 AM', title: 'Fall on wet floor', timestamp: '2025-04-28 09:45', url: '/api/placeholder/400/300', expanded: false },
        { id: 3, type: 'Near Miss', location: 'Uneven Ground', date: '2025-04-15', time: '07:32 AM', title: 'Near miss on uneven ground', timestamp: '2025-04-15 07:32', url: '/api/placeholder/400/300', expanded: false }
    ];
    
    return baseIncidents.map(incident => ({
        ...incident,
        patientId: props.patient.id
    }));
});


// Simulate fetching patient-specific data
onMounted(() => {
    mediaItems.value = patientIncidents.value.slice(0, 3);
});
</script>

<template>
    <div class="patient-detail-view">
        <!-- Patient Header -->
        <a-card class="patient-header-card">
            <div class="patient-header">
                <div class="patient-info">
                    <a-avatar :size="80" class="patient-avatar">
                        <template #icon><UserOutlined /></template>
                    </a-avatar>
                    <div class="patient-details">
                        <h2 class="patient-name">{{ patient.name }}</h2>
                        <p class="patient-meta">Age: {{ patient.age }} | ID: {{ patient.id }}</p>
                        <div class="risk-info">
                            <span class="risk-label">Risk Level:</span>
                            <a-tag :color="riskLevelConfig.color" class="risk-tag">
                                {{ riskLevelConfig.label }}
                            </a-tag>
                        </div>
                    </div>
                </div>
                <div class="patient-stats">
                    <div class="stat-item">
                        <div class="stat-value">{{ patient.stability }}%</div>
                        <div class="stat-label">Stability Score</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">{{ patientIncidents.length }}</div>
                        <div class="stat-label">Total Incidents</div>
                    </div>
                </div>
            </div>
        </a-card>

        <!-- Summary Card with Risk Score -->
        <a-card class="summary-card">
            <div class="summary-content">
                <div class="risk-info-container">
                    <div class="risk-label">Current Risk Score:</div>
                    <div class="risk-level-container">
                        <span class="risk-level" :style="{ color: riskLevelConfig.color }">
                            {{ riskLevelConfig.label }}
                        </span>
                        <div class="risk-score">
                            <span class="score">{{ patient.stability }}</span>
                            <span class="trend" :class="Math.random() > 0.5 ? 'positive' : 'negative'">
                                <ArrowUpOutlined v-if="Math.random() > 0.5" style="font-size: 20px;" />
                                <ArrowDownOutlined v-else style="font-size: 20px;" />
                                <span>{{ Math.random() > 0.5 ? '+' : '-' }}{{ Math.floor(Math.random() * 10) + 1 }} from last month</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </a-card>

        <!-- Incident Media Section -->
        <a-card class="content-card">
            <template #title>
                <div class="card-title" @click="toggleSection('media')">
                    <span>Incident Media (Near Miss / Falls)</span>
                    <a-icon :type="expandedSection === 'media' ? 'up' : 'down'" />
                </div>
            </template>
            <div v-if="expandedSection === 'media'">
                <IncidentMedia />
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
                <ChartTotalEvents />
            </div>
        </a-card>

        <!-- Gait Stability Charts -->
        <a-card class="content-card">
            <template #title>
                <span>Gait Stability Analysis</span>
            </template>
            <GraphContainer />
        </a-card>

        <!-- Patient Incidents Table -->
        <a-card class="content-card">
            <template #title>
                <span>Incident History</span>
            </template>
            <a-table 
                :dataSource="patientIncidents" 
                rowKey="id"
                :pagination="{ pageSize: 5 }"
            >
                <a-table-column title="Type" dataIndex="type">
                    <template #default="{ text }">
                        <a-tag :color="text === 'Fall' ? 'red' : 'orange'">
                            {{ text }}
                        </a-tag>
                    </template>
                </a-table-column>
                <a-table-column title="Location" dataIndex="location" />
                <a-table-column title="Date" dataIndex="date" />
                <a-table-column title="Time" dataIndex="time" />
            </a-table>
        </a-card>
    </div>
</template>

<style scoped>
.patient-detail-view {
    padding: 0;
    background-color: #e4f0f8;
}

.patient-header-card {
    margin-bottom: 24px;
}

.patient-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 24px;
}

.patient-info {
    display: flex;
    align-items: center;
    gap: 20px;
}

.patient-avatar {
    background-color: #2d6596;
}

.patient-details {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.patient-name {
    margin: 0;
    color: #042f56;
    font-size: 24px;
    font-weight: 600;
}

.patient-meta {
    margin: 0;
    color: #666;
    font-size: 16px;
}

.risk-info {
    display: flex;
    align-items: center;
    gap: 8px;
}

.risk-label {
    font-weight: 500;
    color: #333;
}

.risk-tag {
    font-weight: 500;
    font-size: 14px;
}

.patient-stats {
    display: flex;
    gap: 32px;
}

.stat-item {
    text-align: center;
}

.stat-value {
    font-size: 28px;
    font-weight: 600;
    color: #2d6596;
    line-height: 1;
}

.stat-label {
    font-size: 14px;
    color: #666;
    margin-top: 4px;
}

.summary-card {
    margin-bottom: 24px;
}

</style>