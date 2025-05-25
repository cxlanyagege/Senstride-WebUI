<!-- PatientListTab.vue -->
<script setup>
import { ref, onMounted, computed } from 'vue';
import { SearchOutlined, FilterOutlined, ArrowLeftOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons-vue';
import patientData from '@/data/patients.json';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';
import PatientDetailView from '@/components/PatientDetailView.vue';

const loading = ref(true);
const searchText = ref('');
const filterVisible = ref(false);
const selectedPatient = ref(null);
const showPatientDetail = ref(false);

const selectedRisk = ref(['high', 'medium', 'low']);
const selectedStatus = ref(['active', 'inactive']);

// for note modal
const notesModalVisible = ref(false);
const currentPatientId = ref(null);
const currentPatientName = ref('');
const noteContent = ref('');
const noteTitle = ref('');
const notePriority = ref('medium');
const noteDate = ref(dayjs());

const patients = ref(patientData);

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
    const patient = patients.value.find(p => p.id === patientId);
    if (patient) {
        selectedPatient.value = patient;
        showPatientDetail.value = true;
    }
}

function backToPatientList() {
    showPatientDetail.value = false;
    selectedPatient.value = null;
}

function addNotes(patientId) {
    // console.log('Adding notes for patient:', patientId);
    const patient = patients.value.find(p => p.id === patientId);
    if (patient) {
        currentPatientId.value = patientId;
        currentPatientName.value = patient.name;
        noteContent.value = '';
        noteTitle.value = '';
        notePriority.value = 'medium';
        noteDate.value = dayjs();
        notesModalVisible.value = true;
    }
}

// saving notes
function saveNote() {
    // typically save to a backend
    console.log('Saving note:', {
        patientId: currentPatientId.value,
        patientName: currentPatientName.value,
        title: noteTitle.value,
        content: noteContent.value,
        priority: notePriority.value,
        date: noteDate.value.format('YYYY-MM-DD')
    });
    
    // Show success message
    message.success('Note saved successfully');
    
    // Close the modal
    notesModalVisible.value = false;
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
        <!-- Show patient detail view when a patient is selected -->
        <div v-if="showPatientDetail && selectedPatient">
            <div class="back-navigation">
                <a-button type="link" @click="backToPatientList" class="back-button">
                    <ArrowLeftOutlined />
                    Back to Patient List
                </a-button>
            </div>
            <PatientDetailView :patient="selectedPatient" />
        </div>

        <!-- Show patient list when no patient is selected -->
        <div v-else>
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

            <!-- Table data -->
            <a-table :dataSource="filteredPatients" :loading="loading" rowKey="id" :pagination="{ pageSize: 10 }">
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
                <a-table-column title="Last Incident" dataIndex="lastIncident" :sorter="(a, b) => new Date(a.lastIncident) - new Date(b.lastIncident)" />
                <a-table-column title="Stability Score" dataIndex="stability" :sorter="(a, b) => a.stability - b.stability">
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

        <!-- Add note modal -->
        <a-modal
            v-model:visible="notesModalVisible"
            :title="`Add Notes for ${currentPatientName}`"
            width="800px"
            :footer="null"
            :maskClosable="false"
            class="notes-modal"
        >
            <div class="notes-form">
                <a-form layout="vertical">
                    <a-form-item label="Note Title" required>
                        <a-input
                            v-model:value="noteTitle"
                            placeholder="Enter a title for this note"
                            :maxLength="100"
                            show-count
                        />
                    </a-form-item>
                    <a-form-item label="Date" required>
                        <a-date-picker
                            v-model:value="noteDate"
                            style="width: 100%"
                            :disabledDate="(current) => current && current < dayjs().endOf('day')"
                            format="YYYY-MM-DD"
                        />
                    </a-form-item>
                    <a-form-item label="Priority Level" required>
                        <a-radio-group v-model:value="notePriority" button-style="solid">
                            <a-radio-button value="low">
                                <span class="priority-label low">Low</span>
                            </a-radio-button>
                            <a-radio-button value="medium">
                                <span class="priority-label medium">Medium</span>
                            </a-radio-button>
                            <a-radio-button value="high">
                                <span class="priority-label high">High</span>
                            </a-radio-button>
                        </a-radio-group>
                    </a-form-item>
                    <a-form-item label="Note Content" required>
                        <a-textarea
                            v-model:value="noteContent"
                            placeholder="Enter your notes here..."
                            :rows="6"
                            :maxLength="1000"
                            show-count
                        />
                    </a-form-item>
                    <div class="modal-footer">
                        <a-space>
                            <a-button @click="notesModalVisible = false">
                                <template #icon><CloseOutlined /></template>
                                Cancel
                            </a-button>
                            <a-button type="primary" @click="saveNote" :disabled="!noteTitle || !noteContent">
                                <template #icon><SaveOutlined /></template>
                                Save Note
                            </a-button>
                        </a-space>
                    </div>
                </a-form>
            </div>
        </a-modal>
    </div>
</template>

<style scoped>
.patient-list-container {
    padding: 12px;
    background-color: #e4f0f8;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.back-navigation {
    margin-bottom: 16px;
}

.back-button {
    color: #2d6596;
    font-weight: 500;
    padding-left: 0;
}

.back-button:hover {
    color: #042f56;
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

:deep(.ant-table-thead th.ant-table-column-sort) {
  background: #3376b1 !important;
}

:deep(.ant-table-thead th.ant-table-column-has-sorters:hover) {
  background: #2d6596  !important;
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

/* For add note modal*/
.notes-modal :deep(.ant-modal-content) {
    border-radius: 12px;
    padding: 24px;
}

.notes-modal :deep(.ant-modal-header) {
    border-bottom: 2px solid #e4f0f8;
    padding-bottom: 16px;
    margin-bottom: 24px;
}

.notes-modal :deep(.ant-modal-title) {
    font-size: 24px;
    color: #2d6596;
    font-weight: 600;
}

.notes-form {
    padding: 0 16px;
}

.notes-form :deep(.ant-form-item-label) {
    font-size: 16px;
    font-weight: 500;
    color: #2d6596;
}

.notes-form :deep(.ant-input),
.notes-form :deep(.ant-input-textarea) {
    font-size: 16px;
    border-radius: 8px;
    border: 2px solid #e4f0f8;
    padding: 12px;
}

.notes-form :deep(.ant-input:hover),
.notes-form :deep(.ant-input-textarea:hover) {
    border-color: #3376b1;
}

.notes-form :deep(.ant-input:focus),
.notes-form :deep(.ant-input-textarea:focus) {
    border-color: #3376b1;
    box-shadow: 0 0 0 2px rgba(51, 118, 177, 0.2);
}

.priority-label {
    padding: 4px 12px;
    border-radius: 4px;
    font-weight: 500;
}

.priority-label.low {
    background-color: #f6ffed;
    color: #52c41a;
}

.priority-label.medium {
    background-color: #fff7e6;
    color: #fa8c16;
}

.priority-label.high {
    background-color: #fff1f0;
    color: #f5222d;
}

.modal-footer {
    margin-top: 24px;
    padding-top: 24px;
    border-top: 2px solid #e4f0f8;
    text-align: right;
}

.modal-footer .ant-btn {
    height: 40px;
    font-size: 16px;
    padding: 0 24px;
    border-radius: 8px;
}

.modal-footer .ant-btn-primary {
    background-color: #cce7f8 ;
    color: #042f56;
}

.modal-footer .ant-btn-primary:hover {
    background-color: #2d6596;
    color: #e4f0f8;
}
</style>