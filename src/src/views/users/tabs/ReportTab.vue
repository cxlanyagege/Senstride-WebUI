<script setup>
import { ref, onMounted, computed } from 'vue';
import { 
    FileTextOutlined, 
    PrinterOutlined, 
    PlusOutlined,
    SearchOutlined,
    FilterOutlined,
    DownloadOutlined
} from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';
import patientData from '@/data/patients.json';

// State management
const loading = ref(true);
const patients = ref(patientData);
const searchText = ref('');
const filterVisible = ref(false);
const selectedStatus = ref(['hasReport', 'noReport']);

// Report modal state
const currentPatient = ref(null);
const reportForm = ref({
    title: '',
    date: dayjs(),
    content: '',
    recommendations: '',
    followUpDate: null,
    attachments: []
});
const showReportForm = ref(false)
const showReports = ref(false);

// Mock reports data (in a real app, this would come from your backend)
const patientReports = ref({
    1: [
        {
            id: 1,
            title: 'Initial Assessment',
            date: '2024-03-15',
            content: 'Patient shows significant improvement in mobility...',
            recommendations: 'Continue with prescribed exercises...',
            followUpDate: '2024-04-15',
            attachments: []
        }
    ],
    2: [],
    3: [
        {
            id: 1,
            title: 'Progress Report',
            date: '2024-03-10',
            content: 'Patient experiencing some difficulties with balance...',
            recommendations: 'Adjust exercise intensity...',
            followUpDate: '2024-03-25',
            attachments: []
        }
    ]
});

// Computed property for filtered patients
const filteredPatients = computed(() => {
    return patients.value.filter(patient => {
        const nameMatch = patient.name.toLowerCase().includes(searchText.value.toLowerCase());
        const hasReport = patientReports.value[patient.id]?.length > 0;
        const statusMatch = selectedStatus.value.includes(hasReport ? 'hasReport' : 'noReport');
        return nameMatch && statusMatch;
    });
});

// Functions
function viewPatientReports(patientId) {
    currentPatient.value = patients.value.find(p => p.id === patientId);
    showReports.value = true;
}

function createNewReport(patientId) {
    currentPatient.value = patients.value.find(p => p.id === patientId);
    reportForm.value = {
        title: '',
        date: dayjs(),
        content: '',
        recommendations: '',
        followUpDate: null,
        attachments: []
    };
    showReportForm.value = true;
}

function saveReport() {
    if (!reportForm.value.title || !reportForm.value.content) {
        message.error('Please fill in all required fields');
        return;
    }

    // this would save to backend
    const newReport = {
        id: Date.now(),
        ...reportForm.value,
        date: reportForm.value.date.format('YYYY-MM-DD'),
        followUpDate: reportForm.value.followUpDate?.format('YYYY-MM-DD')
    };

    if (!patientReports.value[currentPatient.value.id]) {
        patientReports.value[currentPatient.value.id] = [];
    }
    patientReports.value[currentPatient.value.id].push(newReport);

    message.success('Report saved successfully');
    showReportForm.value = false;
}

// function printReport(report) {
//     // this would generate a proper PDF
//     const printWindow = window.open('', '_blank');
//     printWindow.document.write(`
//         <html>
//             <head>
//                 <title>${report.title}</title>
//                 <style>
//                     body { font-family: Arial, sans-serif; padding: 20px; }
//                     .header { text-align: center; margin-bottom: 30px; }
//                     .section { margin-bottom: 20px; }
//                     .footer { margin-top: 50px; text-align: center; }
//                 </style>
//             </head>
//             <body>
//                 <div class="header">
//                     <h1>${report.title}</h1>
//                     <p>Date: ${report.date}</p>
//                 </div>
//                 <div class="section">
//                     <h2>Content</h2>
//                     <p>${report.content}</p>
//                 </div>
//                 <div class="section">
//                     <h2>Recommendations</h2>
//                     <p>${report.recommendations}</p>
//                 </div>
//                 <div class="footer">
//                     <p>Follow-up Date: ${report.followUpDate}</p>
//                 </div>
//             </body>
//         </html>
//     `);
//     printWindow.document.close();
//     printWindow.print();
// }

