<template>
  
    <h1> {{uiLabels.yourProgramRanking}} </h1>
    <section id="ranking" class="roundedBox">
      <div class="tableHead">
        <span>{{uiLabels.rankingColumn}}</span>
        <span>{{uiLabels.programColumn}}</span>
        <span>{{uiLabels.faqColumn}}</span>
      </div>

      <div class="tableRow" v-for="(program, index) in rankedPrograms" :key="index">
        <span>{{ index + 1 }}</span>
        <span>{{ uiLabels.program_nameinfo[program.id].shortName }}</span>
        <router-link :to="'/faq/'+program.id" class="faqButton">
          {{uiLabels.faqLink}}
        </router-link> 
      </div>

    </section>
      <router-link to="/compare/" class="primaryButton">
      {{uiLabels.nextButton}}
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


<style scoped>
.tableHead {
  display: grid;
  grid-template-columns: 20% 55% 25%;
  padding: 0.5em;
  font-weight: bold;
  text-align:left;
  font-size: 1.2em;
  border-bottom:2px solid black;
  
}
.tableRow {
  display: grid;
  grid-template-columns: 20% 55% 25%;
  padding: 1em;
  text-align:left;
}
.faqButton {
  font-size: 1em;
  color:navy;
}
.faqButton:hover {
  cursor: pointer;
}
.faqButton:visited{
  color:hotpink;
}

#ranking {
        width: 80%;
        max-width: 700px;
        margin: 1.5rem auto 0.2rem;
        padding: 1.5rem;
    }
</style>