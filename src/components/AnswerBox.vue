<template>
    <div>
        <textarea v-model="answer" 
            maxlength="500"
            v-bind:placeholder="answerPlaceholder">  
        </textarea>
        <button v-on:click="submitFaqAnswer">{{ buttonText }}</button>
        <button v-if="consent === false"
            v-on:click="submitFaqAnswer('all')">{{ publishToAllText }}</button>
    </div>
</template>


<script>
export default {
    props: ['questionID',
            'buttonText',
            'answerPlaceholder',
            'consent',
            'publishToAllText'
            ],
    data: function() {
        return {
            answer: ""
        }
    },
    methods: {
        submitFaqAnswer(programID) {
            this.$emit('submitFaqAnswer', {
                questionID: this.questionID, 
                answer: this.answer,
                programID: programID });
            this.answer = ""; 
        }
    }
}

</script>

<style scoped>

textarea {
    width: 96%;
    height: 5em;
    font-size: 1em;
    font-family: 'Times New Roman', serif;
    padding: 0.5em;
    margin: 0.5em 0;
    border-radius: 0.5em;
    border: none;
    field-sizing: content;
}

button {
    background-color: rgb(14, 109, 7);
    color: white;
    border: none;
    margin: 0.7em 0 0.7em auto;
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
