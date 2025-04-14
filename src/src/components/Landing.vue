<template>
    <head><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous"></head>
    <header class="header p-3 position-absolute start-0 top-0 end-0 fixed-top" style="background-color: grey; height: 80vh;">
        <div class="d-flex justify-content-between align-items-centre">
            <a class="text-decoration-none fs-5 fw-bold text-black" href="/">Senstride</a>
            <div>
                <button type="button" class="btn me-2" style="background-color: transparent; border: none;">
                    <a class="nav-link text-black" href="/">Sign Up</a>
                </button>
                <button type="button" class="btn ms-2" style="background-color: transparent; border: 1px solid black;">
                    <a class="nav-link text-black" href="/">Log In</a>
                </button>
            </div>
        </div>
    </header>


</template>
<script>
export default {
    name: 'Landing',
}
</script>
<style>


</style>
