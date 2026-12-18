<template>
    <!--När man klcikar på att välja ett annat program så dyker rutan upp och bakgrunden blir lite blurrig-->
    <!--cliuck.self=$emit('close') gör att klickar man på bakgrunden så stängs rutan ned-->
    <div class="modalOverlay" @click.self="$emit('close')">
        <div class=selectBox>
            <div class="selectBoxHeader">
                <h3>{{lang==='en'?'Compare with another program':'Jämför med ett annat program'}}</h3>
                <button class="closeButton" @click="$emit('close')">X</button>
            </div>
        <!--Disabled är en inbyggd funktion som gör de valda programmen ocklickbara-->
            <div class="programGrid">
                <button v-for="code in availablePrograms"
            :key="code"
            class="programBox"
            :class="{selectedBox:selectedPrograms.includes(code)}"
            :disabled="selectedPrograms.includes(code)" 
            @click="$emit('select-program',code)"
                 > 
            <h4>{{ currentNameinfo[code].shortName }}</h4>
                </button>
            </div>
        </div>
    </div>
    
             
</template>

<script>
    import programNameInfoSV from '../../server/data/program_nameinfo_sv.json';
    import programNameInfoEN from  '../../server/data/program_nameinfo_en.json';

    export default{
        name: 'ProgramSelector',
        props:{
            availablePrograms:{
                type:Array,
                required:true
            },
            selectedPrograms:{
                type:Array,
                required:true
            },
            lang:{
                type:String,
                default:'en'
            }

        }, 
        computed:{
            currentNameinfo(){
                return this.lang==='en' ? programNameInfoEN: programNameInfoSV
            }
        }
    }


    </script>

    <style>

        .modalOverlay{
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .selectBox{
            position:relative;
            background-color:linen ;
            padding: 1rem;
            border-radius: 10px;
            width:90%;

        }
        .selectBoxHeader{
            margin-bottom:16px;
            font-size: 1.5rem;
        }
        .programGrid{
            display:grid;
            grid-template-columns: repeat(3,1fr);
            gap:1em;
        }
        .programBox{
            color:black;
            border:2px;
            background-color: indianred;
            border-radius: 7px;
            cursor:pointer;
            margin:1rem; 
            font-size: 0.75rem;
            
        }
        .closeButton{
            position:absolute;
            top:15px;
            right: 12px;
            font-size: 1.5rem;

        }
        .closeButton:hover{
            cursor:pointer;
            background-color:indianred
        }
        .selectedBox{
            border:3px solid black;
            opacity: 0.75;
        }

       
    </style>

   

    
