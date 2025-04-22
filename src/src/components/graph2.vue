<script setup>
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

// Chart data for uneven ground, API data come in later
const unevenGroundData = {
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
  datasets: [
    {
      label: 'Current',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderColor: '#000',
      data: [60, 62, 58, 40, 30],
      tension: 0.4
    },
    {
      label: 'Previous',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      borderColor: '#4caf50',
      data: [70, 65, 68, 45, 40],
      tension: 0.4
    },
    {
      label: 'Risk',
      backgroundColor: 'rgba(255, 152, 0, 0.1)',
      borderColor: '#ff9800',
      data: [null, null, null, 30, 20],
      tension: 0.4
    }
  ]
};

// Chart options
const chartOptions = {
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
        text: 'Uneven ground →',
        font: {
          weight: 'bold'
        }
      }
    }
  }
};
</script>

<template>
    <div class="chart-container">
        <Line :data="unevenGroundData" :options="chartOptions" />
    </div>
</template>
  
<style scoped>
.chart-container {
  position: relative;
  height: 230px;
}
</style>