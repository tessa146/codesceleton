
<template>
    <div class="questionsTemplate">
        <h1>{{uiLabels.questionsTitle}}</h1>
        <p>{{uiLabels.questionsDescription}}</p>

        <div class="wrapper">
            <BoxQuestions v-for="question in uiLabels.questions" v-bind:question="question" 
            v-bind:key="question.id" v-bind:maxChoices="uiLabels.maxChoices"
            v-on:quiz-answers="getAnswers"/>
        </div>


        <button class="compareButton" v-on:click="sendAnswers"
            v-bind:disabled="likedSubjects.length + dislikedSubjects.length === 0">
            {{uiLabels.nextButton}}
        </button>

        <p v-if="likedSubjects.length + dislikedSubjects.length === 0">
            {{uiLabels.minimumChoicesQuiz}}
        </p>

    </div>

   
</template>

<script>
    import BoxQuestions from "../components/BoxQuestions.vue"
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: "Questions",
        props:['uiLabels'],

        components: {
            BoxQuestions,
        },
        data: function(){
            return{
                likedSubjects: [],
                dislikedSubjects: []
            }
        },
        methods:{
            getAnswers: function(id, answers){
                if (id === 1){
                    this.likedSubjects = answers
                }
                else if (id === 2){
                    this.dislikedSubjects = answers
                }
            },
            
            sendAnswers: function(){
                //vet inte om man bara kan skicka med this.data, detta är exakt samma
                socket.emit("quizAnswered", {
                    likedSubjects: this.likedSubjects, 
                    dislikedSubjects: this.dislikedSubjects
                }, () => {
                        this.$router.push("/ranking");
                    });

            }
        }
    }
</script>


<style scoped>
    @import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
    .questionsTemplate{
        background: linear-gradient(90deg, #B3E5F5, #97E6B3, #F0EEC2);
        font-family: "Work Sans", sans-serif;
    }
    
    .wrapper{
        display: grid;
        grid-template-columns: 1fr 1fr;
        max-width: 700px;
        margin: auto;
        gap: 100px;
    }
    @media screen and (max-width:60em){
        .wrapper{
        grid-template-columns: auto;
    }
    }


.compareButton {
  text-decoration: none; /*tar bort understrykning*/
  display: inline-block;
  Background-color: lightblue;
  border-radius:9999px;
  font-size: 1.5em;
  padding:1em 1em;
  color: black;
  }
.compareButton:hover {
  cursor: pointer;
  background-color: lightpink;
}

.compareButton:disabled{
    background-color: lightgray;
    cursor: not-allowed;
    opacity: 0.5;
}

</style>