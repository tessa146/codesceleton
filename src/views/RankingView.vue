<template>
    <h1> {{uiLabels.yourProgramRanking}} </h1>
    <section id="ranking">
      <div class="tableHead">
        <span>{{uiLabels.rankingColumn}}</span>
        <span>{{uiLabels.programColumn}}</span>
        <span>{{uiLabels.faqColumn}}</span>
      </div>

      <div class="tableRow" v-for="(program, index) in rankedPrograms" :key="index">
        <span>{{ index + 1 }}</span>
        <span>{{ uiLabels.program_nameinfo[program.id].shortName }}</span>
        <router-link :to="program.faq" class="faqButton">
          {{uiLabels.faqLink}}
        </router-link> 
      </div>

    </section>
      <router-link to="/compare/" class="compareButton">
      {{uiLabels.comparePrograms}}
      </router-link>
</template>


<script>
  import io from 'socket.io-client';
  const socket = io("localhost:3000");
    
    /*
   const favouriteSubjects=;
   const dislikeSubjects=; */
   
   export default {
    name: 'RankingView',
    props: ['uiLabels'],

    data(){
      return {
      rankedPrograms: []}
    },
    created: function (){
      socket.on('rankedPrograms', d => {
        this.rankedPrograms = d; 
      });
      
      socket.emit('rankingViewOpened');}
    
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
  grid-template-columns: 20% 55% 25%;
  padding: 0.5em;
  font-weight: bold;
  text-align:left;
  background-color: lightblue;
}
.tableRow {
  display: grid;
  grid-template-columns: 20% 55% 25%;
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

#ranking {
        border: 3px solid black;
        width: 80%;
        max-width: 700px;
        margin: 1.5rem auto;
        padding: 1.5rem;
        border-radius: 20px;
    }
</style>