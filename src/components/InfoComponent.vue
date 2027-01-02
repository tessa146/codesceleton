<template>
    <div class="backdrop" v-on:click.self="$emit('close')">
        <div id="instructions" class="roundedBox">
            <button type="button" class="primaryButton" v-on:click="$emit('close')">
                ×
            </button>
            <h3>Så här ställer du din fråga!</h3>
            <p>{{uiLabels.instructionOne}}</p>
            <p>{{uiLabels.instructionTwo}}</p>
            <p>{{uiLabels.instructionThree}}</p>
        </div>
    </div>
</template>
<script>
export default {
  name: 'Info',
  props: ['uiLabels'],
  emit: ['close']
}
</script>
<style scoped>
.backdrop{
    position: fixed;
    inset: 0;
    background-color: rgba(24, 34, 32, 0.42);
    backdrop-filter: blur(2px);
    z-index: 9999;
    display:flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
}
.roundedBox{
    position: relative;
    width: 100%;
    max-width: 40em;
    padding: 2.25rem 2.5rem;
    display: flex;
    flex-direction: column;
}
.primaryButton{
    position: absolute;
    top: 0.9rem;
    right: 0.9rem;
    padding: 0;
    width: 2em;
    height: 2em;
    border-radius: 50%;
    margin-left: 0.5em;
    margin-right: 0.5em;
   
}
</style>