onMounted(() => {
    setTimeout(() => {
        loading.value = false;
    }, 1000);
});
</script>

<template>
    <div class="report-container">
        <div class="page-header">
            <h1>Patient Reports</h1>
            <div class="header-actions">
                <a-input-search
                    v-model:value="searchText"
                    placeholder="Search patients"
                    style="width: 300px"
                    :loading="loading"
                >
                    <template #prefix>
                        <SearchOutlined />
                    </template>
                </a-input-search>
                <a-button @click="filterVisible = !filterVisible">
                    <FilterOutlined />
                    Filters
                </a-button>
            </div>
        </div>

        <div v-if="filterVisible" class="advanced-filters">
            <a-row :gutter="[16, 16]">
                <a-col :span="24">
                    <div class="filter-section">
                        <h4>Report Status</h4>
                        <a-checkbox-group v-model:value="selectedStatus">
                            <a-checkbox value="hasReport">Has Reports</a-checkbox>
                            <a-checkbox value="noReport">No Reports</a-checkbox>
                        </a-checkbox-group>
                    </div>
                </a-col>
            </a-row>
        </div>

        <!-- Patient Reports Table -->
        <a-table :dataSource="filteredPatients" :loading="loading" rowKey="id" :pagination="{ pageSize: 10 }">
            <a-table-column title="Patient Name" dataIndex="name" />
            <a-table-column title="Age" dataIndex="age" />
            <a-table-column title="Report Status">
                <template #default="{ record }">
                    <a-tag :color="patientReports[record.id]?.length ? 'green' : 'orange'">
                        {{ patientReports[record.id]?.length ? 'Has Reports' : 'No Reports' }}
                    </a-tag>
                </template>
            </a-table-column>
            <a-table-column title="Latest Report">
                <template #default="{ record }">
                    <span v-if="patientReports[record.id]?.length">
                        {{ patientReports[record.id][patientReports[record.id].length - 1].title }}
                        ({{ patientReports[record.id][patientReports[record.id].length - 1].date }})
                    </span>
                    <span v-else>-</span>
                </template>
            </a-table-column>
            <a-table-column title="Actions" align="center">
                <template #default="{ record }">
                    <a-space>
                        <a-button 
                            type="primary" 
                            size="small"
                            @click="viewPatientReports(record.id)"
                            :disabled="!patientReports[record.id]?.length"
                        >
                            <template #icon><FileTextOutlined /></template>
                            View Reports
                        </a-button>
                        <a-button 
                            type="primary" 
                            size="small"
                            @click="createNewReport(record.id)"
                        >
                            <template #icon><PlusOutlined /></template>
                            New Report
                        </a-button>
                    </a-space>
                </template>
            </a-table-column>
        </a-table>

        <!-- Report List Modal -->
        <a-modal
            v-model:visible="showReports"
            :title="currentPatient ? `Reports for ${currentPatient.name}` : 'None'"
            width="800px"
            :footer="null"
            class="report-modal"
        >
            <div v-if="currentPatient">
                <!-- Report List -->
                <div v-if="patientReports[currentPatient.id]?.length" class="report-list">
                    <a-list
                        :dataSource="patientReports[currentPatient.id]"
                        :pagination="{ pageSize: 5 }"
                    >
                        <template #renderItem="{ item }">
                            <a-list-item>
                                <a-list-item-meta
                                    :title="item.title"
                                    :description="`Date: ${item.date}`"
                                />
                                <!-- <template #actions>
                                    <a-button type="link" @click="printReport(item)">
                                        <template #icon><PrinterOutlined /></template>
                                        Print
                                    </a-button>
                                    <a-button type="link">
                                        <template #icon><DownloadOutlined /></template>
                                        Download
                                    </a-button>
                                </template> -->
                                <div class="report-content">
                                    <p><strong>Content:</strong> {{ item.content }}</p>
                                    <p><strong>Recommendations:</strong> {{ item.recommendations }}</p>
                                    <p><strong>Follow-up Date:</strong> {{ item.followUpDate }}</p>
                                </div>
                            </a-list-item>
                        </template>
                    </a-list>
                </div>
            </div>
        </a-modal>

        <!-- New Report Modal -->
        <a-modal
            v-model:visible="showReportForm"
            :title="currentPatient ? `New Report for ${currentPatient.name}` : 'None'"
            width="800px"
            :footer="null"
            class="report-modal"
        >
            <!-- New Report Form -->
            <div class="new-report-form">
                <h3>Create New Report</h3>
                <a-form layout="vertical">
                    <a-form-item label="Report Title" required>
                        <a-input
                            v-model:value="reportForm.title"
                            placeholder="Enter report title"
                        />
                    </a-form-item>
                    <a-form-item label="Date" required>
                        <a-date-picker
                            v-model:value="reportForm.date"
                            style="width: 100%"
                            format="YYYY-MM-DD"
                        />
                    </a-form-item>
                    <a-form-item label="Content" required>
                        <a-textarea
                            v-model:value="reportForm.content"
                            :rows="4"
                            placeholder="Enter report content"
                        />
                    </a-form-item>
                    <a-form-item label="Recommendations">
                        <a-textarea
                            v-model:value="reportForm.recommendations"
                            :rows="3"
                            placeholder="Enter recommendations"
                        />
                    </a-form-item>
                    <a-form-item label="Follow-up Date">
                        <a-date-picker
                            v-model:value="reportForm.followUpDate"
                            style="width: 100%"
                            format="YYYY-MM-DD"
                        />
                    </a-form-item>
                    <div class="form-actions">
                        <a-space>
                            <a-button @click="showReportForm = false">
                                Cancel
                            </a-button>
                            <a-button type="primary" @click="saveReport">
                                Save Report
                            </a-button>
                        </a-space>
                    </div>
                </a-form>
            </div>
        </a-modal>
    </div>
