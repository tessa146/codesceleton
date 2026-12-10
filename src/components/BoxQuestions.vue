<template>
    <div>
        <h3>{{question.question}}</h3>

        <p>Välj max {{question.max}} alternativ</p>

        <div v-for="alternative in question.alternatives" v-bind:key="alternative">
            <label> <!--Så man kan klicka på namnet och inte bara i boxen-->
                <input type="checkbox" v-bind:value="alternative">
                {{alternative}}
            </label>
        </div>
    </div>
</template>

<script>
    export default{
        name: "BoxQuestions",
        props:{
            question: Object
        }
    }
</script>