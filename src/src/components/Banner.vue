<template>
  <div style="height: 8vh; background-color: white; padding-top: 0.5rem; padding-left: 1rem;">
    <div class="d-flex justify-content-between align-items-center" style="margin-top: 1vh;">
      <router-link to="/" class="text-decoration-none">
          <img :src="senstrideLogo" alt="Senstride Logo" style="height: 4vh; width: auto;" />
      </router-link>

    </div>
  </div>
</template>
  
<script>
import senstrideLogo from '@/assets/Senstride Icon.svg';
  
export default {
  name: "Banner",
  data() {
    return {
      senstrideLogo,
    };
  },
};
</script>