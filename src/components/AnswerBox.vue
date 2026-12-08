<template>
    <div>
        <textarea v-model="answer" 
            rows="4" 
            cols="50" 
            maxlength="500"
            placeholder="Skriv ditt svar på frågan här">  
        </textarea>
        <p>{{ answer }}</p>
        <button v-on:click="submitAnswer">Skicka svar</button>
    </div>
</template>


<script>
export default {
    props: ['questionID'],
    data: function() {
        return {
            answer: ""
        }
    },
    methods: {
        submitAnswer() {
            this.$emit('submitAnswer', { questionID: this.questionID, answer: this.answer });
            this.answer = ""; // Clear the answer after submission
        }
    }
}

</script>

<style scoped>
/*lägg till så rutan blir större när an skriver utanför nuvarande storlek, samt läg till så att den anpassar sig för dator och mobil*/

</style>
