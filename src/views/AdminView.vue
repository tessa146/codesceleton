<template>
    <div class="adminPage">
    <button class="langButton" v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    <ResponsiveNav v-bind:hideNav="hideNav">
    </ResponsiveNav>
    <header>
        <h1>{{uiLabels.adminPageTitle}}</h1>
    </header>
    <main>
        <section class="adminQuestions"
            v-for="question in questions"
            v-bind:key="question.id">
            <section class="questionFromFAQ">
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
    </div>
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

<style scoped>
    .adminPage {
        background-color: rgb(248, 250, 227);
        min-height: 100vh;
    }
    header {
        background-color: rgb(186, 50, 50);
        width: 100%;
        display: grid;
        text-align: center;
        padding: 2em 0; 
    }
    header h1 {
        font-size: 2em;
        color: white;
        text-shadow: 0.1em 0.1em 0.2em #000000;
        font-family: 'Times New Roman', serif;
    }
    main {
        display: grid;
        grid-template-columns: 100%;
        margin: 2em 2em 0 2em;
    }
    
    .adminQuestions {
        background-color: rgb(186, 50, 50);
        color: white;
        border-radius: 1em;
        box-shadow: 0.5em 0.5em 1em #000000;
        padding: 1em;
        margin: 1em;
    }
    .questionFromFAQ {
        font-size: 1.2em;
        font-family: 'Times New Roman', serif;
        color: white;
        padding: 0.3em;
        margin: 0.3em;
        overflow-wrap: break-word;
    }

    .langButton {
        position: absolute;
        top: 1.5em;
        right: 0.5em;
        background-color: white;
        color: black;
        border: none;
        padding: 0.5em 1em;
        cursor: pointer;
        font-size: 1em;
        border-radius: 0.5em;
        
    }

</style>