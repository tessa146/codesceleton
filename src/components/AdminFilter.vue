<template>
    <section class="filter">
        <label>{{ filterText }}</label>
        <select class="primaryButton" v-on:change="selectProgram">
            <option value="all">
                {{ allProgramsText }}
            </option>
            <option
            v-for="(program, programID) in programs"
            v-bind:key="programID"
            v-bind:value="programID">
            {{ program.name}}
            </option>
        </select>
    </section>
</template>

<script>
export default {
    name: 'AdminFilter',
    props: [
        'programs', 'filterText', 'allProgramsText'
    ],

    methods: {
        selectProgram(event) {
            this.$emit("selectProgram", event.target.value);
        }
    }
}



</script>

<style scoped>

.filter {
    text-align: center;
}

.primaryButton {
    padding: 0.5rem;
    font-size: 1rem;
    border: 2px solid black;
    box-shadow: 3px 3px 0px black;
    font-family: inherit;
    max-width: 100%;
}

</style>