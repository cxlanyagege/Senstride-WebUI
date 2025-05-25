<template>
  <div class="map-container">
    <div class="box">
      <select v-model="currentFloor">
        <option value="ground" selected>Ground Floor</option>
        <option value="level1">Level 1</option>
        <option value="level2">Level 2</option>
      </select>
    </div>
    <LMap
      :zoom="0"
      :center="[333, 500]"
      :crs="crs"
      :min-zoom="-1"
      :max-zoom="4"
      style="height: 85vh; width: 100%;"
    >
      <l-image-overlay
        v-if="currentFloor === 'ground'"
        :key="'ground'"
        :url="mapImageG"
        :bounds="imageBound"
      />
      <l-image-overlay
        v-else-if="currentFloor === 'level1'"
        :key="'level1'"
        :url="mapImageF1"
        :bounds="imageBound"
      />
      <l-image-overlay
        v-else
        :key="'level2'"
        :url="mapImageF2"
        :bounds="imageBound"
      />

      <l-circle-marker 
        v-for="(event, i) in currEvents"
        :key="i"
        :lat-lng="[event.y, event.x]"
        :radius="10"
        :color="event.type === 'miss' ? 'red' : 'orange'"
        :fill-opacity="0.5"
        @ready="setupMarkerEvents(event, $event)"
        @click="openModalPopup(event)"
      />
    </LMap>
    <div 
      v-if="showPopup" 
      class="popup-overlay"
      @click="closeModalPopup"
    >
      <div 
        class="popup-content"
        @click.stop
      >
        <button 
          class="close-button"
          @click="closeModalPopup"
        >
          ×
        </button>
        
        <div v-if="selectedEvent" class="event-details">
          <h3>Event Details</h3>
          
          <!-- Event Information -->
          <div class="event-info">
            <p><strong>Time:</strong> {{ selectedEvent.time || 'N/A' }}</p>
            <p><strong>Person:</strong> {{ selectedEvent.person || 'N/A' }}</p>
            <p><strong>Type:</strong> {{ selectedEvent.type }}</p>
          </div>

          <!-- Event Image -->
          <div v-if="selectedEvent.imageUrl" class="event-image">
            <img 
              :src="selectedEvent.imageUrl" 
              :alt="selectedEvent.description || 'Event image'"
              @error="handleImageError"
              @load="handleImageLoad"
            />
            <div v-if="imageLoading" class="image-loading">Loading image...</div>
            <div v-if="imageError" class="image-error">Failed to load image</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { LMap, LImageOverlay, LCircleMarker } from "@vue-leaflet/vue-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import events from "@/data/events.json";
import mapImageG from "@/assets/mapdemo3.png";
import mapImageF1 from "@/assets/mapdemo2.png";
import mapImageF2 from "@/assets/mapdemp.png";

const currentFloor = ref('ground');
const currEvents = computed(() =>
  events.filter(e => e.floor === currentFloor.value)
);

export default {
  components: {
    LMap,
    LImageOverlay,
    LCircleMarker,
  },
  data() {
    return {
      mapImageG,
      mapImageF1,
      mapImageF2,
      imageBound: [[0, 0], [667, 1000]],
      crs: L.CRS.Simple,
      currentFloor,
      currEvents,
      showPopup: false,
      selectedEvent: null,
      imageLoading: false,
      imageError: false
    };
  },
  methods: {

    setupMarkerEvents(event, markerRef) {
      const marker = markerRef.leafletObject || markerRef;
      
      if (!marker || !marker.bindPopup) {
        this.$nextTick(() => {
          setTimeout(() => {
            this.setupMarkerEvents(event, markerRef);
          }, 100);
        });
        return;
      }
      
      // Create popup content for hover
      const popupContent = `
        <div style="font-family: Arial, sans-serif; font-size: 14px;">
          <div><strong>Time:</strong> ${event.time || 'N/A'}</div>
          <div><strong>Person:</strong> ${event.person || 'N/A'}</div>
        </div>
      `;
      
      marker.bindPopup(popupContent, {
        closeButton: false,
        autoClose: true,
        className: 'custom-popup'
      });
      
      marker.on('mouseover', function(ev) {
        ev.target.openPopup();
      });
      
      marker.on('mouseout', function(ev) {
        ev.target.closePopup();
      });
      
      // Create a more detailed pop up window
      marker.on('click', () => {
        this.openModalPopup(event);
      });
    },

    openModalPopup(event) {
      console.log("clicked");
      this.selectedEvent = event;
      this.showPopup = true;
      this.imageLoading = !!event.imageUrl; // Adjust property name as needed
      this.imageError = false;

      document.body.style.overflow = 'hidden';
    },
    
    closeModalPopup() {
      this.showPopup = false;
      this.selectedEvent = null;
      this.imageLoading = false;
      this.imageError = false;
      
      document.body.style.overflow = '';
    },
    
    handleImageLoad() {
      this.imageLoading = false;
      this.imageError = false;
    },
    
    handleImageError() {
      this.imageLoading = false;
      this.imageError = true;
    }
  },

  mounted() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.showPopup) {
        this.closeModalPopup();
      }
    });
  }
};
</script>

<style scoped>
html, body, #app {
  height: 100%;
  margin: 0;
}

.map-container {
  position: relative;
  height: 100%;
}

.box {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1000;
  margin-top: 8vh;
}

.box select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-color: #042f56;
  color: white;
  padding: 8px 24px 8px 12px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="white" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px;
}

.box select:focus {
  outline: none;
}

.custom-popup .leaflet-popup-content-wrapper {
  background-color: rgba(0, 0, 0, 0.8);
  border-radius: 4px;
  color: white;
}

.custom-popup .leaflet-popup-tip {
  background-color: rgba(0, 0, 0, 0.8);
}
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popup-content {
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  max-height: 80vh;
  width: 90%;
  position: relative;
  overflow-y: auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.close-button {
  position: absolute;
  top: 12px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.close-button:hover {
  background-color: #f0f0f0;
  color: #333;
}

.event-details h3 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 1.5rem;
}

.event-info {
  margin-bottom: 20px;
}

.event-info p {
  margin: 8px 0;
  color: #555;
  line-height: 1.4;
}

.event-info strong {
  color: #333;
}

.event-image {
  text-align: center;
}

.event-image img {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.image-loading,
.image-error {
  padding: 40px;
  text-align: center;
  color: #666;
  font-style: italic;
}

.image-error {
  color: #e74c3c;
}

/* Responsive design */
@media (max-width: 768px) {
  .popup-content {
    width: 95%;
    padding: 20px;
    max-height: 85vh;
  }
  
  .event-details h3 {
    font-size: 1.3rem;
  }
}
</style>