<script>
import totalEvents from './components/GraphTotalEvents.vue'
import stepParameters from './components/GraphStepParameters.vue'
import graph3 from './components/graph3.vue'
import graph4 from './components/graph4.vue'

export default {
  name: 'App',
  components: {
    totalEvents,
    stepParameters,
    graph3,
    graph4
  }
}

</script>

<template>
  <totalEvents />
  <stepParameters />
  <graph3 />
  <graph4 />

</template>

<style>

</style>