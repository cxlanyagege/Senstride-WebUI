<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';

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
const fontSize = ref(1); // Default to (1)

// 字体缩放因子，表示相对于默认字体大小的缩放比例
function calculateScaleFactor(value) {
  // 根据滑块值1-5生成0.8到1.6的缩放比例
  // 当value=1时，缩放比例为1.0（即默认大小）
  const scaleFactors = {
    1: 1.0,    // 默认大小
    2: 1.1,    // 稍大
    3: 1.2,    // 中等
    4: 1.35,    // 大
    5: 1.5     // 最大
  };
  
  return scaleFactors[value] || 1.0;
}

// 获取存储的字体大小设置
onMounted(() => {
  const savedFontSize = localStorage.getItem('app-font-size');
  if (savedFontSize) {
    fontSize.value = parseInt(savedFontSize);
    applyFontSize(fontSize.value);
  }
});

// 监听字体大小变化并应用
watch(fontSize, (newValue) => {
  applyFontSize(newValue);
});

// 应用字体大小调整到根元素
function applyFontSize(value) {
  const scaleFactor = calculateScaleFactor(value);
  document.documentElement.style.setProperty('--font-scale-factor', scaleFactor);
  localStorage.setItem('app-font-size', value);
}

// Font size adjustment function
function onFontSizeChange(value) {
  applyFontSize(value);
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

<style>
/* 全局CSS变量，用于字体大小调整 */
:root {
  --font-scale-factor: 1;
}

/* 应用字体缩放到所有文本元素 */
html {
  font-size: calc(100% * var(--font-scale-factor));
}

/* 应用字体缩放到所有文本元素 */
body {
  font-size: calc(100% * var(--font-scale-factor));
}

/* 强制所有文本元素按比例缩放 */
/* p, span, div, button, input, textarea, label, a, li, td, th, h1, h2, h3, h4, h5, h6{
  font-size: calc(100% * var(--font-scale-factor));
} */

.risk-label, .risk-level {
  font-size: calc(100% * var(--font-scale-factor));
}

/* 确保Ant Design组件的内容也能正确缩放 */
.ant-modal-content, .ant-dropdown-menu, .ant-menu, .ant-popover-inner-content, 
.ant-tooltip-inner, .ant-drawer-body, .ant-typography, .ant-btn, .ant-input, 
.ant-select, .ant-checkbox, .ant-radio-wrapper, .ant-form-item-label, 
.ant-form-item, .ant-table, .ant-tabs-tab {
  font-size: calc(100% * var(--font-scale-factor));
}
</style>