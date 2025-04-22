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

// Chart data for straight walking, API data come in later
const straightWalkingData = {
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
  datasets: [
    {
      label: 'Current',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderColor: '#000',
      data: [70, 65, 80, 72, 75],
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
        text: 'Straight walking →',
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
        <Line :data="straightWalkingData" :options="chartOptions" />
    </div>
</template>

<style scoped>
.chart-container {
  position: relative;
  height: 230px;
}
</style>