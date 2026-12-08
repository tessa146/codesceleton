<template>
    <div>
        <h2>{{ title}}</h2>
        <p>{{ description}}</p>
        <button v-on:click="goToLink">Starta quiz</button>
    </div>
</template>

<script>
export default {
    props: ['description', 'link'],
    methods: {
        goToLink() {
            if (this.link) {
                this.$router.push(this.link);
            }
        }
    }
}

</script>

<style scoped>

</style>