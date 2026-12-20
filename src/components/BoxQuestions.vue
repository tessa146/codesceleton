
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
        border: 3px ;
        padding: 20px;
    }

    .alternatives{
        text-align: left;
    }
    
</style>