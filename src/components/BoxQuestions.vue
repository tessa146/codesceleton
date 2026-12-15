
<template>
    <div class="box">
        <h3>{{question.question}}</h3>

        <p>{{maxChoices}} {{question.max}}</p>

        <div v-for="alternative in question.alternatives" v-bind:key="alternative">
            <label> <!--Så man kan klicka på namnet och inte bara i boxen-->
                <input type="checkbox" v-bind:value="alternative" 
                v-model="selectedAlternatives" v-bind:disabled="selectedAlternatives.length >= question.max 
                && !selectedAlternatives.includes(alternative)">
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
        }
    }
</script>

<style scoped>
    .box{
        border: 3px solid black;
        padding: 20px;
        border-radius: 20px;
        
    }
    
</style>