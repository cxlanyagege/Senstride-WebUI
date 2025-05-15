<!-- PatientListTab.vue -->
<script setup>
import { ref, onMounted, computed } from 'vue';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons-vue';

const loading = ref(true);
const searchText = ref('');
const filterVisible = ref(false);

const selectedRisk = ref(['high', 'medium', 'low']);
const selectedStatus = ref(['active', 'inactive']);

const patients = ref([
    {
        id: 1,
        name: 'Emily Johnson',
        age: 72,
        riskLevel: 'high',
        lastIncident: '2025-05-14',
        status: 'active',
        stability: 65
    },
    {
        id: 2,
        name: 'Robert Chen',
        age: 68,
        riskLevel: 'medium',
        lastIncident: '2025-05-10',
        status: 'active',
        stability: 78
    },
    {
        id: 3,
        name: 'Maria Garcia',
        age: 75,
        riskLevel: 'low',
        lastIncident: '2025-04-20',
        status: 'active',
        stability: 92
    },
    {
        id: 4,
        name: 'William Davis',
        age: 80,
        riskLevel: 'high',
        lastIncident: '2025-05-15',
        status: 'active',
        stability: 62
    },
    {
        id: 5,
        name: 'Susan Miller',
        age: 65,
        riskLevel: 'medium',
        lastIncident: '2025-05-01',
        status: 'active',
        stability: 81
    },
    {
        id: 6,
        name: 'James Wilson',
        age: 78,
        riskLevel: 'low',
        lastIncident: '2025-03-12',
        status: 'inactive',
        stability: 88
    }
]);

// Filtered patients computed property
const filteredPatients = computed(() => {
    return patients.value.filter(patient => {
        // Filter by search text
        const nameMatch = patient.name.toLowerCase().includes(searchText.value.toLowerCase());

        // Filter by risk level
        const riskMatch = selectedRisk.value.includes(patient.riskLevel);

        // Filter by status
        const statusMatch = selectedStatus.value.includes(patient.status);

        return nameMatch && riskMatch && statusMatch;
    });
});

function viewPatientDetails(patientId) {
    console.log('Viewing details for patient:', patientId);
    // In a real app, this would navigate to the patient details page
    // or open a detailed modal
}

function addNotes(patientId) {
    console.log('Adding notes for patient:', patientId);
    // In a real app, this would open a notes modal
}

onMounted(() => {
    // Simulate loading data
    setTimeout(() => {
        loading.value = false;
    }, 1000);
});
</script>

<template>
    <div class="patient-list-container">
        <div class="page-header">
            <h1>Patient List</h1>
            <a-button class="addNewBtn" type="primary">Add New Patient</a-button>
        </div>

        <div class="filter-container">
            <a-input-search v-model:value="searchText" placeholder="Search patients by name" style="width: 300px"
                :loading="loading">
                <template #prefix>
                    <SearchOutlined />
                </template>
            </a-input-search>

            <a-button @click="filterVisible = !filterVisible">
                <FilterOutlined />
                Filters
            </a-button>
        </div>

        <div v-if="filterVisible" class="advanced-filters">
            <a-row :gutter="[16, 16]">
                <a-col :xs="24" :md="12">
                    <div class="filter-section">
                        <h4>Risk Level</h4>
                        <a-checkbox-group v-model:value="selectedRisk">
                            <a-checkbox value="high">High Risk</a-checkbox>
                            <a-checkbox value="medium">Medium Risk</a-checkbox>
                            <a-checkbox value="low">Low Risk</a-checkbox>
                        </a-checkbox-group>
                    </div>
                </a-col>

                <a-col :xs="24" :md="12">
                    <div class="filter-section">
                        <h4>Status</h4>
                        <a-checkbox-group v-model:value="selectedStatus">
                            <a-checkbox value="active">Active</a-checkbox>
                            <a-checkbox value="inactive">Inactive</a-checkbox>
                        </a-checkbox-group>
                    </div>
                </a-col>
            </a-row>
        </div>

        <a-table :dataSource="filteredPatients" :loading="loading" rowKey="id" :pagination="{ pageSize: 5 }">
            <a-table-column title="Name" dataIndex="name" />
            <a-table-column title="Age" dataIndex="age" />
            <a-table-column title="Risk Level" dataIndex="riskLevel" :filters="[
                { text: 'High', value: 'high' },
                { text: 'Medium', value: 'medium' },
                { text: 'Low', value: 'low' }
            ]" :filterMode="'tree'" :onFilter="(value, record) => record.riskLevel === value">
                <template #default="{ text }">
                    <a-tag :color="text === 'high' ? 'red' : text === 'medium' ? 'orange' : 'green'">
                        {{ text.charAt(0).toUpperCase() + text.slice(1) }}
                    </a-tag>
                </template>
            </a-table-column>
            <a-table-column title="Last Incident" dataIndex="lastIncident" sorter />
            <a-table-column title="Stability Score" dataIndex="stability" sorter>
                <template #default="{ text }">
                    <a-progress :percent="text" :strokeColor="text < 70 ? '#ff4d4f' : text < 85 ? '#faad14' : '#52c41a'"
                        size="small" />
                </template>
            </a-table-column>
            <a-table-column title="Actions" align="center">
                <template #default="{ record }">
                    <a-space>
                        <a-button class="viewDetailBtn" type="primary" size="small"
                            @click="viewPatientDetails(record.id)">
                            View Details
                        </a-button>
                        <a-button class="addNoteBtn" size="small" @click="addNotes(record.id)">Add Notes</a-button>
                    </a-space>
                </template>
            </a-table-column>
        </a-table>
    </div>
</template>

<style scoped>
.patient-list-container {
    padding: 12px;
    background-color: #e4f0f8;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.page-header h1 {
    margin: 0;
    font-weight: 600;
    color: #2d6596;
}

:deep(.ant-table-thead > tr > th) {
    background-color: #3376b1;
    color: #f8fafc;
    font-weight: 700;
    font-size: 16px;
    padding: 16px 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

:deep(.ant-table-row:nth-child(even)) {
    background-color: #f8fafc;
}

.filter-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.advanced-filters {
    background-color: #d0e8f8;
    padding: 16px;
    border-radius: 4px;
    margin-bottom: 24px;
}

.filter-section {
    margin-bottom: 16px;
}

.filter-section h4 {
    margin-bottom: 8px;
    color: #2d6596;
}

@media (max-width: 768px) {
    .page-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    .filter-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    .filter-container .ant-input-search {
        width: 100% !important;
    }
}

.viewDetailBtn {
    background-color: #3376b1;
    color: white;
}

.addNoteBtn {
    background-color: #f0f0f0;
    color: #2d6596;
}

.addNewBtn {
    background-color: #3376b1;
    color: white;
}
</style>