<script setup>
import { RouterView } from 'vue-router';
import { onMounted, onUnmounted } from 'vue';
import { applyFontSize } from './services/fontSizeService';

// Font size service initialization
onMounted(() => {
  // Get the saved font size
  const savedFontSize = localStorage.getItem('app-font-size');
  if (savedFontSize) {
    applyFontSize(parseInt(savedFontSize));
  }
  
  // Add CSS indicator
  document.documentElement.classList.add('font-size-initialized');
});

onUnmounted(() => {
  // Clear font size observer
  if (window.fontSizeObserver) {
    window.fontSizeObserver.disconnect();
  }
});
</script>

<template>
  <RouterView/>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>