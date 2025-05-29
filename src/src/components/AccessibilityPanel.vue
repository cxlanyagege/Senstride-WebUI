<script setup>
import { fontSize, changeFontSize } from '../services/fontSizeService';

// Define props, including visible property to control panel display
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});

// Define emits, used to update the visible value in parent component
const emit = defineEmits(['update:visible']);

// Font size adjustment function
function onFontSizeChange(value) {
  changeFontSize(value);
}
</script>

<template>
  <transition name="fade">
    <div v-if="visible" class="accessibility-panel">
      <h3>Theme</h3>
      <div class="theme-controls">
        <button class="theme-button light-theme">
          <img src="../assets/sun.svg" alt="Light theme" class="theme-icon">
          <span>Light</span>
        </button>
        <button class="theme-button dark-theme">
          <img src="../assets/moon.svg" alt="Dark theme" class="theme-icon">
          <span>Dark</span>
        </button>
      </div>
      
      <h3>Font Size</h3>
      <div class="font-size-controls">
        <span class="slider-label">A</span>
        <a-slider 
          v-model:value="fontSize" 
          :min="1" 
          :max="5" 
          :step="1"
          @change="onFontSizeChange" 
          @update:value="onFontSizeChange"
          @input="onFontSizeChange"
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
  bottom: 70px;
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

.theme-controls {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.theme-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 15px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f5f5f5;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-button:hover {
  background-color: #e9e9e9;
  border-color: #d0d0d0;
}

.theme-button.light-theme {
  background-color: #ffffff;
}

.theme-button.dark-theme {
  background-color: #f0f0f0;
}

.theme-icon {
  width: 20px;
  height: 20px;
  margin-right: 8px;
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

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.theme-controls {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.theme-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 15px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f5f5f5;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-button:hover {
  background-color: #e9e9e9;
  border-color: #d0d0d0;
}

.theme-button.light-theme {
  background-color: #f0f0f0;
}

.theme-button.dark-theme {
  background-color: #ffffff;
}

.theme-icon {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}
</style>

<style>
:root {
  --font-scale-factor: 1;
}
</style>