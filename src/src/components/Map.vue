<style>

</style>
<template>
    <div class="d-flex justify-content-center align-items-center" style="height: 100vh">
    <canvas ref="canvas" width="500" height="700" style="border: 2px solid #ccc;">

    </canvas>
    </div>

</template>
<script scoped>

import events from '@/data/events.json';

export default {

  name: 'Map',
  mounted() {
    this.drawEvents();
  },
  methods: {
    drawEvents() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');

      events.forEach(event => {
        const { x, y, type } = event;
        let color = 'rgba(255, 0, 0, 0.5)'; // default red for "miss"

        if (type === 'near miss') {
          color = 'rgba(255, 165, 0, 0.5)'; // orange
        }

        ctx.beginPath();
        ctx.arc(x, canvas.height - y, 20, 0, Math.PI * 2); // flip Y axis
        ctx.fillStyle = color;
        ctx.fill();
      });
    }
  }
};

</script>