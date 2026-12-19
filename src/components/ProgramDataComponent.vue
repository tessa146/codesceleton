<template>

<div v-if="programData" class="programColumn"> 
    <div class="headerBox">
        <h2> {{programData.name }} </h2>  
        <button id="changeProgramButton" @click="$emit('change-program')">
            {{uiLabels.compareViewButton}}</button> <!-- Fin knapp? se KTH:s hemsida -->
    </div>

    <div class="contained" id="description"> <!-- beskrivning av programmet -->
       {{ programData.description }}
    </div>
     
    <router-link :to="'/faq/'+programData.code" id="FAQbutton"> {{uiLabels.faqLink}}</router-link>

    
    <div class="contained">

        <h3> {{uiLabels.subjectOverviewHeader}} </h3>

    </div>


    <div> hej </div>

    <div class="contained" id="masters">
        <h3>{{uiLabels.masterHeader}}</h3>
    </div>


    <a :href="programData.studyPlanLink" target="_blank"> 
        {{uiLabels.studyplanLink}} </a>

    <div class="contained">

        bla <br> bla <br> bla 

    </div>
<!--"_blank" gör att länken öppnas i en ny flik-->
    <a :href="programData.programLink" target="_blank"> 
       {{uiLabels.programLink}}</a>

</div>

<div v-else>
    <p>Choose a program</p>
    <button @click="$emit('change-program')">Choose program </button>
</div>
    
</template>

<script>

export default{
    name: 'ProgramData',
    props: {
        programData: Object,
        wideScreen: Boolean, 
        uiLabels:Object
    },

    data: function () {
        return {

        }
    }
}


</script>

<style>

/* Tillfällig styling */

#FAQbutton{
    font-size: 0.9em;
    padding: 2%;
    margin: 5%;

    background-color: #a7b1f7;
    text-decoration: underline;
}

.aClass{
    background-color: #a7b1f7;
     color: #000000;
     border-radius: 5px;
     padding: 5%;
     margin: 5%;
     font-size: 110%;
     border: 3pt, dotted, yellowgreen;
}


/* semi-permanent styling */

/* Övergripande stil */

div{
    text-align: center;
}


 
/* Stil på klasser */

.contained{  
    /* står för objekt som är inuti den övergripande diven
    klass behöver läggas till manuellt för varje nytt objekt
    Anledning är att jag inte lyckades ta bort formateringen 
    för titel och FAQ-knapp */
    text-align: start;
}

.skinnyComponent{
    flex: 0 0 80%;
    scroll-snap-align: center;
}


/* har FlexBox för att kunna justera så att rubriker, beskrivningar tar upp lika mycket plats*/
.programColumn{
    display: flex;
    flex-direction: column;

}
.headerBox{
    display:flex;
    flex-direction:column;
    justify-content: space-between;
    align-items: center;
    min-height: 200px;
}
.headerBox h2{
   margin:2;
}


/* Stil på ID */
#changeProgramButton{
    padding:0.5rem;
    font-size:1rem;
    vertical-align: middle;
    margin-top: auto;
    border-radius:9999px;
    border:2px solid black;
    color:black;
    background-color: palevioletred;
}

#description{
    padding: 0.75em;
    flex-grow:1; /* fyller ut tomrum hos de kortaste beskrivningstexterna*/
}

#changeProgramButton:hover{
    cursor: pointer;
    background-color: khaki;
}


</style>