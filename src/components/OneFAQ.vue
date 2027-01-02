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
    }
    .question {
        padding: 0.6em 0.6em;
        background-color: #FFF3DC;
    }
    .answer{
        padding: 0.2em 0.6em;
        
        
    }


</style>