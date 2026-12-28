<template>

<div v-if="programData" class="programColumn"> 
    <div class="headerBox">
        <h2> {{programData.nameinfo.name }} </h2>  
        <button id="changeProgramButton" class="primaryButton"    @click="$emit('change-program')">
            {{uiLabels.compareViewButton}}</button> <!-- Fin knapp? se KTH:s hemsida -->
    </div>

    <div class="contained roundedBox" id="description"> <!-- beskrivning av programmet -->
       {{ programData.description }}
    </div>
     
    <router-link :to="'/faq/'+programData.code" id="FAQbutton" class="linksButtons"> {{uiLabels.faqLink}}</router-link>

    
    <div class="contained roundedBox" id="subjectContainer">

        <h3> {{uiLabels.subjectOverviewHeader}} </h3>

        <div class="oneSubject"
         v-for="[subject, amount] of Object.entries(programData.data.classifications)">
                
            <div v-if="amount*100 > 4" class="coloredBox" :style="{height: amount*this.subjectBoxSize + 'px', backgroundColor: programData.colors[subject]}"></div>

            <div v-else class="coloredBox" :style="{height: 0.04*subjectBoxSize + 'px', backgroundColor: programData.colors[subject]}"></div>

            <div class="subjectText">
                {{ uiLabels.classification_labels[subject] }} {{ Math.round(amount*100) }}%
            </div>
        </div> 

        <br>

    </div>

    <a :href="programData.data.study_plan" target="_blank" class="linksButtons"> 
        {{uiLabels.studyplanLink}} </a>

    <div class="contained roundedBox" id="masters">

        <h3>{{uiLabels.masterHeader}}</h3>

        <ul>
            <li v-for="master of programData.data.masters">
                {{ uiLabels.masterLabels[master] }}
            </li>

        </ul>
        

    </div>

<!--"_blank" gör att länken öppnas i en ny flik-->
    <a :href="programData.data.course_website" target="_blank" class="linksButtons"> 
       {{uiLabels.programLink}}</a>

</div>

<div v-else>
    <div class="headerBox">
        <h2> {{uiLabels.noProgramHeader}} </h2>  
        <button id="changeProgramButton" @click="$emit('change-program')">
            <span class="pinkPlus">+</span>
            {{uiLabels.noProgramButtonText}}</button> <!-- Fin knapp? se KTH:s hemsida -->
    </div>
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
            subjectBoxSize: 500
        }
    }
}


</script>

<style scoped>

/* Tillfällig styling */



/* semi-permanent styling */

/* Övergripande stil */

div{
    text-align: center;
}

h3{
    text-align: center;
}

 
/* Stil på klasser */

.contained{  
    /* står för objekt som är inuti den övergripande diven
    klass behöver läggas till manuellt för varje nytt objekt
    Anledning är att jag inte lyckades ta bort formateringen 
    för titel och FAQ-knapp */
    text-align: start;
    margin: 1em;
}

.skinnyComponent{
    scroll-snap-align: center;
}
/*Lägger tll kantinjer på höger sida för wide view förutom sista*/
.wideComponent:not(:last-child){
    border-right: 0.20em solid rgba(0,0,0,0.2);
}

/*Gör så att den längsta beskrivningen, stapeldiagrammet bestämmer höjden på alla saktioner*/
.wideComponent.programColumn, .skinnyComponent.programColumn{
    display:grid;
    grid-row:span 7;/*7 är antalet barn i komponenten dvs antal rader*/
    grid-template-rows: subgrid;
}
/* har FlexBox för att kunna justera så att rubriker, beskrivningar tar upp lika mycket plats*/
.programColumn{
    display: flex;
    flex-direction: column;
    height:100%
}
.headerBox{
    display:flex;
    flex-direction:column;
    justify-content: space-between;
    align-items: center;
}
.headerBox h2{
   margin:7px;
}

.oneSubject{
    display: grid;
    grid-auto-columns: 1fr 1fr;
}

.coloredBox{ 
    grid-column: 1/span 1;
    margin: 3pt 5pt 3pt 10pt; /*mer utrymme till vänster och mindre uppåt och neråt*/
}

.subjectText{
    font-size: 0.8em;
    grid-column: 2/span 1;
    display: flex;
    justify-content: center;
    align-items: center;
}


/* Stil på ID */

#subjectContainer{
    padding: 0.3em;
}

#changeProgramButton{
    padding:0.5rem;
    width: 15em;
    max-width: 90%;
    min-height: 3.5em;
    font-size:1rem;
    align-self: center;
    margin-top: 0.5rem;
    border-radius:9999px;
    border:2px solid black; 
    box-shadow: 3px 3px 0px black;
}

#description{
    padding: 0.75em;
}
#changeProgramButton:hover{
    cursor: pointer;
    background-color: hotpink;
}
#masters{
    flex-grow:1;
    padding: 0.7em;

}

#masters ul{
    padding-left: 2em;
    padding-right: 2em;
}
.pinkPlus{
    color: hotpink;
    font-size: 1.5em;
    font-weight: bold;
    margin-right: 0.3em;
}
#changeProgramButton:hover .pinkPlus{
    color: ivory;
}

</style>