<template>
    <div class=selectBox>
        <div class="selectBoxHeader">
            <h3>{{lang==='en'?'Compare with another program':'Jämför med ett annat program'}}</h3>
            <button class="closeButton" @click="$emit('close')">X</button>
        </div>
        <!--Disabled är en inbyggd funktion som gör den ocklickbar-->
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
        .selectBox{
            position:fixed;
            top:50%;
            left:50%;
            background-color:linen ;

        }
        .selectBoxHeader{
            margin-bottom:16px;
        }
        .programGrid{
            display:grid;
            grid-template-columns: repeat(3,1fr);
            gap:1em
        }
        .programBox{
            color:white;
            border:2px;
            background-color: indianred ;
        }
    </style>

   

    
