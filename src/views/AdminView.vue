<template>
    <main>
        <h1>Admin svarssida</h1>
        <section class="questions"
            v-for="question in questions"
            v-bind:key="question.ID">
            <section class="question"> <!--använd komponent skapats för FAQ-->
                <Question 
                v-bind:question="question" />
                <p>{{ question.text }}</p>
            </section>
            <section class="answerBox">
                <AnswerBox 
                    v-bind:questionID="question.ID"
                    v-on:submitAnswer="submitAnswer" />
            </section>
            <section class="throwQuestionButton">
                <ThrowQuestionButton
                    v-bind:questionID="question.ID"
                    v-on:throwQuestion="throwQuestion" />
            </section>
        </section>
    </main>

</template>

<script>
import AnswerBox from '@/components/AnswerBox.vue';
import ThrowQuestionButton from '@/components/ThrowQuestionButton.vue';
//import Question from '@/components/Question.vue';

export default {
    name: 'AdminView',
    components: {
        AnswerBox,
        ThrowQuestionButton,
        //Question
    },
    data: function () {
        return {
            //testfrågor
            questions: [
                { ID: 1, text: "Vad är ditt namn?" },
                { ID: 2, text: "Vad är din favoritfärg?" },
                
            ]
        }
    },
    methods: {
        submitAnswer(questionID, answer) {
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