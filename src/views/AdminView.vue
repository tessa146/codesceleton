<template>
    <div class="adminPage">
    <header>
        <h1>{{uiLabels.adminPageTitle}}</h1>
    </header>
    <main>
        <section class="adminQuestions"
            v-for="question in questions"
            v-bind:key="question.id">
            <section class="questionFromFAQ">
                <p>{{ question.text}}</p>
                </section>
            <section class="answerBox">
                <AnswerBox 
                    v-bind:questionID="question.id"
                    v-bind:answerPlaceholder="uiLabels.answerPlaceholder"
                    v-bind:buttonText="uiLabels.submitAnswerButtonText"
                    v-on:submitFaqAnswer="submitFaqAnswer" />
            </section>
            <section class="throwQuestionButton">
                <ThrowQuestionButton
                    v-bind:questionID="question.id"
                    v-bind:buttonText="uiLabels.throwQuestionButtonText"
                    v-on:throwQuestion="throwQuestion" />
            </section>
        </section>
    </main>
    </div>
</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");
import AnswerBox from '@/components/AnswerBox.vue';
import ThrowQuestionButton from '@/components/ThrowQuestionButton.vue';


export default {
    name: 'AdminView',
    props: ['uiLabels'],
    components: {
        AnswerBox,
        ThrowQuestionButton,
    
    },
    data: function () {
        return {
            questions: []
        }
    },
    created: function () {
    socket.on("faqQuestionsUpdate", questions => {
    this.questions = questions; });
    socket.emit("getFaqQuestions");
  },
    methods: {
        submitFaqAnswer({questionID, answer}) {
            socket.emit('submitFaqAnswer', {questionID, answer});
            
        },
        throwQuestion(questionID) {
            socket.emit('throwQuestion', questionID);
            
        }
    }
}
</script>

<style scoped>
    .adminPage {
        min-height: 100vh;
    }
    header {
        width: 100%;
        display: grid;
        text-align: center;
        padding: 1em 0; 
    }
    header h1 {
        font-size: 2em;
        color: rgb(6, 1, 1);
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

</style>