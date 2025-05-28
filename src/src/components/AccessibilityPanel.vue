<script setup>
import { ref } from 'vue';

// Define props, including visible property to control panel display
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});

// Define emits, used to update the visible value in parent component
const emit = defineEmits(['update:visible']);

// Font size adjustment value (1-5 scale)
const fontSize = ref(3); // Default to medium size (3)

// Font size adjustment function (currently no actual functionality)
function onFontSizeChange(value) {
  console.log(`Font size adjusted to: ${value}`);
  // Actual font size adjustment functionality can be added here
}
</script>

<template>
  <transition name="fade">
    <div v-if="visible" class="accessibility-panel">
      <h3>Font Size</h3>
      <div class="font-size-controls">
        <span class="slider-label">A</span>
        <a-slider 
          v-model:value="fontSize" 
          :min="1" 
          :max="5" 
          :step="1"
          @change="onFontSizeChange" 
          class="font-size-slider" 
        />
        <span class="slider-label large">A</span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.accessibility-panel {
  padding: 15px;
  background-color: #ffffff;
  border-top: 1px solid #e9e9e9;
  position: absolute;
  bottom: 70px; /* Position just above the bottom buttons */
  left: 0;
  right: 0;
  z-index: 10;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
}

h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  text-align: center;
}

.font-size-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
}

.font-size-slider {
  flex: 1;
  margin: 0 10px;
}

.slider-label {
  font-size: 14px;
  color: #666;
}

.slider-label.large {
  font-size: 18px;
  font-weight: bold;
}

/* Fade in/out animation */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>