<template>
    <div class="breadcrumbs" v-if="trail.length>0">
    <div class="backButton" v-if="trail.length>1">
        <router-link
            :to="trail[trail.length -2].path"
            class="crumbLink backarrow"
            aria-label="Back">
            ← {{uiLabels.backButton}}
        </router-link>
        </div>
        <!--loopar igenom alla besökta sidor som ligger i arrayen trail-->
        <span v-for="(crumb, index) in trail" :key="crumb.path">
            <!--Skapar en länk till varje hemsida man besökt, men inte den man är på -->
            <router-link 
            v-if="index < trail.length - 1" :to="crumb.path" class="crumbLink">
                {{ getLabel(crumb) }}
            </router-link>
            <!--den sida man står på ska bara visa namnet inte en länk-->
            <span v-else class="crumbCurrent">
                {{ getLabel(crumb) }}
            </span>
            <!--Skriver snedstreck mellan namnen-->
            <span v-if="index < trail.length - 1"> / </span>
        </span>
    </div>
</template>


<script>
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: 'Breadcrumbs',
        data() {
            return {
                uiLabels: {},
                trail: JSON.parse(sessionStorage.getItem('trail')) || [],
                lang: localStorage.getItem("lang") || "en"
            }
    },
    
    watch:{
        $route(to) {
            this.lang = localStorage.getItem("lang") || "en";
            socket.emit("getUILabels", this.lang);
            this.updateTrail(to);
        }
    },

    created(){
        socket.on( "uiLabels", labels => this.uiLabels = labels );
        socket.emit( "getUILabels", this.lang );
        this.updateTrail(this.$route);
    },
    methods:{
        getLabel(crumb){
            return this.uiLabels[crumb.key];
        },
        updateTrail(route){
            //när man börjar på startsidan så ska det stå start istället för / eftersom trailarrayen är tom
            if(route.path==='/'){
                this.trail=[{key: "crumbStart", path:"/"}];
            }
            else{
                //om man inte är på startsidan så ska trailarrayen uppdateras med den nya sidan man besökt-->
                const existingIndex = this.trail.findIndex(crumb => crumb.path === route.path);
                //om man har besökt sidan tidigare så ska den sidan och alla sidor efter den tas bort från trailarrayen-->
                if(existingIndex !== -1){
                    this.trail = this.trail.slice(0,existingIndex + 1);
                }
                //om man inte har besökt sidan tidigare så ska den sidan läggas till i trailarrayen
                else{
                    const routeName=route.meta.title || route.name;
                    this.trail.push({key: routeName, path: route.path});
                }
            }
            //trailarrayen ska sparas i sessionStorage så att den finns kvar när man byter sida-->
            sessionStorage.setItem('trail', JSON.stringify(this.trail));
        }
    },
}
</script>


<style>
    .crumbLink{
    text-decoration:none;
}


</style>
