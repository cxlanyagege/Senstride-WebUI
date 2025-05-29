import { ref, watch } from 'vue';

// Global responsive font size variable
const fontSize = ref(1); // Default as 1 (normal size)

// Debounce to limit the frequency of function calls
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
}

// CSS list for font size adjustments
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
  // TODO: Add remaining selectors
];

// Store original font sizes
const originalFontSizes = new Map();

// Scale factor
function calculateScaleFactor(value) {
  const scaleFactors = {
    1: 1.0,    // 1x (default)
    2: 1.1,    // 1.1x
    3: 1.2,    // 1.2x
    4: 1.35,   // 1.35x
    5: 1.5     // 1.5x
  };
  
  return scaleFactors[value] || 1.0;
}

// UID for elements
function generateUniqueKey(element) {
  // Use element selection path
  // TODO: Use enhanced path generation for better uniqueness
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

// Store original font sizes for all elements matching the selectors
function storeOriginalFontSizes() {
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

// Apply font size to all elements matching the selectors
function applyFontSizeToElements(root, scaleFactor) {
  fontSizeSelectors.forEach(selector => {
    try {
      const elements = root.querySelectorAll(selector);
      elements.forEach(el => {
        // Skip to avoid reapplying
        if (el.hasAttribute('data-font-size-applied') && 
            el.getAttribute('data-font-size-applied') === String(scaleFactor)) {
          return;
        }
        
        const key = generateUniqueKey(el);
        let originalSize;
        
        // Get original font size, computing if not cached
        if (originalFontSizes.has(key)) {
          originalSize = originalFontSizes.get(key);
        } else {
          const computedStyle = window.getComputedStyle(el);
          originalSize = parseFloat(computedStyle.fontSize);
          originalFontSizes.set(key, originalSize);
        }
        
        // Apply new font size
        el.style.fontSize = `${originalSize * scaleFactor}px`;
        
        // Label the applied elements
        el.setAttribute('data-font-size-applied', String(scaleFactor));
        el.setAttribute('data-adjusted-font-size', 'true');
        el.style.setProperty('--adjusted-font-size', `${originalSize * scaleFactor}px`);
      });
    } catch (err) {
      console.error(`Font size apply failed (Selector ${selector}): `, err);
    }
  });
}

// Reduce resource usage by debouncing
const debouncedApplyToElements = debounce((root, scaleFactor) => {
  applyFontSizeToElements(root, scaleFactor);
}, 50);

// Apply font size globally
function applyFontSize(value) {
  if (!document || !document.body) {
    console.warn('DOM is not ready, cannot apply font size.');
    return;
  }

  // Double-check if value is a valid number
  if (typeof value !== 'number') {
    console.warn(`Invalid size: ${value}`);
    return;
  }

  const scaleFactor = calculateScaleFactor(value);
  
  // Set global CSS variable for font scaling
  document.documentElement.style.setProperty('--font-scale-factor', scaleFactor);
  
  // Add initialization class to document
  document.documentElement.classList.add('font-size-initialized');
  
  // Label current font size on the document element
  document.documentElement.setAttribute('data-current-font-size', value.toString());
    // Use MutationObserver to listen DOM changes，
  if (!window.fontSizeObserver) {

    // Dynamic process
    window.fontSizeObserver = new MutationObserver(mutations => {
      let hasRelevantChanges = false;
      
      mutations.forEach(mutation => {
        // Process only if nodes are added or attributes change
        if (mutation.addedNodes.length || 
           (mutation.type === 'attributes' && 
            mutation.attributeName === 'class')) {
          hasRelevantChanges = true;
        }
      });
      
      if (hasRelevantChanges) {
        // Use requestAnimationFrame to optimize performance
        window.requestAnimationFrame(() => {
          // Check if the current font size is set
          const currentFontSize = document.documentElement.getAttribute('data-current-font-size');
          if (currentFontSize) {
            // Use corresponding scale factor
            const currentScaleFactor = calculateScaleFactor(parseInt(currentFontSize));
            debouncedApplyToElements(document.body, currentScaleFactor);
          } else {
            debouncedApplyToElements(document.body, scaleFactor);
          }
        });
      }
    });
    
    // Start observing the body for changes
    window.fontSizeObserver.observe(document.body, { 
      childList: true, 
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }
  
  // Real time responding to font size changes when sliding
  if (window.isSliding) {
    // No debounce in when sliding for immediate feedback
    applyFontSizeToElements(document.body, scaleFactor);
  } else {
    // Use debounce in normal cases (when switching tabs, navigating, etc.)
    debouncedApplyToElements(document.body, scaleFactor);
  }
  
  // Save the font size to localStorage
  localStorage.setItem('app-font-size', value);
  
  // Global trigger on font size change
  window.dispatchEvent(new CustomEvent('font-size-changed', { 
    detail: { fontSize: value, scaleFactor } 
  }));
}

// Listen for changes and apply
watch(fontSize, (newValue) => {
  applyFontSize(newValue);
});

// Initialize when the app starts
function initFontSize() {
  // Save original values
  storeOriginalFontSizes();
  
  // Restore last time font size from localStorage
  const savedFontSize = localStorage.getItem('app-font-size');
  if (savedFontSize) {
    fontSize.value = parseInt(savedFontSize);
    applyFontSize(fontSize.value);
  }
  
  // Route change handling
  setTimeout(() => {
    // Make sure Vue router is ready
    if (window.routerInitialized) return;
    
    window.routerInitialized = true;
    
    // Handle history API changes
    window.addEventListener('popstate', () => {
      setTimeout(() => {
        applyFontSize(fontSize.value);
      }, 100);
    });
    
    // Listen for clicks on links to reapply font size
    // This is to ensure that when navigating via links, the font size is reapplied
    // after the new content is loaded
    document.body.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' || e.target.closest('a')) {
        setTimeout(() => {
          applyFontSize(fontSize.value);
        }, 100);
      }
    });
  }, 500);
}

// Font size change handler
function changeFontSize(value) {
  // Set responsive font size
  fontSize.value = value;
  
  // Is using font size slider
  window.isSliding = true;
  
  // Apply real-time in next thread
  Promise.resolve().then(() => {
    applyFontSize(value);
    
    // Reset sliding state after a short delay
    setTimeout(() => {
      window.isSliding = false;
    }, 50);
  });
}

export { 
  fontSize, 
  initFontSize, 
  changeFontSize,
  fontSizeSelectors,
  applyFontSize
};
