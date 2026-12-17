<template>
<header>
    <h1> konstant header </h1>
</header>

<nav> 
    <h2> Nav för menyrad </h2>
</nav>

<h1> Jämför utbildningar </h1>

<div :class="{
    compareContainer: true,
    wideView: wideScreen,
    skinnyView: !wideScreen
    }">

    <!--css för komponenter finns i ProgramDataComponent
    klassdeklarationen skulle kunna flyttas till komponent 
    men vet ej hur man gör-->
    <ProgramData 
        :programData="buildProgramData(selectedProgramcode[0])"
        :class="{ 
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"
   
    @change-program="activeProgram=0"/> 
    <!--@ betyder v-on och lyssnar på när någon klickar jämför med annat program på kolumn 0-->
    <ProgramData 
    :programData="buildProgramData(selectedProgramcode[1])"
    :class="{
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"
    @change-program="activeProgram=1"/>
    <ProgramData 
        :programData="buildProgramData(selectedProgramcode[2])"
        :class="{
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"
    @change-program="activeProgram=2"/>
   
</div>

<!--När man klickar på ett program skickas det valda porgrammets kod till replace-program, och klickar man x stängs programmet och activeProgram blir null-->
<ProgramSelector v-if="activeProgram !==null"
:availablePrograms="allPrograms"
:selectedPrograms="selectedProgramcode"
:lang="lang"
@select-program="replaceProgram" 
@close="activeProgram=null" 
/>

<button v-on:click=toggleWideScreen> Toggle wideScreen </button>
<p> wideScreen: {{ this.wideScreen }} </p>

<footer>
    <h3> konstant footer </h3>
</footer>

</template>

<script>
    import io from 'socket.io-client';
    import ProgramData from '/src/components/ProgramDataComponent.vue'
    import ProgramSelector from '/src/components/ProgramSelector.vue'
    import engProgramData from '../../server/data/eng_data/eng_program_data.json'
    import descriptionDataSV from '../../server/data/program_description_sv.json'
    import descriptionDataEN from '../../server/data/program_description_en.json'
    import programNameInfoSV from '../../server/data/program_nameinfo_sv.json'
    import programNameInfoEN from '../../server/data/program_nameinfo_en.json'

    const socket=io("localhost:3000");

    export default{
        components: {
            ProgramData,
            ProgramSelector
        },
        
        data: function () {
            return {
                lang: localStorage.getItem( "lang") || "en",
                uiLabels: {},
                activeProgram: null, //håller koll på vilket program som ska bytas ut och om selectorn ska vara öppen
                rankedPrograms:['TIE2Y', 'TTM2Y', 'TKT2Y', 'TTF2Y', 'TST2Y', 'TES2Y', 'TMB2Y', 'TMA2Y'],
                selectedProgramcode: [null, null,null], //håller koll på vilka program som är valda
                wideScreen: true
            }
        },
        computed:{
            currentDescription(){//returnerar beskrivning på valt program beroende på språk
                return this.lang === "en" ? descriptionDataEN : descriptionDataSV;
            },
            currentNameinfo(){
                return this.lang=== "en" ? programNameInfoEN: programNameInfoSV
            },
            allPrograms(){//returnerar alla program 
                return Object.keys(this.currentNameinfo)
            }
        
        },
      
        created(){
            socket.on( "uiLabels", labels => this.uiLabels = labels );
            socket.emit( "getUILabels", this.lang );
            if(this.rankedPrograms && this.rankedPrograms.length >0){//Vet inte än om ranked programs arrayen är tom eller null om quiz ej körs
                this.selectedProgramcode = this.rankedPrograms.slice(0,3);
            }
        },
    
        methods: {
            buildProgramData(programCode){//returnerar programdata för valt program
                if(!programCode){
                    return null
                }
                return {
                    code: programCode,
                    name: this.currentNameinfo[programCode].name,
                    description: this.currentDescription[programCode],
                    studyPlanLink:engProgramData[programCode].study_plan,
                    programLink: engProgramData[programCode].program_link 
                }
            },
            replaceProgram(newCode){
                this.selectedProgramcode[this.activeProgram]=newCode;
                this.activeProgram=null;
            },
            toggleWideScreen: function () {
                this.wideScreen = !this.wideScreen;
            },
            switchLanguage: function() {
                if (this.lang === "en") {
                this.lang = "sv";
                } else {
                this.lang = "en";
                }
                localStorage.setItem("lang", this.lang);
                socket.emit("getUILabels", this.lang);
            },
        }
    }

</script>

<style>

header, nav, footer{
     background-color: darksalmon;
     color: #000000;
     border-radius: 5px;
     border: 3pt, dotted, yellowgreen;
}

.compareContainer{ /*behandla globalt*/
    margin: 2%;

}

.wideView{
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    
}

.skinnyView{
    width: 96%;
    display: flex;
    
    overflow-x: scroll;
    scroll-snap-type: x mandatory;
}
</style>

