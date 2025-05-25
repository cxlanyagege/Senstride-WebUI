<style scoped>
.header{
    padding-left: 5vw;
    padding-right: 5vw;
    padding-top: 5vh;
    z-index: 10;
}

@media (max-width: 800px){
    .hero-section{
        width: 100%;
        height: 50vh;
        position: relative;
        overflow:hidden;
    }

    .hero-image{
        width: 100%;
        height: 50vh;
    }

    .intro {

        display: flex;
        align-items: center;
        flex-direction: column;
        width: 100%;
        padding: 1rem;

    }


    .quote{
      font-size: 0.7rem;
    }

    .card-img-top{
        width:100%;
        height:20vh;
        object-fit:cover;
        object-position: top;
    }
    .hero-title{
        font-size: 2rem;
    }
}

@media (min-width: 801px){
    .hero-section{
        width: 100%;
        height: 70vh;
        position: relative;
        overflow:hidden;
    }
    .hero-image{
        width: 100%;
        height: 70vh;
    }
    .intro {

        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding: 2rem;
        box-sizing: border-box;

    }

    .quote{
        font-size:1.5rem;
    }
    .card-img-top{
        width:100%;
        height:40vh;
        object-fit:cover;
        object-position: top;
    }

    .hero-title{
        font-size: 3.5rem;
    }
}

.hero-image{
    position:fixed;
    display:block;
    object-fit: cover;
    object-position: top center;
    padding: 0;
    margin: 0;
    z-index: -10;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  color: black;
  text-align: left;
  margin-left: 10vw;
  padding-top: 15vh;
}

.hero-title {
  width: 80%;
  font-family: 'Montserrat', sans-serif;
  overflow-wrap: break-word;
  word-break: break-word;

}

.hero-subtitle {
  font-size: 1.2em;
  margin-bottom: 20px;
  color:white;
}

.intro {

  color: #042f56;
  padding-top:7vh;
  padding-bottom:3vh;

}

.intro-left {
  flex: 1;
}

.line {
  margin-bottom: 1rem;
  font-size: 2rem;
  margin: 0;
  font-weight: bold;
  color:black;
}

.intro-right {
  flex: 3;
}


.quote {
  overflow-wrap: break-word;
  word-break: break-word;
  font-size: 20px;
  padding: 0 4rem;
}

.contents{
  display:flex;
  background: white;
  height: 100%;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  color: rgb(0, 0, 0);
  margin: 0 2rem;
}

.devices{
    width: 89%;
    display:flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    background-color: rgb(232, 232, 232);
    padding: 2rem 0;
    margin: 0 5.5vw;
}


.video-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;
}

.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.card-text-sm {
    font-size: 0.9rem;
}
.text-category {
    text-transform: uppercase;
    color: #042f56;
    font-weight: 600;
    font-size: 0.75rem;
    margin-bottom: 0.25rem;
}
.news-btn {
    color: white;
    background-color: #2d6596;
}
.news-btn:hover {
    background-color: #042f56;
    color: #fff;
}

.btn-dark{
    background-color: #042f56 !important;
    border: 3px solid #042f56;
}

.btn-dark:hover{
    background-color: #2d6596 !important;
}

.subtitle{
    margin-left: 5.5vw;
}


