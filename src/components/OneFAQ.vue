<template>
    <div class="roundedBox">
        <div class="question">
            <h4> {{faq.question}} </h4>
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
    .roundedBox {
        overflow: hidden;
        text-align: left;
        box-shadow: 0 4px 12px rgba(15, 39, 71, 0.14);
    }
    .question {
        padding: 0.6em 0.6em;
        background: linear-gradient(90deg, #B3E5F5, rgb(255, 212, 133), #F0EEC2);
    }
    .answer{
        padding: 0.2em 0.6em;
    }


</style>