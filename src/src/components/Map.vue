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
      />
    </LMap>
  </div>
</template>

<script>
import { ref, computed, reactive } from 'vue';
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
      currEvents
    };
  },
  methods: {
    setupMarkerEvents(event, markerRef) {
      // Check if leafletObject exists, if not wait for it
      const marker = markerRef.leafletObject || markerRef;
      
      if (!marker || !marker.bindPopup) {
        // If marker is not ready, try again after a short delay
        this.$nextTick(() => {
          setTimeout(() => {
            this.setupMarkerEvents(event, markerRef);
          }, 100);
        });
        return;
      }
      
      // Create popup content
      const popupContent = `
        <div style="font-family: Arial, sans-serif; font-size: 14px;">
          <div><strong>Time:</strong> ${event.time || 'N/A'}</div>
          <div><strong>Person:</strong> ${event.person || 'N/A'}</div>
        </div>
      `;
      
      // Bind popup to marker
      marker.bindPopup(popupContent, {
        closeButton: false,
        autoClose: true,
        className: 'custom-popup'
      });
      
      // Show popup on mouseover
      marker.on('mouseover', function(ev) {
        ev.target.openPopup();
      });
      
      // Close popup on mouseout
      marker.on('mouseout', function(ev) {
        ev.target.closePopup();
      });
    }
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
</style>