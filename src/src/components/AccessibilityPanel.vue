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

// 需要调整字体大小的选择器列表
const fontSizeSelectors = [
  'h2', 'h3', 'h4', 'label', 'p',
  '.username', '.fullname', '.desc', '.most', '.question-number', '.question-text',
  '.risk-label', '.risk-level', '.score', '.trend', '.option-item', 
  '.ant-menu', '.ant-list-item-meta-description', '.ant-notification-notice-with-icon',
  '.ant-notification-notice-message', '.ant-notification-notice-description',
  '.ant-typography', '.ant-modal-title', '.ant-modal-body', '.ant-modal-footer', '.ant-table-cell', 
  '.card-title', '.card-time', '.card-value', '.alert-content',
  '.risky-stability-badge', '.medium-stability-badge', '.high-stability-badge',
  '.trend-indicator', 
  // 添加其他需要调整的元素选择器
];

// 存储元素原始字体大小的 Map
const originalFontSizes = new Map();

// 字体缩放因子，表示相对于默认字体大小的缩放比例
function calculateScaleFactor(value) {
  const scaleFactors = {
    1: 1.0,    // 默认大小
    2: 1.1,    // 稍大
    3: 1.2,    // 中等
    4: 1.35,   // 大
    5: 1.5     // 最大
  };
  
  return scaleFactors[value] || 1.0;
}

// 获取存储的字体大小设置并应用
onMounted(() => {
  // 保存原始字体大小
  storeOriginalFontSizes();
  
  // 恢复用户设置
  const savedFontSize = localStorage.getItem('app-font-size');
  if (savedFontSize) {
    fontSize.value = parseInt(savedFontSize);
    applyFontSize(fontSize.value);
  }
});

// 存储页面上关键元素的原始字体大小
function storeOriginalFontSizes() {
  // 使用全局定义的选择器列表
  
  // 存储每个元素的原始字体大小
  fontSizeSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      const key = generateUniqueKey(el);
      if (!originalFontSizes.has(key)) {
        const computedStyle = window.getComputedStyle(el);
        originalFontSizes.set(key, parseFloat(computedStyle.fontSize));
      }
    });
  });
}

// 为元素生成唯一键，用于在 Map 中存储
function generateUniqueKey(element) {
  // 使用元素的选择器路径作为键
  // 这是一个简化实现，实际使用可能需要更复杂的唯一性保证
  const path = [];
  let current = element;
  
  while (current && current !== document.body) {
    let selector = current.tagName.toLowerCase();
    if (current.id) {
      selector += `#${current.id}`;
    } else if (current.className) {
      selector += `.${current.className.split(' ').join('.')}`;
    }
    path.unshift(selector);
    current = current.parentElement;
  }
  
  return path.join(' > ');
}

// 监听字体大小变化并应用
watch(fontSize, (newValue) => {
  applyFontSize(newValue);
});

// 使用 JS 应用字体大小调整
function applyFontSize(value) {
  const scaleFactor = calculateScaleFactor(value);
  
  // 使用 MutationObserver 来监听 DOM 变化，处理动态添加的元素
  if (!window.fontSizeObserver) {
    window.fontSizeObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.addedNodes.length) {
          // 新节点添加，为它们应用字体大小
          applyFontSizeToElements(document.body, scaleFactor);
        }
      });
    });
    
    // 开始观察 DOM 变化
    window.fontSizeObserver.observe(document.body, { 
      childList: true, 
      subtree: true 
    });
  }
  
  // 应用字体大小到所有现有元素
  applyFontSizeToElements(document.body, scaleFactor);
  
  // 保存用户设置
  localStorage.setItem('app-font-size', value);
}

// 为元素及其子元素应用字体大小缩放
function applyFontSizeToElements(root, scaleFactor) {
  // 使用全局定义的选择器列表
  
  fontSizeSelectors.forEach(selector => {
    root.querySelectorAll(selector).forEach(el => {
      const key = generateUniqueKey(el);
      let originalSize;
      
      // 获取原始大小，如果没有存储过则计算并存储
      if (originalFontSizes.has(key)) {
        originalSize = originalFontSizes.get(key);
      } else {
        const computedStyle = window.getComputedStyle(el);
        originalSize = parseFloat(computedStyle.fontSize);
        originalFontSizes.set(key, originalSize);
      }
      
      // 应用缩放后的字体大小
      el.style.fontSize = `${originalSize * scaleFactor}px`;
    });
  });
}

// Font size adjustment function
function onFontSizeChange(value) {
  applyFontSize(value);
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

/* 主题切换按钮样式 */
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
</style>

<style>
/* 全局CSS变量，用于字体大小调整 */
:root {
  --font-scale-factor: 1;
}
</style>