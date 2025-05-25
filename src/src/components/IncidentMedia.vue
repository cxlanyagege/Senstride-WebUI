<template>
  <div class="incident-media-container">
    <a-alert
      v-if="mediaError"
      :message="mediaError"
      type="error"
      show-icon
      style="margin-bottom: 16px;"
    />
    <a-list
      bordered
      :data-source="mediaItems"
      item-layout="vertical"
      :loading="loadingMedia"
    >
      <template #renderItem="{ item, index }">
        <a-list-item>
          <a-list-item-meta>
            <template #title>
              <a @click="toggleMedia(index)" style="cursor: pointer;">
                {{ item.title }}
              </a>
            </template>
            <template #description>
              {{ item.timestamp }}
            </template>
          </a-list-item-meta>
          <img
            v-if="!item.expanded && item.type === 'image'"
            :src="item.url"
            :alt="'Thumbnail of ' + item.title"
            style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
          />
          <video
            v-if="!item.expanded && item.type === 'video'"
            :src="item.url"
            muted
            style="width: 100px; height: auto; border-radius: 4px; margin-top: 8px;"
          />
          <div v-if="item.expanded" style="margin-top: 12px;">
            <img
              v-if="item.type === 'image'"
              :src="item.url"
              :alt="item.title"
              style="max-width: 100%; height: auto; border-radius: 8px;"
            />
            <video
              v-else-if="item.type === 'video'"
              :src="item.url"
              controls
              aria-label="Incident video"
              style="width: 100%; border-radius: 8px;"
            />
          </div>
        </a-list-item>
      </template>
    </a-list>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getIncidentMedia } from '@/api/mockIncidentMedia';

const mediaItems = ref([]);
const loadingMedia = ref(false);
const mediaError = ref(null);

async function fetchIncidentMedia() {
  loadingMedia.value = true;
  mediaError.value = null;
  try {
    const incidents = await getIncidentMedia();
    mediaItems.value = incidents
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5)
      .map(item => ({ ...item, expanded: false }));
  } catch (error) {
    console.error('Failed to fetch incident media:', error);
    mediaError.value = 'Failed to load incident media';
  } finally {
    loadingMedia.value = false;
  }
}

function toggleMedia(index) {
  mediaItems.value[index].expanded = !mediaItems.value[index].expanded;
}

onMounted(() => {
  fetchIncidentMedia();
});
</script>

<style scoped>
.incident-media-container {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 12px;
}
</style>