</template>

<style scoped>
.report-container {
    padding: 24px;
    background-color: #f8fafc;
    border-radius: 8px;
}

.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.page-header h1 {
    margin: 0;
    color: #2d6596;
}

.header-actions {
    display: flex;
    gap: 16px;
}

.advanced-filters {
    background-color: #fff;
    padding: 16px;
    border-radius: 8px;
    margin-bottom: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.filter-section h4 {
    color: #2d6596;
    margin-bottom: 12px;
}

.report-modal :deep(.ant-modal-content) {
    border-radius: 12px;
    padding: 24px;
}

.report-modal :deep(.ant-modal-header) {
    border-bottom: 2px solid #e4f0f8;
    padding-bottom: 16px;
    margin-bottom: 24px;
}

.report-modal :deep(.ant-modal-title) {
    font-size: 24px;
    color: #2d6596;
    font-weight: 600;
}

.report-list {
    margin-bottom: 32px;
}

.report-content {
    margin-top: 12px;
    padding: 12px;
    background-color: #f8fafc;
    border-radius: 8px;
}

.new-report-form {
    border-top: 2px solid #e4f0f8;
    padding-top: 24px;
}

.new-report-form h3 {
    color: #2d6596;
    margin-bottom: 24px;
}

.form-actions {
    margin-top: 24px;
    text-align: right;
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

:deep(.ant-list-item) {
    padding: 16px;
    border-radius: 8px;
    margin-bottom: 8px;
    background-color: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

:deep(.ant-list-item-meta-title) {
    color: #2d6596;
    font-size: 16px;
    font-weight: 500;
}

:deep(.ant-list-item-meta-description) {
    color: #666;
}

:deep(.ant-btn-link) {
    color: #3376b1;
}

:deep(.ant-btn-link:hover) {
    color: #2d6596;
}
</style>