<template>
  <div class="startPage">
  <button class="langButton" v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
  <ResponsiveNav v-bind:hideNav="hideNav">
  </ResponsiveNav>
  <header>
    <h1>{{ uiLabels.startPageTitle }}</h1>
    </header>
    <main>
      <section id="startQuiz">
        <StartQuizButton
          v-bind:description="uiLabels.startQuizDescription"
          v-bind:buttonText="uiLabels.startQuizButtonText"
          v-bind:link="'/questions/'"/> 
      </section>
      <section id="chooseSelf">
        <ChooseSelfButton
          v-bind:description="uiLabels.chooseSelfDescription"
          v-bind:buttonText="uiLabels.chooseSelfButtonText"
          v-bind:link="'/compare/'" />
          </section>
    </main>
  </div>
</template>

<script>
import StartQuizButton from '@/components/StartQuizButton.vue';
import ChooseSelfButton from '@/components/ChooseSelfButton.vue';
import ResponsiveNav from '@/components/ResponsiveNav.vue';
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'StartView',
  components: {
    ResponsiveNav,
    StartQuizButton,
    ChooseSelfButton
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
    }
  }
}
</script>

<style scoped>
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
    text-shadow: 0.1em 0.1em 0.3em #000000;
    font-family: 'Times New Roman', serif;
  }
  .startPage {
    background-color: rgb(248, 250, 227);
    min-height: 100vh;  /*bakgrundsfärg till 100 procent av det synliga fönstret*/
  }
    
  main {
    display: grid;
    grid-template-columns: auto auto;
    margin: 2em 2em 0 2em;
  }
  
  #startQuiz, #chooseSelf {
    display: grid;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 2em;
    margin: 2em;
    background-color: rgb(186, 50, 50);
    color: white;
    border-radius: 1em;
    box-shadow: 0.5em 0.5em 1em #000000;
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
  
@media screen and (max-width:60em) {
  main {
    grid-template-columns: auto;
  }
 
}
</style>
