<script>
import { RouterView } from 'vue-router'
import Logo from './components/Logo.vue'
import Breadcrumbs from './components/Breadcrumbs.vue'
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
    name: 'App',
    components: {
        RouterView,
        Breadcrumbs,
        Logo
    },

    data: function () {
        return {
            uiLabels: {},
            lang: localStorage.getItem( "lang") || "en" 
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

<template>
  <header>
    <Logo class="logoPosition"/>
    <h1>CivilKompassen</h1>
    <button class="langButton" v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    </header>
    <div class="breadcrumbs">
      <Breadcrumbs/>
    </div>
  <RouterView v-bind:uiLabels="uiLabels"/>
</template>

<style scoped>

header {
  position: relative;
  background-color: rgb(40, 207, 230);
  width: 100%;
  text-align: center;
  margin: 0.2em 0;
  padding: 0.5em 0;
}

.logoPosition {
  position: absolute;
  top: 25%;
  left: 0.5em;
}

header h1 {
  font-size: 3em;
  color: black;
  font-family: 'Times New Roman', serif;

}
@media screen and (max-width: 50em) {
  header h1 {
    font-size: 2em;
    padding: 0.5em;
  }
}

.langButton {
  position: absolute;
  top: 1em;
  right: 1em;
  background-color: rgb(182, 241, 241);
  color: black;
  border: none;
  padding: 0.3em 0.3em;
  cursor: pointer;
  font-size: 1em;
  border-radius: 0.5em;
}
.langButton:hover {
  cursor: pointer;
  background-color: lightpink;
}
.breadcrumbs {
  text-align: left;
  padding: 0.2em 0.7em;
}


</style>
