<template>
    

<h1> {{uiLabels.compareViewHeader}} </h1>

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
        :uiLabels="uiLabels"
        :class="{ 
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"
   
    @change-program="activeProgram=0"/> 
    <!--@ betyder v-on och lyssnar på när någon klickar jämför med annat program på kolumn 0-->
    <ProgramData 
    :programData="buildProgramData(selectedProgramcode[1])"
    :uiLabels="uiLabels"
    :class="{
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"
    @change-program="activeProgram=1"/>
    <ProgramData 
        :programData="buildProgramData(selectedProgramcode[2])"
        :uiLabels="uiLabels"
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
:uiLabels="uiLabels"
@select-program="replaceProgram" 
@close="activeProgram=null" 
/>

</template>

<script>
    import io from 'socket.io-client';
    import ProgramData from '/src/components/ProgramDataComponent.vue'
    import ProgramSelector from '/src/components/ProgramSelector.vue'
    import engProgramData from '../../server/data/eng_data/eng_program_data.json'
   
    const socket=io("localhost:3000");

    export default{
        components: {
            ProgramData,
            ProgramSelector
        },
        props:['uiLabels'],
        
        data: function () {
            return {
                activeProgram: null, //håller koll på vilket program som ska bytas ut och om selectorn ska vara öppen
                
                //behåller denna tillfälligt för jag tror sidan kommer att krascha om det inte
                //finns ngn data, men om man gör quizet borde de inte laddas in i denna ordning
                rankedPrograms: [],
                selectedProgramcode: [null, null,null], //håller koll på vilka program som är valda
                wideScreen: window.matchMedia("(width > 60em)").matches
            }
        },
        computed:{
            allPrograms(){//returnerar alla program 
                return Object.keys(this.uiLabels.program_nameinfo)
            }
        },
      
        created(){
            if (this.$route.query.chooseYourself !== "true"){
            //tar emot array och sparar om den är inte är tom
                socket.on('rankedPrograms', d => {
                    if (d.length > 0){
                        for (let i = 0; i < 3; i++){
                            this.selectedProgramcode[i] = d[i].id;
                        }
                    }
                });

            //berättar att ngn vill ha rankningsinfo
            socket.emit('rankingViewOpened');
            }
            console.log(this.rankedPrograms);

            window.addEventListener("resize", this.toggleWideScreen);
        },

        unmounted: function () {
            window.removeEventListener("resize", this.toggleWideScreen);
},
    
        methods: {
            buildProgramData(programCode){//returnerar programdata för valt program
                if(!programCode){
                    return null
                }
                return {
                    data: engProgramData[programCode],
                    nameinfo: this.uiLabels.program_nameinfo[programCode],
                    description: this.uiLabels.program_description[programCode],

                    code: programCode,
                    studyPlanLink:engProgramData[programCode].study_plan,
                    programLink: engProgramData[programCode].course_website
                }
            },
            replaceProgram(newCode){//tar emot det program man klickat på i ProgramSelector och 
                this.selectedProgramcode[this.activeProgram]=newCode;//this.activeProgram håller koll på vilken kolumn
            },
            toggleWideScreen: function () {
                this.wideScreen = window.matchMedia("(width > 60em)").matches;
            },
            
        }
    }

</script>

<style scoped>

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
    display: grid;
    grid-template-columns: 100% 100% 100%;
    overflow-x: scroll;
    scroll-snap-type: x mandatory;
    padding-bottom: 3em;
}
</style>

