<template>
    <div>
        <div id="bar" style="width: 1000px; height: 400px;"></div>

    </div>
</template>

<script setup>
import * as echarts from 'echarts'
import {ref, onMounted} from 'vue'


onMounted(()=>{
var myChart = echarts.init(document.getElementById('bar'));
var option;

option = {
      title: {
          text: 'Total Number of Instability Events by Environment Type',
          left: 'center'
      },
      legend: {
          orient: 'horizontal',
          left: 'left'
      },
      tooltip: {},
      grid: {
          left: '10%',
          right: '15%',
          bottom: '10%'
      },
      dataset: {
          source: [
          ['product', 'Fall', 'Near-Miss'],
          ['Kitchen', 2, 4],
          ['Bathroom', 2, 6],
          ['Bedroom', 1, 2],
          ['Hallway', 1, 3],
          ['outdoor', 3, 7]
          ]
      },
      xAxis: { type: 'category' },
      yAxis: {},
      // Declare several bar series, each will be mapped
      // to a column of dataset.source by default.
      series: [
        { 
            type: 'bar',
            itemStyle: { color: '#ff0000' }
        }, { 
            type: 'bar',
            itemStyle: { color: '#ff9900' }
        }]
      };

      option && myChart.setOption(option);
})
</script>

<style scoped>

</style>