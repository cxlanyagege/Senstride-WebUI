<!-- SimpleInstabilityEventsChart.vue -->
<template>
    <div class="chart-card">
        <div id="incidents-chart" ref="chartEl" class="chart-container"></div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const chartEl = ref(null);

onMounted(() => {
    const myChart = echarts.init(chartEl.value);

    const option = {
        title: {
            text: 'Total Number of Instability Events by Environment Type',
            left: 'center',
            textStyle: {
                fontSize: 16,
                fontWeight: 'normal'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: function (params) {
                const environment = params[0].name;
                let result = `Environment: ${environment}<br/>`;
                params.forEach(param => {
                    const label = param.seriesName === 'Falls' ? 'Falls' : 'Near Misses';
                    result += `${label}: ${param.value} events<br/>`;
                });
                return result;
            }
        },
        legend: {
            data: ['Falls', 'Near Misses'],
            orient: 'horizontal',
            bottom: 0
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            top: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Straight Walking', 'Uneven Ground', 'Wet Environment', 'Stair Climbing'],
            axisLabel: {
                interval: 0,
                rotate: 30
            }
        },
        yAxis: {
            type: 'value',
            name: 'Number of Events'
        },
        series: [
            {
                name: 'Falls',
                type: 'bar',
                data: [1, 2, 2, 3],
                itemStyle: {
                    color: '#ff5252',
                    borderRadius: [4, 4, 0, 0]
                }
            },
            {
                name: 'Near Misses',
                type: 'bar',
                data: [2, 4, 6, 7],
                itemStyle: {
                    color: '#ffa726',
                    borderRadius: [4, 4, 0, 0]
                }
            }
        ]
    };

    myChart.setOption(option);

    // Handle window resize
    window.addEventListener('resize', () => {
        myChart.resize();
    });
});
</script>

<style scoped>
.chart-card {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 16px;
    margin-bottom: 20px;
}

.chart-title {
    font-size: 18px;
    font-weight: 500;
    color: #333;
    margin-bottom: 16px;
}

.chart-container {
    height: 350px;
    width: 100%;
}
</style>