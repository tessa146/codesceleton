<template>
    <ResponsiveNav v-bind:hideNav="hideNav">
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
  </ResponsiveNav>
   <h1>{{uiLabels.adminPageTitle}}</h1>
    <main>
       
        <section class="questions"
            v-for="question in questions"
            v-bind:key="question.id"> <!--använd komponent skapats för FAQ-->
            <!--<section class="question"> 
                <Question 
                v-bind:question="question" /> -->
                <section class="question">
                <p>{{ question.text }}</p>
                </section>
            <section class="answerBox">
                <AnswerBox 
                    v-bind:questionID="question.ID"
                    v-bind:answerPlaceholder="uiLabels.answerPlaceholder"
                    v-bind:buttonText="uiLabels.submitAnswerButtonText"
                    v-on:submitAnswer="submitAnswer" />
            </section>
            <section class="throwQuestionButton">
                <ThrowQuestionButton
                    v-bind:questionID="question.ID"
                    v-bind:buttonText="uiLabels.throwQuestionButtonText"
                    v-on:throwQuestion="throwQuestion" />
            </section>
        </section>
    </main>

</template>

<script>
import ResponsiveNav from '@/components/ResponsiveNav.vue';
import io from 'socket.io-client';
const socket = io("localhost:3000");
import AnswerBox from '@/components/AnswerBox.vue';
import ThrowQuestionButton from '@/components/ThrowQuestionButton.vue';
//import Question from '@/components/Question.vue';

export default {
    name: 'AdminView',
    components: {
        ResponsiveNav,
        AnswerBox,
        ThrowQuestionButton,
        //Question
    },
    data: function () {
        return {
            uiLabels: {},
            lang: localStorage.getItem( "lang") || "en",
            hideNav: true,
            questions: []
            //testfrågor
            /*questions: [
                { ID: 1, text: "Vad är ditt namn?" },
                { ID: 2, text: "Vad är din favoritfärg?" },
                
            ]*/
        }
    },
    created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.on("faqQuestionsUpdate", questions => {
    this.questions = questions; });
    socket.emit( "getUILabels", this.lang );
    socket.emit("getFaqQuestions");
  },
    methods: {
        switchLanguage: function() {
      if (this.lang === "en") {
        this.lang = "sv"
      }
      else {
        this.lang = "en"
      }
      localStorage.setItem( "lang", this.lang );
      socket.emit( "getUILabels", this.lang );
    },
        submitAnswer({questionID, answer}) {
            //skicka till FAQ och ta bort frågan från adminsidan
           
        },
        throwQuestion(questionID) {
            //skriv så att frågan raderas och försvinner från adminsidan
        }
    }
}



</script>


<style scoped>

</style>