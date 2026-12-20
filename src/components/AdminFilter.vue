<template>
    <section class="filter">
        <label>{{ filterText }}</label>
        <select v-on:change="selectProgram">
            <option value="all">
                {{ allProgramsText }}
            </option>
            <option
            v-for="(program, programID) in programs"
            v-bind:key="programID"
            v-bind:value="programID">
            {{ program.shortName }}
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