</style>
<template>
    
    <BannerwButton />


    <div class="hero-section">
        <img class="hero-image" alt="hero image" src="https://images.unsplash.com/photo-1508963493744-76fce69379c0?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
        <div class="hero-overlay">
            <h1 class="hero-title" style="color:white;">Take control of your life</h1>
            <p class="hero-subtitle">Next-generation fall prevention strategy</p>
            <button class="btn btn-dark"><router-link class="nav-link text-white" to="/userroleselect">Join Us</router-link></button>
        </div>
    </div>

    <div class="bg-white">
        <div class="intro">
            <div class="intro-right">
                <p class="quote" style="font-style: italic;">“ Empowering Elderly Care Through Insightful Data and Communication - Our ultimate goal is to significantly reduce fall incidents among older adults by empowering proactive care, early intervention, and continuous monitoring.
 ”</p>
            </div>
        </div>

        <div class="contents">
            <div class="devices">
                <iframe
                    width="560"
                    height="315"
                    :src="youtubeUrl"
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                    ></iframe>
            </div>

            <h1 class="line pt-5 pb-5 subtitle" style="font-family: 'Montserrat', sans-serif;">Latest News</h1>

            <div class="container px-0 mb-5">
                <div class="row g-4">
                    <!-- Card 1 -->
                    <div class="col-md-6">
                    <div class="card h-100 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="card-img-top" alt="Coping after a disaster">
                        <div class="card-body d-flex flex-column">
                        <div class="text-category">Health Analytics</div>
                        <h5 class="card-title">The Science Behind Senstride's Balance Detection Algorithm</h5>
                        <p class="card-text card-text-sm text-muted">
                            Ever wondered how SenStride calculates a stability score? Dive into the data science and biomechanics behind our fall prediction algorithm — and see how AI is reshaping the future of preventative health monitoring.
                        </p>
                        <div class="mt-auto">
                            <button class="btn news-btn mt-2">Learn more</button>
                        </div>
                        </div>
                    </div>
                    </div>

                    <!-- Card 2 -->
                    <div class="col-md-6">
                    <div class="card h-100 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="card-img-top" alt="Myanmar Earthquake">
                        <div class="card-body d-flex flex-column">
                        <div class="text-category">Fall Prevention</div>
                        <h5 class="card-title">Why Early Detection of Balance Issues Can Save Lives</h5>
                        <p class="card-text card-text-sm text-muted">
                            Falls are one of the leading causes of injury among older adults. Learn how proactive monitoring using wearable technology like SenStride can catch instability early — often before any noticeable symptoms appear — and significantly reduce the risk of severe accidents.
                        </p>
                        <div class="mt-auto">
                            <button class="btn news-btn mt-2">Learn More</button>
                        </div>
                        </div>
                    </div>
                    </div>

                    <!-- Card 3 -->
                    <div class="col-md-6">
                    <div class="card h-100 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1744922679571-e6d7e9a8804c?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="card-img-top" alt="Middle East Crisis">
                        <div class="card-body d-flex flex-column">
                        <div class="text-category">Elderly Care Innovation</div>
                        <h5 class="card-title">How Senstrides Stability Score Helps Families Stay Informed</h5>
                        <p class="card-text card-text-sm text-muted">
                            Senstride's smart monitoring system generates a daily stability score, giving loved ones peace of mind and caregivers a data-driven tool to tailor support. Discover how it fosters proactive care, better communication, and greater independence for older adults.
                        </p>
                        <div class="mt-auto">
                            <button class="btn news-btn mt-2">Learn More</button>
                        </div>
                        </div>
                    </div>
                    </div>

                    <!-- Card 4 -->
                    <div class="col-md-6">
                    <div class="card h-100 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1744726666136-7b923572a561?q=80&w=2485&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" class="card-img-top" alt="Red Cross Governance">
                        <div class="card-body d-flex flex-column">
                        <div class="text-category">Technology & Aging</div>
                        <h5 class="card-title">Wearables and the Future of Aging in Place</h5>
                        <p class="card-text card-text-sm text-muted">
                            With more seniors choosing to age at home, wearable devices like SenStride are becoming essential for safety and autonomy. Explore how sensor-based monitoring is transforming home care, making it smarter, safer, and more connected than ever.

                        </p>
                        <div class="mt-auto">
                            <button class="btn news-btn mt-2">Learn more</button>
                        </div>
                        </div>
                    </div>
                    </div>

                </div>
                </div>
        </div>


    </div>

    <Footer/>


</template>
<script scoped>
import BannerwButton from '@/components/BannerwButton.vue';
import Footer from "@/components/Footer.vue";

export default {
    name: 'Landing',
    components: {
        BannerwButton,
        Footer,
    },

    data() {
        return {
            youtubeUrl:"https://www.youtube.com/embed/tx3Oc0SIZnI?si=o3bl9UL_VJrAox7D"
        }
    },

}
</script>
