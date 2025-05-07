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
    
    .intro-right{
        margin-top: 3rem;
    }

    .quote{
      font-size: 0.7rem;
    }

    .card-img-top{
        width:80vw;
        height:20vh;
        object-fit:cover;
        object-position: top;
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
        width:40vw;
        height:40vh;
        object-fit:cover;
        object-position: top;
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
  align-items: flex-start; /* Center items horizontally */
  color: black;
  text-align: left;
  margin-left: 10vw;
  padding-top: 15vh;
}

.hero-title {
  font-size: 2.5em;
  margin-bottom: 10px;
  width: 80%;
  overflow-wrap: break-word;
  word-break: break-word;
}

.hero-subtitle {
  font-size: 1.2em;
  margin-bottom: 20px;
}

.hero-button {
  padding: 10px 20px;
  font-size: 1em;
  background-color: #1f212f;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.contents{
    display:flex;
    width: 100%;
    background: white;
    height: 100%;
    padding-top:10vh;
    flex-direction: column;

}



.intro {

  color: rgb(0, 0, 0);
  padding-top:15vh;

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
  font-weight: bold;
  overflow-wrap: break-word;
  word-break: break-word;
}

.contents{
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 2rem;
  color: rgb(0, 0, 0);
}

.devices{
    width: 100%;
    display:flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding:2rem;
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
    color: rgb(93, 89, 128);
    font-weight: 600;
    font-size: 0.75rem;
    margin-bottom: 0.25rem;
}
.news-btn {
    color: white;
    background-color: rgb(93, 89, 128);
}
.news-btn:hover {
    background-color: rgb(135, 131, 179);
    color: #fff;
}

footer{
    position:relative;
}

</style>
<template>
    <header class="header p-3 position-fixed start-0 top-0 end-0 fixed-top bg-white" style="height: 8vh;">
        <div class="d-flex justify-content-between align-items-centre">
            <a class="text-decoration-none fs-5 fw-bold text-black" href="/">Senstride</a>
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

    <div class="hero-section">
        <img class="hero-image" alt="hero image" src="https://plus.unsplash.com/premium_photo-1661573482597-9e5de5964c6d?q=80&w=2342&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
        <div class="hero-overlay">
            <h1 class="hero-title">Take control on your life</h1>
            <p class="hero-subtitle">A compelling subtitle</p>
            <button class="btn btn-dark"><router-link class="nav-link text-white" to="/userroleselect">Join Us</router-link></button>
        </div>
    </div>

    <div class="bg-white">
        <div class="intro">
            <div class="intro-left">
                <h1 class="line">What's Senstride?</h1>
            </div>
            <div class="intro-right">
                <p class="quote">“ We enable and invent the most advanced technological ways to study and treat balance and movement disorders – changing lives as a result of what we do. ”</p>
            </div>
        </div>

        <div class="contents">
            <h1 class="line pt-5">Our device</h1>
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

            <h1 class="line pt-5">Latest News</h1>

            <div class="container my-5">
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


    

    <!-- Footer -->
    <footer class="text-center text-lg-start bg-body-tertiary text-muted">
    <!-- Section: Social media -->
    <section class="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
        <!-- Left -->
        <div class="me-5 d-none d-lg-block">
        <span>Get connected with us on social networks:</span>
        </div>
        <!-- Left -->

        <!-- Right -->
        <div>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-facebook-f"></i>
        </a>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-twitter"></i>
        </a>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-google"></i>
        </a>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-instagram"></i>
        </a>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-linkedin"></i>
        </a>
        <a href="" class="me-4 text-reset">
            <i class="fab fa-github"></i>
        </a>
        </div>
        <!-- Right -->
    </section>
    <!-- Section: Social media -->

    <!-- Section: Links  -->
    <section class="">
        <div class="container text-center text-md-start mt-5">
        <!-- Grid row -->
        <div class="row mt-3">
            <!-- Grid column -->
            <div class="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
            <!-- Content -->
            <h6 class="text-uppercase fw-bold mb-4">
                <i class="fas fa-gem me-3"></i>Company name
            </h6>
            <p>
                Here you can use rows and columns to organize your footer content. Lorem ipsum
                dolor sit amet, consectetur adipisicing elit.
                </p>
                </div>
                <!-- Grid column -->

                <!-- Grid column -->
                <div class="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                <!-- Links -->
                <h6 class="text-uppercase fw-bold mb-4">
                    Products
                </h6>
                <p>
                    <a href="#!" class="text-reset">Angular</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">React</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">Vue</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">Laravel</a>
                </p>
                </div>
                <!-- Grid column -->

                <!-- Grid column -->
                <div class="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                <!-- Links -->
                <h6 class="text-uppercase fw-bold mb-4">
                    Useful links
                </h6>
                <p>
                    <a href="#!" class="text-reset">Pricing</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">Settings</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">Orders</a>
                </p>
                <p>
                    <a href="#!" class="text-reset">Help</a>
                </p>
                </div>
                <!-- Grid column -->

                <!-- Grid column -->
                <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                <!-- Links -->
                <h6 class="text-uppercase fw-bold mb-4">Contact</h6>
                <p><i class="fas fa-home me-3"></i> Parkville, Melbourne</p>
                <p>
                    <i class="fas fa-envelope me-3"></i>
                    info@example.com
                </p>
                <p><i class="fas fa-phone me-3"></i> + 01 234 567 88</p>
                <p><i class="fas fa-print me-3"></i> + 01 234 567 89</p>
                </div>
                <!-- Grid column -->
            </div>
            <!-- Grid row -->
            </div>
        </section>
        <!-- Section: Links  -->
    </footer>
    <!-- Footer -->


</template>
<script scoped>
export default {
    name: 'Landing',
    data() {
        return {
            youtubeUrl:"https://www.youtube.com/embed/ptfWZs7ZdXE?si=5_69Fjvd0nmtYPx2"
        }
    },

}
</script>
