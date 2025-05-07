<style>
</style>
<template>

    <div>
        <Banner />
    </div>

    <div>
        <Map />
    </div>



</template>
<script scoped>

    import Map from "@/components/Map.vue"
    import Banner from "@/components/Banner.vue"

    export default{
        name: "MapDashboard",
        components: {
            Map,
            Banner,
        },
    }

</script>