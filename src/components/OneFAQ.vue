<template>
    <div class="faq_card">
        <div class="question">
            <h3> {{faq.question}} </h3>
        </div>
        <div class="answer">
            <p> {{faq.answer}} </p>
        </div>
    </div>
</template>

<script>
export default {
  name: 'FAQ',
  props: {
    faq: Object
  }
}
</script>

<style scoped>
    .faq_card {
        width: 32%;
        background-color: rgb(240, 196, 240);
        border-radius: 0.5em;
        overflow: hidden;
    }
    .question {
        padding: 0.6em 0.6em;
        background-color: plum;
    }


</style>