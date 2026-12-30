<template>
    <div class="cardContent">
        <p>{{ description}}</p>
        <button class="primaryButton" v-on:click="goToLink">{{ buttonText }}</button>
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
    color: black;
    padding: 1em;
    margin: 1em;
}
.cardContent{
    display:flex;
    flex-direction:column;
    align-items:center;
    height:100%;
    width:100%;
}
button {
    color: black;
    padding: 1em;
    min-width:7rem;
    font-size: 1em;
    border:2px solid black; 
    box-shadow: 3px 3px 0px black;  
    margin-top:auto;
}





</style>