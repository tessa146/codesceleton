<template>
  <div class="startPage">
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

export default {
  name: 'StartView',
  props: ['uiLabels'],
  components: {
    StartQuizButton,
    ChooseSelfButton
  }
}
</script>

<style scoped>

.startPage {
    min-height: 100vh;  /*bakgrundsfärg till 100 procent av det synliga fönstret*/
  }

  header {
    width: 100%;
    display: grid;
    text-align: center;
    padding: 1em 0; 
  }

  header h1 {
    font-size: 2em;
    color: black;
    font-family: 'Times New Roman', serif;
  }
  
  main {
    display: grid;
    grid-template-columns: auto auto;
    margin: 1em 1em 0 1em;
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
  
  
@media screen and (max-width:60em) {
  main {
    grid-template-columns: auto;
  }
 
}
</style>
