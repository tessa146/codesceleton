<template>
    <div>
        <h1>Svara på frågorna för att gå vidare!</h1>
        <p>Fyll i frågorna nedan:</p>

        <BoxQuestions v-for="question in questions" v-bind:question="question" v-bind:key="question.id"/>

        <button type="submit"> <!---Denna knapp leder till jämförelsesidan-->
            <p>Nästa!</p>
        </button>

    </div>
</template>

<script>
    import BoxQuestions from "../components/BoxQuestions.vue"
    import questions from "../data/questions.json"

    export default {
        name: "Questions",
        components: {
            BoxQuestions
        },
        data: function () {
            return {
                questions: questions
            }
        }
    }
</script>

    