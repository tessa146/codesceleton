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
p {
    font-size: 1.2em;
    font-family: 'Times New Roman', serif;
    color: black;
    padding: 1em;
    margin: 1em;
}

button {
    background-color: rgb(182, 241, 241);
    color: black;
    border: none;
    padding: 1em;
    font-family: 'Times New Roman', serif;
    font-size: 1em;
    cursor: pointer;
    border-radius: 0.5em;
    box-shadow: 0.2em 0.2em 0.5em #000000;  
}

button:hover {
    background-color: lightpink;
}



</style>