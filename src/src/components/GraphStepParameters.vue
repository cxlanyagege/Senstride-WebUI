<template>
  <div>
    <div id="line" style="width: 1000px; height: 400px;"></div>
  </div>
</template>

<script setup>
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'

onMounted(() => {
  var myChart = echarts.init(document.getElementById('line'));
  
  // Generate some sample data with appropriate ranges
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Sample data for step length (cm)
  const stepLengthData = [65, 68, 64, 70, 67, 63, 69];
  
  // Sample data for step time (seconds)
  const stepTimeData = [0.48, 0.52, 0.49, 0.47, 0.51, 0.53, 0.5];

  var option = {
    title: {
      text: 'Step Length and Step Time',
      left: 'center',
      textStyle: {
        fontSize: 18
      }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      },
      formatter: function(params) {
        let tooltip = params[0].name + '<br/>';
        
        params.forEach(param => {
          let value = param.value;
          let unit = param.seriesName === 'Step Length' ? ' cm' : ' s';
          tooltip += param.marker + ' ' + param.seriesName + ': ' + value + unit + '<br/>';
        });
        
        return tooltip;
      }
    },
    legend: {
      data: ['Step Length', 'Step Time'],
      top: 30
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    toolbox: {
      feature: {
        saveAsImage: {},
        dataZoom: {
          yAxisIndex: 'none'
        },
        restore: {}
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: days,
      name: 'Day of Week',
      nameLocation: 'middle',
      nameGap: 30
    },
    yAxis: [
      {
        type: 'value',
        name: 'Step Length (cm)',
        position: 'left',
        axisLine: {
          show: true,
          lineStyle: {
            color: '#5470C6'
          }
        },
        axisLabel: {
          formatter: '{value} cm'
        },
        min: 50,
        max: 80
      },
      {
        type: 'value',
        name: 'Step Time (s)',
        position: 'right',
        axisLine: {
          show: true,
          lineStyle: {
            color: '#91CC75'
          }
        },
        axisLabel: {
          formatter: '{value} s'
        },
        min: 0.4,
        max: 0.6
      }
    ],
    series: [
      {
        name: 'Step Length',
        type: 'line',
        yAxisIndex: 0,
        data: stepLengthData,
        symbolSize: 8,
        lineStyle: {
          width: 3
        },
        itemStyle: {
          color: '#5470C6'
        },
        emphasis: {
          focus: 'series'
        }
      },
      {
        name: 'Step Time',
        type: 'line',
        yAxisIndex: 1,
        data: stepTimeData,
        symbolSize: 8,
        lineStyle: {
          width: 3
        },
        itemStyle: {
          color: '#91CC75'
        },
        emphasis: {
          focus: 'series'
        }
      }
    ]
  };

  myChart.setOption(option);
  
  // Make chart responsive
  window.addEventListener('resize', () => {
    myChart.resize();
  });
})
</script>

<style scoped>

</style>