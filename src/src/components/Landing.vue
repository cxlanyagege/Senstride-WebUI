<style>
.header{
    margin-left: 5vw;
    margin-right: 5vw;
    margin-top: 5vh;
}
.hero-section{
    width: 100%;
    height: 70vh;
    position: relative;
    overflow:hide;
}

.hero-image{
    width: 100%;
    height: 100%;
    display:block;
    object-fit: cover;
    object-position: top center;
    padding: 0;
    margin: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex; /* For easy alignment of text and button */
  flex-direction: column; /* Stack items vertically */
  justify-content: center; /* Center items vertically */
  align-items: flex-start; /* Center items horizontally */
  color: black; /* Example text color */
  text-align: center; /* Center text within the overlay */
  margin-left: 10vw;
  padding-top: 15vh;
}

.hero-title {
  font-size: 2.5em;
  margin-bottom: 10px;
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

</style>
<template>
    <header class="header p-3 position-absolute start-0 top-0 end-0 fixed-top">
        <div class="d-flex justify-content-between align-items-centre">
            <a class="text-decoration-none fs-5 fw-bold text-black" href="/">Senstride</a>
            <div>
                <button type="button" class="btn me-2" style="background-color: transparent; border: none;">
                    <a class="nav-link text-black" href="/">Sign Up</a>
                </button>
                <button type="button" class="btn ms-2" style="background-color: transparent; border: 1px solid black;">
                    <router-link class="nav-link text-black" to="/login">Log In</router-link>
                </button>
            </div>
        </div>
    </header>
    <div class="hero-section">
        <img class="hero-image" alt="hero image" src="https://plus.unsplash.com/premium_photo-1661573482597-9e5de5964c6d?q=80&w=2342&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
        <div class="hero-overlay">
            <h1 class="hero-title">Take control on your life</h1>
            <p class="hero-subtitle">A compelling subtitle</p>
            <button class="hero-button">Join Us</button>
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

}
</script>
