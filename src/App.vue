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
  background-color: ivory;
  width: 100%;
  text-align: center;
  margin: 0.2em 0;
  padding: 0.5em 0;
}

.logoPosition {
  position: absolute;
  top: 50%;
  left: 0.5em;
  transform: translateY(-50%);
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
  background-color:ivory;
  color: black;
  border: 1px solid black;
  padding: 0.3em 0.3em;
  cursor: pointer;
  font-size: 1em;
  border-radius: 0.5em;
}

@media screen and (max-width: 50em) {
  .langButton {
    font-size: 0.7em;
    padding: 0.2em 0.3em;
  }
}
.langButton:hover {
  cursor: pointer;
  background-color: hotpink;
}
.breadcrumbs {
  text-align: left;
  padding: 0.2em 0.7em;
  color:black;
}
.breadcrumbs:deep(a){
  color:navy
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
  background-color: ivory;
  border-radius:9999px;
  border:none;
  font-size: 1.5em;
  padding:0.8em 1.5em;
  margin:1em;
  color: black;
  cursor:pointer;
  font-weight: bold;
  }
  .primaryButton:hover{
    background-color: hotpink;
  }
  .linksButtons{
    text-decoration: none;
    display: inline-block;
    background-color: ivory;
    color: black;
    border-radius:9999px;
    padding: 0.6em 1.5em;;
    margin:1em auto;
    font-weight: bold;
    width: fit-content;
    align-self: center;
    justify-self: center;
  }

  .linksButtons:hover{
    background-color: hotpink;
  }

  .linksButtons::after{
    content: "→";
    padding-left: 0.5em;
  }

</style>
