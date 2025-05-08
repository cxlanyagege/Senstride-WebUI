<template>
    <div class="incidents-tab">
        <h2 class="incidents-title">Incidents</h2>
        <a-table :columns="columns" :dataSource="data" rowKey="id" :bordered="true" :pagination="false"
            :rowClassName="() => 'incident-row'" class="enhanced-table" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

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

const data = ref([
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
</style>