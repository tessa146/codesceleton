<template>

<div v-if="programData" class="programColumn"> 

    <Teleport to="body">
    <Transition>
    <div v-if="popupOpen" id="popupWindow" class="roundedBox"
    :style="{top: popupPosition.top + 'px',
            left: popupPosition.left + 'px'}">
        
        <h3> {{ uiLabels.classification_labels[hoverSubject] }} </h3>
        
        <hr>
        
        <ul v-for="course of Object.values(programData.data.subject_courses[hoverSubject])">
            <li class="courseList"> {{ uiLabels.courseNames[course.id]}}: {{ course.credits }} {{ uiLabels.credits }} </li>
        </ul>
    
    </div>
    </Transition>
    </Teleport>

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

         

        <div class="oneSubject" v-for="classification of sortedSubjects">
                
            <div v-if="classification.amount*100 > 4" 
                @mouseenter="mouseEnter(classification.subject, $event.currentTarget)" 
                @mouseleave="mouseLeave()"
                class="coloredBox" 
                :style="{
                    height: classification.amount*this.subjectBoxSize + 'px', 
                    backgroundColor: programData.colors[classification.subject]
                    }" ></div>

            <div v-else 
                @mouseenter="mouseEnter(classification.subject, $event.currentTarget)" 
                @mouseleave="mouseLeave()"
                class="coloredBox" 
                :style="{
                    height: 0.04*subjectBoxSize + 'px', 
                    backgroundColor: programData.colors[classification.subject]
                    }"></div>

            <div class="subjectText">
                {{ uiLabels.classification_labels[classification.subject] }} {{ Math.round(classification.amount*100) }}%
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
            subjectBoxSize: 500,
            popupOpen: false,
            hoverSubject: null,
            hoverElement: null,

            popupPosition: {top: 0, left:0},

            sortedSubjects: [] 
        }
    },

    mounted() {
        window.addEventListener('scroll', this.updatePopupPos);
    },

    beforeUpdate(){

        this.sortedSubjects = []
        
        if (this.programData != null){

            for (let [oneSubject, oneAmount] of Object.entries(this.programData.data.classifications)){
                let obj = {
                    subject: oneSubject,
                    amount: oneAmount
                };
            this.sortedSubjects.push(obj);
            }

            this.sortedSubjects.sort(function (a, b){return b.amount - a.amount});
        }
        
    },

    beforeUnmount() {
        window.removeEventListener('scroll', this.updatePopupPos);
    },

    methods: {
        mouseEnter (subject, element) {
            this.popupOpen = true;
            this.hoverSubject = subject;
            this.hoverElement = element

            this.updatePopupPos();
        },

        mouseLeave () {
            this.popupOpen = false;
            this.hoverSubject = null;
            this.hoverElement = null
        },

        updatePopupPos () {
            if(this.hoverElement != null){
                const pos = this.hoverElement.getBoundingClientRect()

                this.popupPosition = {
                top: pos.top - 40,
                left: pos.right + 20
                }
            }
        },

    }
}


</script>

<style scoped>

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
    margin: 3pt 5pt 3pt 15pt; /*mer utrymme till vänster och mindre uppåt och neråt*/
    transition: margin 0.15s ease-in-out; 
    box-shadow: rgba(0, 0, 0, 0.4) 0px 1px 4px;
}

.coloredBox:hover{
    margin: 3pt -4pt 3pt 6pt;
}

.subjectText{
    font-size: 0.8em;
    grid-column: 2/span 1;
    display: flex;
    justify-content: center;
    align-items: center;
}

.courseList{
    font-size: 0.85em;
    margin: -7pt 7pt;
    text-align: left;
}

/* transition på popupWindoww */
.v-enter-active {
  transition: opacity 0.5s ease;
}

.v-leave-active{
    transition: opacity 0.3s ease;
}

.v-enter-from, .v-leave-to {
  opacity: 0;
}


/* Stil på ID */

#popupWindow{
    border: 2px solid black;
    margin: 1em;
    padding: 5pt;
    position: fixed;
    z-index: 1;
    box-shadow: 3px 3px 0px black;
}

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