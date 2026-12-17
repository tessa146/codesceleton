<template>

<div v-if="programData"> 
    <h2> 
        {{programData.name }} 
         <button id="changeProgramButton" @click="$emit('change-program')">
            Compare with another program</button> <!-- Fin knapp? se KTH:s hemsida -->
    </h2> 


    <div class="contained"> <!-- beskrivning av programmet -->
       {{ programData.description }}
    </div>
     
    <router-link :to="'/faq/'+programData.code" id="FAQbutton"> Ask about the program! </router-link>

    <div class="contained">

        <h3> Ämnesfördelning </h3>

        bla <br> bla <br> bla 
    </div>

    <a :href="programData.studyPlanLink" target=""_blank> Se studieplan för programmet </a>

    <div class="contained">

        bla <br> bla <br> bla 

    </div>

    <a :href="programData.programLink" target="_blank"> 
        Läs mer på programhemsidan!</a>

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
        wideScreen: Boolean
    },

    data: function () {
        return {}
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


/* Stil på ID */

#changeProgramButton{
    vertical-align: middle;
    margin: 0 0 0 3%;
}

</style>