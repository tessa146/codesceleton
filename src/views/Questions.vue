
<template>

    <button class="langButton" v-on:click="switchLanguage" >
      {{ uiLabels.changeLanguage }}
    </button>

    <ResponsiveNav v-bind:hideNav="hideNav">
    </ResponsiveNav>

    <div>
        <h1>{{uiLabels.questionsTitle}}</h1>
        <p>{{uiLabels.questionsDescription}}</p>

        <div class="wrapper">
            <BoxQuestions v-for="question in uiLabels.questions" v-bind:question="question" v-bind:key="question.id" v-bind:maxChoices="uiLabels.maxChoices"/>
        </div>

        <router-link to="/ranking" class="compareButton">
            {{uiLabels.nextButton}}
        </router-link>

    </div>
</template>

<script>
    import BoxQuestions from "../components/BoxQuestions.vue"
    import ResponsiveNav from "@/components/ResponsiveNav.vue"
    import io from "socket.io-client"

    const socket = io("localhost:3000")

    export default {
        name: "Questions",

        components: {
            BoxQuestions,
            ResponsiveNav
        },

        data: function () {
            return {
                uiLabels: {},
                lang: localStorage.getItem( "lang") || "en",
                hideNav: true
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
   
        }
    }
</script>


<style scoped>
    .wrapper{
        display: grid;
        grid-template-columns: 1fr 1fr;
        max-width: 700px;
        margin: auto;
        gap: 100px;
    }
    @media screen and (max-width:60em){
        .wrapper{
        grid-template-columns: auto;
    }
}

.compareButton {
  text-decoration: none; /*tar bort understrykning*/
  display: inline-block;
  Background-color: lightblue;
  border-radius:9999px;
  font-size: 1.5em;
  padding:1em 2em;
  color: black;
  }
.compareButton:hover {
  cursor: pointer;
  background-color: lightpink;
}

.langButton {
  position: absolute;
  left: 0;
  height: 6em;
  width: 8em;

}

.langButton:hover {
  cursor: pointer;
  background-color: lightpink;
}
</style>