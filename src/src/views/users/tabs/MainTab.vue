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
                </a-card>                <!-- Incident Media Section -->
                <a-card class="content-card">
                    <template #title>
                        <div class="card-title" @click="toggleSection('media')">
                            <span>Incident Media (Near Miss / Falls)</span>
                            <a-icon :type="expandedSection === 'media' ? 'up' : 'down'" />
                        </div>
                    </template>

                    <div v-if="expandedSection === 'media'" class="incident-media-container">
                        <a-alert
                            v-if="mediaError"
                            :message="mediaError"
                            type="error"
                            show-icon
                            style="margin-bottom: 16px;"
                        />
                        <a-list
                            bordered
                            :data-source="mediaItems"
                            item-layout="vertical"
                            :loading="loadingMedia"
                        >
                            <template #renderItem="{ item, index }">
                                <a-list-item>
                                    <a-list-item-meta>
                                        <template #title>
                                            <a @click="toggleMedia(index)" style="cursor: pointer;">
                                                {{ item.title }}
                                            </a>
                                        </template>
                                        <template #description>
                                            {{ item.timestamp }}
                                        </template>
                                    </a-list-item-meta>
                                    <img
                                        v-if="!item.expanded && item.type === 'image'"
                                        :src="item.url"
                                        :alt="'Thumbnail of ' + item.title"
                                        style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
                                    />
                                    <video
                                        v-if="!item.expanded && item.type === 'video'"
                                        :src="item.url"
                                        muted
                                        style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
                                    />
                                    <div v-if="item.expanded" style="margin-top: 12px;">
                                        <img
                                            v-if="item.type === 'image'"
                                            :src="item.url"
                                            :alt="item.title"
                                            style="max-width: 100%; height: auto; border-radius: 8px;"
                                        />
                                        <video
                                            v-else-if="item.type === 'video'"
                                            :src="item.url"
                                            controls
                                            aria-label="Incident video"
                                            style="width: 100%; border-radius: 8px;"
                                        />                                    </div>
                                </a-list-item>
                            </template>
                        </a-list>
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

                <!-- Graphs Container -->
                <GraphContainer />
            </div>
        </a-layout-content>
    </a-layout>

</template>

<script setup>
import { ref, defineEmits, onMounted, h } from 'vue';
import { notification } from 'ant-design-vue';
import { ArrowUpOutlined, WarningOutlined } from '@ant-design/icons-vue';
import incidents from '@/components/ChartTotalEvents.vue';
import GraphContainer from '@/components/GraphContainer.vue';
import { getIncidentMedia } from '@/api/mockIncidentMedia';

const mediaItems = ref([]);
const loadingMedia = ref(false);
const mediaError = ref(null);

// Define the expandedSection variable
const expandedSection = ref(null);

// Define the toggleSection method
const toggleSection = (section) => {
    expandedSection.value = expandedSection.value === section ? null : section;
};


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

async function fetchIncidentMedia() {
  loadingMedia.value = true;
  mediaError.value = null;
  try {
    const incidents = await getIncidentMedia();
    mediaItems.value = incidents
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5)
      .map(item => ({ ...item, expanded: false }));
  } catch (error) {
    console.error('Failed to fetch incident media:', error);
    mediaError.value = 'Failed to load incident media';
  } finally {
    loadingMedia.value = false;
  }
}

function toggleMedia(index) {
  mediaItems.value[index].expanded = !mediaItems.value[index].expanded;
}

// Show notification when component is mounted
onMounted(() => {
    
    // Then try the incident notification after a delay
    setTimeout(() => {
        showIncidentNotification();
    }, 2000);

    fetchIncidentMedia();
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
    color: #52c41a;
}

.trend.negative {
    color: #f5222d;
}

.risk-level {
    font-size: 30px;
    font-weight: 600;
    color: rgba(253, 169, 0, 0.948);
}

.incident-media-container {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 12px;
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