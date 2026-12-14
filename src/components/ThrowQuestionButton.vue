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

button {
    background-color: rgb(14, 109, 7);
    color: white;
    border: none;
    margin: 0 auto 0 0;
    padding: 0.5em;
    font-family: 'Times New Roman', serif;
    font-size: 1em;
    cursor: pointer;
    border-radius: 0.5em;
    box-shadow: 0.2em 0.2em 0.5em #000000;  
    display: block;
}

button:hover {
  background-color: rgb(62, 237, 62);
}


</style>