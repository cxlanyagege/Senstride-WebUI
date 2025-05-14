<script setup>
import { ref, computed, watch } from 'vue';
import { Line, Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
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
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const showDetailModal = ref(false);
const filterOptions = ['Time of Day', 'Day', 'Week', 'Month'];
const selectedFilter = ref('Time of Day');

const timeOfDayData = [null, 70, 72, null, 45, 50, 33, null]; // nulls for gaps
const weekData = [72, 74, 70, 75];
const monthData = [70, 72, 74, 73, 75, 76];
const dayData = [{ x: 'Day 1', low: 50, high: 85 }, 
{ x: 'Day 2', low: 60, high: 77 }, 
{ x: 'Day 3', low: 50, high: 80 },  
{ x: 'Day 4', low: 55, high: 85 }, 
{ x: 'Day 5', low: 33, high: 72 }]

// Sample data for each view
const dataByFilter = {
  'Time of Day': {
    labels: ['12AM', '3AM', '6AM', '9AM', '12PM', '3PM', '6pM', '9PM'],
    datasets: [
      {
        label: 'Stability',
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        data: timeOfDayData,
        pointBackgroundColor: timeOfDayData.map((v, i) => v === null ? 'transparent' : getStabilityColor(getStabilityLevel(v))),
        pointBorderColor: timeOfDayData.map((v, i) => v === null ? 'transparent' : getStabilityColor(getStabilityLevel(v))),
        pointRadius: 5,
        pointHoverRadius: 6,
        tension: 0.4,
        fill: false,
        segment: {
          borderColor: ctx => {
            // Color the line segment based on the data point's stability level
            const i = ctx.p1DataIndex; // Index of the second point in the segment
            if (i > 0 && timeOfDayData[i] !== null) {
              return getStabilityColor(getStabilityLevel(timeOfDayData[i]));
            }
            return '#000'; // Default color
          },
          borderWidth: 3
        }
      }
    ]
  },
  'Day': {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
    datasets: [
      {
        label: 'Range',
        borderColor: 'rgba(0,0,0,0)', // No border
        backgroundColor: 'rgba(0,0,0,0)', // No fill
        borderWidth: 2,
        data: dayData,
        // No line between points
        showLine: false,
        pointRadius: 0,       // No points
        // Custom drawing function
        segment: {
          borderColor: '#ff9800',
          borderWidth: 8
        },
        pointStyle: false
        }
    ]
  },
  'Week': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Average Stability',
        backgroundColor: weekData.map(v => getStabilityColor(getStabilityLevel(v))),
        borderColor: '#000',
        data: weekData,
        tension: 0.4
      }
    ]
  },
  'Month': {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Average Stability',
        backgroundColor: monthData.map(v => getStabilityColor(getStabilityLevel(v))),
        borderColor: '#000',
        data: monthData,
        tension: 0.4
      }
    ]
  }
};

// default is always showing the time of day latest value on the modal card
const trendData = dataByFilter['Time of Day'].datasets[0].data;
const nonNulls = trendData.filter(v => v !== null);
const currentValue = ref(nonNulls[nonNulls.length - 1]);
const previousValue = ref(nonNulls[nonNulls.length - 2]);

const chartTypeByFilter = {
  'Time of Day': 'line',
  'Day': 'bar',
  'Week': 'bar',
  'Month': 'bar',
};

const chartData = computed(() => dataByFilter[selectedFilter.value]);
const chartType = computed(() => chartTypeByFilter[selectedFilter.value]);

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
      borderWidth: 1,
    }
  }
};

// Chart options for the detailed modal view
const detailedChartOptions = computed(() => {
  // Common options for all chart types
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
        position: 'top',
      }
    },
    scales: {
      y: {
        title: {
          display: true,
          text: 'Stability →',
          font: { weight: 'bold' }
        },
        min: 0,
        max: 100
      },
      x: {
        title: {
          display: true,
          text: selectedFilter.value === 'Time of Day' ? 'Time of Day →' : selectedFilter.value + ' →',
          font: { weight: 'bold' }
        }
      }
    }
  };
  
  // Add chart-specific options based on filter
  if (selectedFilter.value === 'Day') {
    return {
      ...commonOptions,
      parsing: {
        xAxisKey: 'x',
        yAxisKey: 'high'
      },
      elements: {
        point: {
          radius: 0
        }
      },
      plugins: {
        ...commonOptions.plugins,
        tooltip: {
          enabled: true,
          callbacks: {
            title: (context) => context[0].raw.x,
            label: (context) => {
              const { low, high } = context.raw;
              return `Range: ${low} - ${high}`;
            }
          }
        }
      }
    };
  }

  if (selectedFilter.value === 'Week') {
    return {
      ...commonOptions,
      scales: {
        ...commonOptions.scales,
        x: {
          ...commonOptions.scales.x,
          barPercentage: 0.4,
          categoryPercentage: 0.6,
        }
      }
    }
  }
  // Return default options for other chart types
  return commonOptions;
});

