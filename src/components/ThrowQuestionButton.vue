<template>
    <div>
        <button class="primaryButton" v-on:click="throwQuestion">{{ buttonText }}</button>    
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

.primaryButton {
    font-size: 0.8em;
    padding: 0.5em;
    margin: 0.5em;
    border: 2px solid black;
    box-shadow: 3px 3px 0px black;
    font-family: inherit;
    max-width: 100%;
    display: block;
    margin-right: auto;
    margin-left: 0;
}

</style>