<template>
    <div>
        <h2>{{ title}}</h2>
        <p>{{ description}}</p>
        <button v-bind:link="link" v-on:click="goToLink">Välj själv</button>
    </div>
</template>

<script>


export default {
    props: ['description', 'link'],
    methods: {
        goToLink() {
            this.$router.push(this.link);
        }
    }
}
</script>

<style scoped>

</style>