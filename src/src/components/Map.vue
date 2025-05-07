<style>

html, body, #app {
  height: 100%;
  margin: 0;
}

.lmap-container {
  height: 100vh;
  width: 100vw;
}

.map-container {
  position: relative;
}

.box {
  position: fixed;
  top: 10px;
  right: 10px;
  z-index: 1000; /* Ensures it stays on top of other elements */
  margin-top: 8vh;
}

.box select {
  appearance: none; /* Removes default browser styling */
  -webkit-appearance: none;
  -moz-appearance: none;
  background-color: #042f56; /* Dark background like in the image */
  color: white; /* White text */
  padding: 8px 24px 8px 12px; /* Padding to match the image */
  border: none; /* Removes default border */
  border-radius: 4px; /* Slight rounding for a modern look */
  font-size: 16px;
  cursor: pointer;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="white" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>'); /* Custom white downward arrow */
  background-repeat: no-repeat;
  background-position: right 8px center; /* Positions the arrow */
  background-size: 12px; /* Size of the arrow */

}

.box select:focus {
  outline: none; /* Removes focus outline */
}


</style>
<template>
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
    style="height: 95vh; width: 100%;"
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
  />

  </LMap>
</template>

<script>
import { ref, computed, watch } from 'vue';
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
      mapImageG, // Use the imported image
      mapImageF1,
      mapImageF2,
      imageBound: [[0, 0], [667,1000]], // Adjust to match image dimensions
      crs: L.CRS.Simple, // Pixel-based coordinates
      currentFloor,
      currEvents
    };
  },
};
</script>