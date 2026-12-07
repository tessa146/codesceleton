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
    <ProgramData :class="{ 
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"/>
    <ProgramData :class="{
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"/>
    <ProgramData :class="{
        aClass: true,
        wideComponent : wideScreen,
        skinnyComponent: !wideScreen
    }"/>

</div>

<button v-on:click=toggleWideScreen> Toggle wideScreen </button>
<p> wideScreen: {{ this.wideScreen }} </p>

<footer>
    <h3> konstant footer </h3>
</footer>

</template>

<script>

    import ProgramData from '/src/components/ProgramDataComponent.vue'

    export default{
        components: {
            ProgramData
        },
        
        data: function () {
            return {
                wideScreen: true
            }
        },

        methods: {
            toggleWideScreen: function () {
                this.wideScreen = !this.wideScreen;
            }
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
    grid-template-columns: auto auto auto;
}

.skinnyView{
    width: 96%;
    display: flex;
    
    overflow-x: scroll;
    scroll-snap-type: x mandatory;
}



</style>