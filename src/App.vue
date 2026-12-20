<script>
import { RouterView } from 'vue-router'
import Breadcrumbs from './components/Breadcrumbs.vue'
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
    name: 'App',
    components: {
        RouterView,
        Breadcrumbs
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
    <!--logga-->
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
  background-color: ivory;
  width: 100%;
  text-align: center;
  margin: 0.2em 0;
  padding: 0.5em 0;
}
header h1 {
  font-size: 3em;
  color: black;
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

<style> 
 @import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');
   /**/
  body{
        background: linear-gradient(90deg, #B3E5F5, #97E6B3, #F0EEC2);
        font-family: "Work Sans", sans-serif;
    }
  .roundedBox{
    border-radius: 17px;
    background-color: ivory;
  }
  .primaryButton{
  text-decoration: none; /*tar bort understrykning*/
  display: inline-block;
  Background-color: ivory;
  border-radius:9999px;
  font-size: 1.5em;
  padding:1em 2em;
  margin:1em;
  color: black;
  cursor:pointer;
  }
  .primaryButton:hover{
    background-color: hotpink;
  }

</style>
