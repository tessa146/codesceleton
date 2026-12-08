<template>
  <ResponsiveNav v-bind:hideNav="hideNav">
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
  </ResponsiveNav>
  <header>
    <h1>Hitta rätt utbildning för dig</h1>
    </header>
    <main>
      <section id="startQuiz">
        <StartQuizButton
          v-bind:title="'Ta Quiz'"
          v-bind:description="'Hitta rätt utbildning för dig genom att ta vårt quiz!'" />
          <!--LÄGG TILL DETTA: v-bind:link="'/quiz/'" -->
      </section>
      <section id="chooseSelf">
        <ChooseSelfButton
          v-bind:title="'Välj själv'"
          v-bind:description="'Välj själv bland våra utbildningar och hitta den som passar dig bäst!'"
          v-bind:link="'/compare/'" />
          </section>
    </main>
</template>

<script>
import StartQuizButton from '@/components/startQuizButton.vue';
import ChooseSelfButton from '@/components/chooseSelfButton.vue';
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
      newPollId: "",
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
    toggleNav: function () {
      this.hideNav = ! this.hideNav;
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

  }
  .logo {
    text-transform: uppercase;
    letter-spacing: 0.25em;
    font-size: 2.5rem;
    color: rgb(255, 255, 255);
    padding-top:0.2em;
  }
  .logo img {
    height:2.5rem;
    vertical-align: bottom;
    margin-right: 0.5rem; 
  }
  .hamburger {
    color:rgb(255, 255, 255);
    width:1em;
    display: flex;
    align-items: center;
    justify-content: left;
    padding:0.5rem;
    top:0;
    left:0;
    height: 2rem;
    cursor: pointer;
    font-size: 1.5rem;
  }

@media screen and (max-width:50em) {
  .logo {
    font-size: 5vw;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hamburger::before {
    content: "☰";
  }
  .close::before {
    content: "✕";
  }
  .hide {
    left:-12em;
  }
}
</style>
