<style>
</style>
<template>

    <div>
        <Banner />
    </div>

    <div>
        <Map />
    </div>

    <div>
        <Footer />
    </div>



</template>
<script scoped>

    import Map from "@/components/Map.vue";
    import Banner from "@/components/Banner.vue";
    import Footer from "@/components/Footer.vue";

    export default{
        name: "MapDashboard",
        components: {
            Map,
            Banner,
            Footer,
        },
    }

</script>