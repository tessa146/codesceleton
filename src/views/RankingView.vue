<template>
  <button class=langButton v-on:click="switchLanguage" >
      {{ uiLabels.changeLanguage }}
  </button>

  <ResponsiveNav v-bind:hideNav="hideNav">
  
  </ResponsiveNav>

    <h1> {{uiLabels.yourProgramRanking}} </h1>
    <section id="ranking">
      <div class="tableHead">
        <span>{{uiLabels.rankingColumn}}</span>
        <span>{{uiLabels.programColumn}}</span>
        <span>{{uiLabels.faqColumn}}</span>
      </div>

      <div class="tableRow" v-for="(program, index) in rankedPrograms" :key="index">
        <span>{{ index + 1 }}</span>
        <span>{{ program.name }}</span>
        <router-link :to="program.faq" class="faqButton">
          FAQ
        </router-link> 
      </div>
    </section>
      <router-link to="/compare/" class="compareButton">
      {{uiLabels.comparePrograms}}
      </router-link>
</template>


<script>
  import ResponsiveNav from '@/components/ResponsiveNav.vue';
  import io from 'socket.io-client';
  const socket = io("localhost:3000");
    
    /*
   const favouriteSubjects=;
   const dislikeSubjects=; */
   export default {
    name: 'RankingView',
    components: {
      ResponsiveNav
    },
    data(){
      return {
        uiLabels: {},
      lang: localStorage.getItem( "lang") || "en",
      hideNav: true,
    rankedPrograms:[{name: "Civilingenjör i datateknik", faq: "/faq"},
  {name: "Civilingenjör i maskinteknik", faq: "/faq"},
  {name: "Civilingenjör i elektroteknik", faq: "/faq"},
  {name: "Civilingenjör i kemiteknik", faq: "/faq"},
  {name: "Civilingenjör i byggteknik", faq: "/faq"},
  {name: "Civilingenjör i miljöteknik", faq: "/faq"},
  {name: "Civilingenjör i teknisk fysik", faq: "/faq"},
  {name: "Civilingenjör i teknisk kemi", faq: "/faq"},
  {name: "Civilingenjör i industriell ekonomi", faq: "/faq"},
  {name: "Civilingenjör i bioteknik", faq: "/faq"}
   ]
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
   
  
   /*computeRanking(favouriteSubjects, dislikeSubjects);*/

</script>


<style>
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
.tableHead {
  display: grid;
  grid-template-columns: 15% 60% 25%;
  padding: 0.5em;
  font-weight: bold;
  text-align:left;
  background-color: lightblue;
}
.tableRow {
  display: grid;
  grid-template-columns: 15% 60% 25%;
  padding: 0.5em;
  text-align:left;
}
.faqButton {
  font-size: 1em;
  padding:0.5em 1em;
}
.faqButton:hover {
  cursor: pointer;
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