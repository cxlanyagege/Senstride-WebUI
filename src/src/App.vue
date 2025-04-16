<script>
import totalEvents from './components/ChartTotalEvents.vue'
import graph3 from './components/graph3.vue'
import graph4 from './components/graph4.vue'

export default {
  name: 'App',
  components: {
    totalEvents,
    graph3,
    graph4
  }
}

</script>

<template>
  <totalEvents />
  <graph3 />
  <graph4 />

</template>

<style>

</style>