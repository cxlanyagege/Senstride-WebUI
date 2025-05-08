<template>
    <div class="incidents-tab">
        <h2 class="incidents-title">Incidents</h2>
        
        <!-- New incident banner -->
        <a-alert 
            v-if="showNewIncidentAlert" 
            type="warning" 
            banner 
            show-icon
            class="new-incident-alert"
            closable
            @close="handleAlertClose"
        >
            <template #message>
                <div class="alert-content">
                    <span>New incident detected: {{ newIncident.type }} - {{ newIncident.location }}</span>
                    <a-button type="link" @click="scrollToNewIncident">View Incident</a-button>
                </div>
            </template>
        </a-alert>
        
        <a-table 
            :columns="columns" 
            :dataSource="data" 
            rowKey="id" 
            :bordered="true" 
            :pagination="false"
            :rowClassName="(record) => getRowClassName(record)"
            class="enhanced-table"
            ref="incidentTable"
        />
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';

// Newest incident data (simulating a new incident that triggered the notification)
const newIncident = {
    id: 0,
    type: 'Near Miss',
    location: 'Uneven Ground',
    date: '2025-05-09', 
    time: '08:30 AM',
    isNew: true
};

const showNewIncidentAlert = ref(true);
const highlightNewIncident = ref(true);
const incidentTable = ref(null);

const columns = [
    {
        title: 'Type',
        dataIndex: 'type',
        key: 'type',
        customHeaderCell: () => ({
            class: 'custom-header-cell'
        }),
        customCell: (record) => ({
            class: record.type === 'Fall' ? 'fall-cell' : 'near-miss-cell'
        })
    },
    {
        title: 'Location',
        dataIndex: 'location',
        key: 'location',
        customHeaderCell: () => ({
            class: 'custom-header-cell'
        })
    },
    {
        title: 'Date',
        dataIndex: 'date',
        key: 'date',
        customHeaderCell: () => ({
            class: 'custom-header-cell'
        })
    },
    {
        title: 'Time',
        dataIndex: 'time',
        key: 'time',
        customHeaderCell: () => ({
            class: 'custom-header-cell'
        })
    },
];

// Add the new incident at the top of the list
const data = ref([
    newIncident,
    { id: 1, type: 'Near Miss', location: 'Wet Floor', date: '2025-04-28', time: '09:45 AM' },
    { id: 2, type: 'Near Miss', location: 'Staircase', date: '2025-04-22', time: '03:17 PM' },
    { id: 3, type: 'Fall', location: 'Uneven Ground', date: '2025-04-15', time: '07:32 AM' },
    { id: 4, type: 'Near Miss', location: 'Straight Path', date: '2025-04-08', time: '11:05 AM' },
    { id: 5, type: 'Near Miss', location: 'Wet Floor', date: '2025-03-27', time: '02:38 PM' },
    { id: 6, type: 'Near Miss', location: 'Staircase', date: '2025-03-19', time: '08:22 AM' },
    { id: 7, type: 'Fall', location: 'Uneven Ground', date: '2025-03-05', time: '06:51 PM' },
    { id: 8, type: 'Near Miss', location: 'Wet Floor', date: '2025-02-18', time: '04:30 PM' },
    { id: 9, type: 'Near Miss', location: 'Straight Path', date: '2025-02-07', time: '10:47 AM' },
    { id: 10, type: 'Fall', location: 'Staircase', date: '2025-01-23', time: '05:12 PM' },
]);

// Determine row class based on whether this is the new incident and if highlighting is active
function getRowClassName(record) {
    if (record.id === 0 && highlightNewIncident.value) {
        return 'incident-row new-incident-row';
    }
    return 'incident-row';
}

// Handle alert close event
function handleAlertClose() {
    // When alert is closed, stop highlighting the row
    highlightNewIncident.value = false;
    
    // Update the new incident object to remove the isNew flag
    const updatedData = [...data.value];
    updatedData[0] = { ...updatedData[0], isNew: false };
    data.value = updatedData;
    
    // Clear the stored new incident info from localStorage if needed
    // localStorage.removeItem('newIncidentInfo');
}

// Scroll to the new incident and flash it
function scrollToNewIncident() {
    // Find the new incident row using DOM
    const newRow = document.querySelector('.new-incident-row');
    if (newRow) {
        newRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add flash animation
        newRow.classList.add('flash-animation');
    }
}

// Highlight the new incident automatically after the component mounts
onMounted(() => {
    nextTick(() => {
        setTimeout(() => {
            scrollToNewIncident();
        }, 500);
    });
});
</script>

<style scoped>
.incidents-tab {
    padding: 24px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.incidents-title {
    margin-bottom: 24px;
    font-size: 24px;
    font-weight: 600;
    color: #042f56;
}

.new-incident-alert {
    margin-bottom: 16px;
}

.alert-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

/* Animation for highlighting the new row */
@keyframes flash {
    0%, 100% { background-color: transparent; }
    50% { background-color: rgba(255, 193, 7, 0.3); }
}

/* Using deep selectors to customize Ant Design styles */
:deep(.enhanced-table) {
    font-size: 16px;
}

:deep(.ant-table-thead > tr > th) {
    background-color: #f0f8ff;
    color: #042f56;
    font-weight: 700;
    font-size: 16px;
    padding: 16px 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

:deep(.ant-table-tbody > tr > td) {
    padding: 16px 12px;
    font-size: 16px;
}

:deep(.incident-row:hover > td) {
    background-color: #f8f9fa;
}

:deep(.fall-cell) {
    color: #f5222d;
    font-weight: 600;
}

:deep(.near-miss-cell) {
    color: #fa8c16;
    font-weight: 600;
}

:deep(.ant-table-row:nth-child(even)) {
    background-color: #f8fafc;
}

/* New incident row styling */
:deep(.new-incident-row > td) {
    background-color: #fffbe6 !important; /* Light yellow background */
    border-left: 4px solid #faad14 !important; /* Yellow left border */
}

:deep(.new-incident-row.flash-animation > td) {
    animation: flash 1s ease-in-out 3; /* Flash 3 times */
}

:deep(.ant-table-tbody > tr.new-incident-row:hover > td) {
    background-color: #fff7cd !important; /* Slightly darker yellow on hover */
}
</style>