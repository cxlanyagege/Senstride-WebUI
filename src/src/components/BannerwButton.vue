<style scoped>
.header{
    padding-left: 5vw;
    padding-right: 5vw;
    padding-top: 5vh;
    z-index: 10;
}

@media(max-width: 800px){

  .btn-dark{
    background-color: #042f56 !important;
    border: #042f56 1px solid;
    height: 30px;
    width: 52.5px;
    font-size: 10px;
    padding: 0 0;
  }

  .btn-dark:hover{
    background-color: #2d6596 !important;
  }

  .btn-light{
    border: #042f56 1px solid;
    margin-right: 8px;
    height: 30px;
    width: 52.5px;
    font-size: 10px;
    padding: 0 0;
  }



}

@media(min-width: 801px){

  .btn-dark{
    background-color: #042f56 !important;
    border: #042f56 2px solid;
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .btn-dark:hover{
    background-color: #2d6596 !important;
  }

  .btn-light{
    border: #042f56 2px solid;
    padding-left: 1rem;
    padding-right: 1rem;
    margin-right: 2rem;
  }

  .button-container{
    margin-top: 0.5rem;
    margin-left: 1rem;
  }
}
</style>
<template>
    <header class="header p-3 position-fixed start-0 top-0 end-0 fixed-top bg-white" style="height: 10vh;">
        <div class="button-container d-flex justify-content-between align-items-centre">
            <router-link to="/" class="text-decoration-none">
            <img :src="senstrideLogo" alt="Senstride Logo" style="height: 5vh; width: auto;" />
            </router-link>
            <div>
                <button type="button" class="btn btn-light">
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