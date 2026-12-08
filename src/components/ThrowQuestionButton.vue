<template>
    <div>
        <button v-on:click="throwQuestion">Släng fråga</button>    
    </div>
</template>

<script>
export default {
    props: ['questionID'],
    methods: {
        throwQuestion() {
            this.$emit('throwQuestion', this.questionID);
        }
    }
}
</script>

<style scoped>


</style>