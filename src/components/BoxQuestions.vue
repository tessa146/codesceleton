
<template>
    <div class="box roundedBox">
        <h3>{{question.question}}</h3>

        <p>{{maxChoices}} {{question.max}}</p>

        <div class="alternatives" v-for="[value, alternative] of Object.entries(question.alternatives)" v-bind:key="alternative">
            <label> <!--Så man kan klicka på namnet och inte bara i boxen-->

                <input 
                type="checkbox" 
                v-bind:value="value" 
                v-model="selectedAlternatives" 
                v-on:change="quizAnswers" 
                v-bind:disabled="selectedAlternatives.length >= question.max 
                && !selectedAlternatives.includes(value)">
                
                {{alternative}}

            </label>
        </div>
    </div>
    
</template>

<script>
    export default{
        name: "BoxQuestions",
        props:{
            question: Object,
            maxChoices: String
        },
        data: function(){
            return{
                selectedAlternatives: []
            }
        },

        methods:{
            quizAnswers: function(){
                this.$emit('quiz-answers', this.question.id, this.selectedAlternatives)
            }
        }
    }
</script>

<style scoped>
    .box{
        padding: 20px;
    }

    .alternatives{
        text-align: left;
    }
    /*Behövde lägga till så att den ritar upp egna checkboxar istället för att*/
    /*bara använda inbyggda checkboxfunktionen, för att kunna lägga till en ram runt boxarna*/
    .alternatives input[type="checkbox"]{
    appearance:none;
    -webkit-appearance: none;
    width: 1.1rem;
    height: 1.1rem;
    border: 2px solid black;
    border-radius: 4px;
    cursor: pointer;
    vertical-align: middle;
    margin-right: 0.4rem;
    display: inline-grid;
    place-content: center;
  
    }
.alternatives input[type=checkbox]:checked {
    background-color: hotpink;
}

.alternatives input[type=checkbox]:checked::after {
    content: "✓";
    color: black;
    font-size: 0.85rem;
    font-weight: bold;
}
    
</style>