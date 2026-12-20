<template>
    <RouterLink to="/">
        <img src="/img/logo.png" class="logo">
    </Routerlink>
</template>

<script>
export default {
    name: 'Logo'
}
</script>

<style scoped>

.logo {
    width: 10em;
    height: auto;

}

@media screen and (max-width: 50em)  {
    .logo {
        width: 8em;
    }
}
</style>