const rangebarPlugin = {
  id: 'rangebars',
  beforeDatasetsDraw(chart) {
    const {ctx, data, scales} = chart;
    const dataset = data.datasets[0];
    const {x, y} = scales;
    ctx.save();
    ctx.lineWidth = 8;
    dataset.data.forEach((point) => {
      const xPos = x.getPixelForValue(point.x);

      // Define thresholds
      const t1 = 35;
      const t2 = 60;

      // Clamp segment ends to the bar's range
      const segs = [
        { from: point.low, to: Math.min(point.high, t1), color: '#d32f2f' },      // risky
        { from: Math.max(point.low, t1), to: Math.min(point.high, t2), color: '#1976d2' }, // medium
        { from: Math.max(point.low, t2), to: point.high, color: '#eca308' }           // high
      ];

      segs.forEach(seg => {
        if (seg.from < seg.to) {
          ctx.strokeStyle = seg.color;
          ctx.beginPath();
          ctx.moveTo(xPos, y.getPixelForValue(seg.from));
          ctx.lineTo(xPos, y.getPixelForValue(seg.to));
          ctx.stroke();
        }
      });
    });
    ctx.restore();
  }
};

const dataRange = computed(() => {
  let graphData = dataByFilter[selectedFilter.value].datasets[0].data
  if (selectedFilter.value === 'Day') { // only day has data range needed
    const dataset = graphData[graphData.length - 1]
    const min = dataset.low;
    const max = dataset.high;
    return `${min} - ${max}`;
  } else {
    const dataset = graphData.filter(val => val !== null);
    const min = Math.min(...dataset);
    const max = Math.max(...dataset);
    return `${min} - ${max}`;
  }
});

const date = computed(() => {
  if (selectedFilter.value === 'Time of Day') {
    return 'Today'
  } else if (selectedFilter.value === 'Day') {
    return 'Thu, May 28, 2025'
  } else if (selectedFilter.value === 'Week') {
    return 'May 8-14, 2025'
  } else {
    return 'Apr 14 - May 14, 2025'
  }
})

function getStabilityColor(stability) {
  if (stability === 'high') return '#eca308';
  if (stability === 'medium') return '#1976d2';
  if (stability === 'risky') return '#d32f2f';
  return '#222';
};

// Calculate risk status
function getStabilityLevel(stability) {
  // const lastValue = trendData[trendData.length - 1];

  if (stability <= 35) return 'risky';
  if (stability <= 60) return 'medium';
  return 'high';
};

