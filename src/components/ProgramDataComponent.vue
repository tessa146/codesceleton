<template>

<div> 

    <h2> Programnamn 
         <button id="changeProgramButton"> Välj annat program </button> <!-- Fin knapp? se KTH:s hemsida -->
    </h2> 


    <div class="contained"> <!-- beskrivning av programmet -->
        För att skapa ett hållbart samhälle krävs nya kunskaper, 
        innovativa tekniska lösningar och effektiv resursanvändning. 
        På Civilingenjörsprogrammet i miljö- och vattenteknik får du 
        kunskaperna och färdigheterna du behöver för att lösa dagens 
        och morgondagens utmaningar kring vatten och miljö. Programmet 
        är ett samarbete mellan Uppsala universitet och SLU, Sveriges 
        lantbruksuniversitet.
    </div>

    <button id="FAQbutton"> Fråga en student om programmet! </button>

    <div class="contained">

        <h3> Ämnesfördelning </h3>

        bla <br> bla <br> bla 

    </div>

    <a href="https://www.uu.se/utbildning/studieplan?query=10070"> Se studieplan för programmet </a>

    <div class="contained">

        bla <br> bla <br> bla 

    </div>

    <a href="https://www.uu.se/utbildning/program/civilingenjorsprogrammet-miljo-och-vattenteknik"> 
        Läs mer på programhemsidan!</a>

</div>
    
</template>

<script>

export default{
    name: 'ProgramData',
    props: {
        ProgramData: Object,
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