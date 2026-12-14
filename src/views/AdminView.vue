<template>
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    <ResponsiveNav v-bind:hideNav="hideNav">
    </ResponsiveNav>
    <h1>{{uiLabels.adminPageTitle}}</h1>
    <main>
        <section class="questions"
            v-for="question in questions"
            v-bind:key="question.ID">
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

            //testfrågor
            questions: [
                { ID: 1, text: "Vad är ditt namn?" },
                { ID: 2, text: "Vad är din favoritfärg?" },
                
            ]
        }
    },
    created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );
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
            socket.emit('submitAnswer', {questionID, answer});

            //nedanstående tar bort fråga efter svar skickats
            for (let i = 0; i < this.questions.length; i++) {
                if (this.questions[i].ID === questionID) {
                    this.questions.splice(i, 1);
                    break;
                }
            }
            
           
        },
        throwQuestion(questionID) {
            socket.emit('throwQuestion', questionID);

            //nedanstående tar bort fråga efter den kastats
            for (let i = 0; i < this.questions.length; i++) {
                if (this.questions[i].ID === questionID) {
                    this.questions.splice(i, 1);
                    break;
                }
            }
            
        }
    }
}
</script>