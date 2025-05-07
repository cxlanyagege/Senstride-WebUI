<!-- Map.vue -->
<template>
  <LMap
    :zoom="0"
    :center="[400, 300]"
    :crs="crs"
    :min-zoom="-4"
    :max-zoom="4"
    style="height: 100vh; width: 100%;"
  >
    <l-image-overlay
      :url="mapImage"
      :bounds="imageBounds"
    />
    <l-circle-marker
      v-for="(event, i) in events"
      :key="i"
      :lat-lng="[event.y, event.x]"
      :radius="10"
      :color="event.type === 'miss' ? 'red' : 'orange'"
      :fill-opacity="0.5"
    />
  </LMap>
</template>

<script>
import { LMap, LImageOverlay, LCircleMarker } from "@vue-leaflet/vue-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import events from "@/data/events.json";
import mapImage from "@/assets/mapdemp.png"; // Import the image

export default {
  components: {
    LMap,
    LImageOverlay,
    LCircleMarker,
  },
  data() {
    return {
      events,
      mapImage, // Use the imported image
      imageBounds: [[0, 0], [600, 800]], // Adjust to match image dimensions
      crs: L.CRS.Simple, // Pixel-based coordinates
    };
  },
};
</script>