// Function to open the detailed modal
const openDetailView = () => {
  selectedFilter.value = 'Time of Day';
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
        <div class="card-title">Uneven Ground</div>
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
          <div v-if="getStabilityLevel(currentValue) === 'risky'" class="risky-stability-badge"> High Risk of Falling </div>
          <div v-else-if="getStabilityLevel(currentValue) === 'medium'" class="medium-stability-badge"> Good Stability </div>
          <div v-else class="risky-stability-badge"> No Risk of falling at all! </div>
        </div>
        <div class="mini-chart">
          <Line :data="dataByFilter['Time of Day']" :options="miniChartOptions" />
        </div>
      </div>
    </a-card>

    <!-- Detailed Modal View -->
    <a-modal
      v-model:visible="showDetailModal"
      title="Stability - Uneven Ground"
      :footer="null"
      width="800px"
      :bodyStyle="{ padding: '24px 32px' }"
    >
      <div style="width: 100%; max-width: 700px; margin-bottom: 16px;">
        <a-row align="middle" :gutter="[32,16]">
          <a-col>
            <a-typography-title :level="5"> Latest: 8:00 PM</a-typography-title>
            <a-typography-title 
              class="current-value" 
              :style="{ color: getStabilityColor(getStabilityLevel(currentValue)) }">
              {{ currentValue }}
            </a-typography-title>
          </a-col>
          <a-col>
            <div class="trend-analysis">
              <a-typography-text strong class="trend-text">
                {{ getTrendIndicator() === 'up' ? 'Improving' : getTrendIndicator() === 'down' ? 'Declining' : 'Stable' }}
              </a-typography-text>
              <a-typography-text type="secondary" class="trend-text">
                Stability score
                {{ (currentValue - previousValue).toFixed(1) }}%
                from previous measurement
              </a-typography-text>
              <a-typography-text v-if="getStabilityLevel(currentValue) === 'risky'" type="danger" strong>
                Below recommended threshold
              </a-typography-text>
              <a-typography-text v-else-if="getStabilityLevel(currentValue) === 'medium'" :style="{color: '#1976d2'}" strong>
                Stability is ok
              </a-typography-text>
              <a-typography-text v-else :style="{color: '#222'}" strong>
                Keep up with the status!
              </a-typography-text>
            </div>
          </a-col>
          <a-col class="right-aligned-column">
            <a-typography-text :level="5" class="trend-text"> RANGE </a-typography-text>
            <a-typography-title :level="3" class="trend-text"> {{ dataRange }} </a-typography-title>
            <a-typography-text :level="5" class="trend-text"> {{ date }} </a-typography-text>
          </a-col>
        </a-row>
      </div>
      
      <!-- Filter Control in Modal -->
      <a-segmented
        :options="filterOptions"
        v-model:value="selectedFilter"
        block
        style="margin-bottom: 16px; width: 100%; max-width: 700px;"
      />

      <!-- Chart Details -->
      <div class="detailed-chart">
        <component 
          :is="chartType === 'bar' ? Bar : Line" 
          :data="chartData" 
          :options="detailedChartOptions" 
          :plugins="selectedFilter === 'Day' ? [rangebarPlugin] : []"
        />
      </div>
      
      <!-- Risk Legend -->
      <div class="risk-legend">
        <span class="legend-item"><span class="legend-color high"></span> High</span>
        <span class="legend-item"><span class="legend-color medium"></span> Medium</span>
        <span class="legend-item"><span class="legend-color risky"></span> Risky</span>
      </div>
      
      <!-- Explanation, quick summary, recommendations -->
      <a-row>
        <a-col :span="24" class="info-block">
          <a-typography-title :level="3">What is Uneven Ground Stability?</a-typography-title>
          <a-typography-paragraph>
            This metric measures how well you maintain balance when walking on uneven surfaces like gravel, grass, or irregular terrain. A declining score may indicate increasing difficulty navigating challenging surfaces.
          </a-typography-paragraph>
        </a-col>
        <a-col :span="24" class="info-block">
          <a-typography-title :level="3">Recommendations</a-typography-title>
          <a-typography-paragraph>
            Your stability on uneven ground has declined significantly. Consider physical therapy exercises to improve balance and stability.
          </a-typography-paragraph>
        </a-col>
      </a-row>
    </a-modal>
  </div>
</template>
  
<style scoped>
.mobility-card {
  background-color: #2d6596 !important;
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
  width: 120px;
  height: 50px;
  margin-top: auto;
  margin-bottom: auto;
}

/* Modal content styling */
:deep(.ant-modal-body) {
  padding: 24px 32px;
}

:deep(.ant-modal-header) {
  padding: 16px 32px;
}

:deep(.ant-modal-title) {
  font-size: 18px;
  font-weight: 500;
}

.current-value {
  font-size: 48px !important;
  font-weight: 600 !important;
  margin-bottom: 0 !important;
  margin-left: 24px !important;
}

.trend-text {
  display: block;
  margin-bottom: 2px;
}

.high-stability-badge {
  margin-top: 8px;
  background-color: #357b39;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  display: inline-block;
}

.medium-stability-badge {
  margin-top: 8px;
  background-color: #f3b014;
  color: rgb(4, 0, 0);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  display: inline-block;
}

.risky-stability-badge {
  margin-top: 8px;
  background-color: #f44336;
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
  margin-bottom: 20px;
}

:deep(.ant-typography.ant-typography-h5) {
  margin-bottom: 4px !important;
}

.detailed-chart {
  height: 350px;
  margin-bottom: 32px;
}

.chart-legend {
  margin-bottom: 32px;
}

.right-aligned-column {
  margin-left: auto;
  text-align: right;
}

.risk-legend {
  display: flex;
  gap: 24px;
  margin-top: 8px;
  margin-bottom: 16px;
  font-size: 16px;
  align-items: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}
.legend-color {
  display: inline-block;
  width: 18px;
  height: 12px;
  border-radius: 3px;
  margin-right: 4px;
}
.legend-color.high {
  background: #eca308;
}
.legend-color.medium {
  background: #1976d2;
}
.legend-color.risky {
  background: #d32f2f;
}
</style>