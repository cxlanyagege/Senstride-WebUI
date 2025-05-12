<script setup>
import { ref } from 'vue';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { 
  BarChartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  MinusOutlined
} from '@ant-design/icons-vue';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Modal visibility control
const showDetailModal = ref(false);
const currentValue = ref(75);
const trendData = [70, 65, 80, 72, 75];

// Chart data for straight walking, API data come in later
const straightWalkingData = {
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
  datasets: [
    {
      label: 'Current',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderColor: '#000',
      data: trendData,
      tension: 0.4
    },
    {
      label: 'Previous',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      borderColor: '#4caf50',
      data: [60, 50, 65, 60, 62],
      tension: 0.4
    }
  ]
};

// Chart options for the small indicator in the card
const miniChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: false,
    }
  },
  scales: {
    y: {
      display: false,
    },
    x: {
      display: false,
    }
  },
  elements: {
    point: {
      radius: 0,
    },
    line: {
      borderWidth: 2,
    }
  }
};

// Chart options for the detailed modal view
const detailedChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      title: {
        display: true,
        text: 'Stability →',
        font: {
          weight: 'bold'
        }
      }
    },
    x: {
      title: {
        display: true,
        text: 'Straight walking →',
        font: {
          weight: 'bold'
        }
      }
    }
  }
};

// Function to open the detailed modal
const openDetailView = () => {
  showDetailModal.value = true;
};

// Calculate trend indicator
const getTrendIndicator = () => {
  const lastValue = trendData[trendData.length - 1];
  const previousValue = trendData[trendData.length - 2];
  
  if (lastValue > previousValue) return 'up';
  if (lastValue < previousValue) return 'down';
  return 'stable';
};

// Calculate risk status
const getRiskStatus = () => {
  const lastValue = trendData[trendData.length - 1];
  
  if (lastValue <= 30) return 'high';
  if (lastValue <= 45) return 'medium';
  return 'low';
};
</script>

<template>
  <div>
    <!-- Summary Card View -->
    <a-card 
      class="mobility-card" 
      :bordered="false"
      bodyStyle="padding: 16px; display: flex; flex-direction: column; height: 100%"
      @click="openDetailView"
    >
      <!-- Card Header -->
      <div class="card-header">
        <div class="card-icon">
          <bar-chart-outlined class="card-icon-svg" />
        </div>
        <div class="card-title">Straight Walking</div>
        <div class="card-time">9:16 PM</div>
      </div>
      <!-- Card Content -->
      <div class="card-content">
        <div class="card-value-container">
          <div class="card-value">{{ currentValue }}<span class="card-unit"></span></div>
          <div class="trend-indicator" :class="getTrendIndicator()">
            <arrow-up-outlined v-if="getTrendIndicator() === 'up'" />
            <arrow-down-outlined v-else-if="getTrendIndicator() === 'down'" />
            <minus-outlined v-else />
          </div>
          <div v-if="getRiskStatus() === 'low'" class="risk-badge">
            No Risk
          </div>
        </div>
        <div class="mini-chart">
          <Line :data="straightWalkingData" :options="miniChartOptions" />
        </div>
      </div>
    </a-card>

    <!-- Detailed Modal View -->
    <a-modal
      v-model:visible="showDetailModal"
      title="Stability - Straight Walking"
      :footer="null"
      width="800px"
    >
      <div class="metric-summary">
        <a-row align="middle" :gutter="16">
          <a-col>
            <a-typography-title :level="4" class="current-value">{{ currentValue }}</a-typography-title>
          </a-col>
          <a-col>
            <div class="trend-analysis">
              <a-typography-text strong class="trend-text">
                {{ getTrendIndicator() === 'up' ? 'Improving' : getTrendIndicator() === 'down' ? 'Declining' : 'Stable' }}
              </a-typography-text>
              <a-typography-text type="secondary" class="trend-percent">
                +{{ Math.abs(currentValue - trendData[trendData.length - 2]).toFixed(1) }}%
                from previous day
              </a-typography-text>
              <a-typography-text v-if="getRiskStatus() === 'low'" type="success" strong>
                Stability score is ok
              </a-typography-text>
            </div>
          </a-col>
        </a-row>
      </div>
      
      <div class="detailed-chart">
        <Line :data="straightWalkingData" :options="detailedChartOptions" />
      </div>
      
      <a-divider />
      
      <a-row class="chart-legend">
        <a-col>
          <div class="legend-item">
            <div class="legend-color" style="background-color: #000;"></div>
            <div class="legend-label">Current</div>
          </div>
        </a-col>
        <a-col :offset="1">
          <div class="legend-item">
            <div class="legend-color" style="background-color: #4caf50;"></div>
            <div class="legend-label">Previous</div>
          </div>
        </a-col>
      </a-row>
      
      <a-row class="info-blocks">
        <a-col :span="24" class="info-block">
          <a-typography-title :level="5">What is Straight Walking Stability?</a-typography-title>
          <a-typography-paragraph>
            This metric measures how stable your gait is when walking on a flat, even surface. Higher values indicate better stability.
          </a-typography-paragraph>
        </a-col>
        <a-col :span="24" class="info-block">
          <a-typography-title :level="5">How it's measured</a-typography-title>
          <a-typography-paragraph>
            Data is collected using sensors that measure body movement, step regularity, and balance while walking.
          </a-typography-paragraph>
        </a-col>
      </a-row>
    </a-modal>
  </div>
</template>

<style scoped>
.mobility-card {
  background-color: #222 !important;
  border-radius: 12px !important;
  color: white;
  cursor: pointer;
  height: 100%;
  transition: transform 0.2s;
}

.mobility-card:hover {
  transform: scale(1.02);
}

:deep(.ant-card-body) {
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.card-icon {
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-icon-svg {
  color: #ff9500;
  font-size: 20px;
}

.card-title {
  font-weight: 500;
  flex-grow: 1;
}

.card-time {
  font-size: 12px;
  color: #999;
}

.card-content {
  display: flex;
  flex-grow: 1;
}

.card-value-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
}

.card-value {
  font-size: 36px;
  font-weight: 600;
}

.card-unit {
  font-size: 16px;
  margin-left: 2px;
}

.trend-indicator {
  font-size: 14px;
  margin-top: 4px;
}

.trend-indicator.up {
  color: #4caf50;
}

.trend-indicator.down {
  color: #f44336;
}

.trend-indicator.stable {
  color: #999;
}

.mini-chart {
  width: 100px;
  height: 40px;
  margin-top: auto;
  margin-bottom: auto;
}

/* Modal content styling */
.metric-summary {
  margin-bottom: 24px;
  display: flex;
  align-items: center;
}

.current-value {
  font-size: 48px !important;
  font-weight: 600 !important;
  margin-bottom: 0 !important;
  margin-right: 16px !important;
}

.trend-text {
  display: block;
  margin-bottom: 2px;
}

.trend-percent {
  display: block;
  margin-bottom: 2px;
}

/* .risk-alert-text {
  color: #f44336;
  font-weight: 500;
  margin-top: 2px;
} */

.risk-badge {
  margin-top: 8px;
  background-color: #357b39;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  display: inline-block;
}

/* Override Ant Design's default typography spacing */
:deep(.ant-typography) {
  margin-bottom: 0 !important;
}

:deep(.ant-typography + .ant-typography) {
  margin-top: 2px !important;
}

.info-block {
  margin-bottom: 12px;
}

:deep(.ant-typography.ant-typography-h5) {
  margin-bottom: 4px !important;
}

.detailed-chart {
  height: 350px;
  margin-bottom: 24px;
}

.chart-legend {
  margin-bottom: 24px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}
</style>