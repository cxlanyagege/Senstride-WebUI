<style>
.header{
    padding-left: 5vw;
    padding-right: 5vw;
    padding-top: 5vh;
    z-index: 10;
}

.btn-dark{
  background-color: #042f56 !important;
}

.btn-light{
  background-color: #e4f0f8 !important;
}
</style>
<template>
    <header class="header p-3 position-fixed start-0 top-0 end-0 fixed-top bg-white" style="height: 8vh;">
        <div class="d-flex justify-content-between align-items-centre">
            <router-link to="/" class="text-decoration-none">
            <img :src="senstrideLogo" alt="Senstride Logo" style="height: 4vh; width: auto;" />
            </router-link>
            <div style="padding-right:1rem;">
                <button type="button" class="btn btn-light" style="margin-right:1rem">
                    <router-link class="nav-link text-black" to="/userroleselect">Sign Up</router-link>
                </button>
                <button type="button" class="btn btn-dark">
                    <router-link class="nav-link text-white" to="/login">Log In</router-link>
                </button>
            </div>
        </div>
    </header>
  </template>
  
  <script>
  import senstrideLogo from '@/assets/Senstride.svg';
  
  export default {
    name: "BannerwButton",
    data() {
      return {
        senstrideLogo,
      };
    },
  };
  </script>