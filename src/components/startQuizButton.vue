<template>
    <div>
        <p>{{ description}}</p>
        <button v-on:click="goToLink">{{ buttonText }}</button>
    </div>
</template>

<script>
export default {
    props: ['description', 'link', 'buttonText'],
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