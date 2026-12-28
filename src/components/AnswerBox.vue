<template>
    <div>
        <textarea v-model="answer" 
            maxlength="500"
            v-bind:placeholder="answerPlaceholder">  
        </textarea>
        <button class="primaryButton" v-if="consent === true"
            v-on:click="submitFaqAnswer()">
        {{ publishAndEmailText }}
        </button>
        <button class="primaryButton" v-if="consent === true"
            v-on:click="submitFaqAnswer('all')">
            {{ publishToAllText }}
        </button>
        <button class="primaryButton" 
            v-on:click="submitFaqAnswer('none')">
            {{ onlyEmailText }}
        </button>
    </div>
</template>


<script>
export default {
    props: ['questionID',
            'answerPlaceholder',
            'consent',
            'onlyEmailText',
            'publishAndEmailText',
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
    font-family: inherit;
    padding: 0.5em;
    margin: 0.3em 0;
    border-radius: 0.5em;
    border: 2px solid black;
    field-sizing: content;
}

.primaryButton {
    font-size: 0.8em;
    padding: 0.5em;
    margin: 0.5em;
    border: 2px solid black;
    box-shadow: 3px 3px 0px black;
    font-family: inherit;
    max-width: 100%;
    display: block;
    margin-right: 0;
    margin-left: auto;
    

}

</style>
