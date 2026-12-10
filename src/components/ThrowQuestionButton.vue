<template>
    <div>
        <button v-on:click="throwQuestion">{{ buttonText }}</button>    
    </div>
</template>

<script>
export default {
    props: ['questionID', 'buttonText'],
    methods: {
        throwQuestion() {
            this.$emit('throwQuestion', this.questionID);
        }
    }
}
</script>

<style scoped>


</style>