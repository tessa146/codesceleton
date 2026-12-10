<template>
    <div class="wrapper">
    <header>
        <h1>FAQ</h1>
        <!-- <h2> programmeName </h2> -->
        <h2> Få svar på dina frågor från studenter på programmet! </h2>
    </header>
        <section>
            <h3>Se svaren på frågor som andra har ställt</h3>
            <!-- Här lägger vi in alla frågor och svar med hjälp av Answercomponent -->
             <div class="faq">
              <FAQ
                v-for="item in questions"
                  v-bind:key="item.id"
                  v-bind:faq="item"
              />
            </div>
        </section>
    </div>
        <footer>
            <form>
              <!--<label for="newquestion">Fullständigt namn</label><br>-->
              <div class="chat">
                <input type="text" id="newquestion" v-model="nq" required="required" placeholder="Skriv din fråga här">
                <button type="submit" id="sendquestion" v-on:click.prevent="submitQuestion">
                ↑
                </button>
              </div>
              <div class="consent">
              <input type="checkbox" id="showquestion" v-model="sq">
              <label for="showquestion">Kan vi anonymt visa din fråga för andra på denna sida?</label>
              </div>
            </form>
        </footer>
</template>

<script>
    import FAQ from '../components/OneFAQ.vue'
    import faqData from '../../server/data/faq_questions_and_answers.json'
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: 'FAQView',
        components: {
        FAQ
        },
        data: function () {
        return {
            questions:faqData,
            nq: '',
            sq: false
    
        }
        },
        created: function () {
            socket.on("faqQuestionReceived", function (questionText) {
            console.log("Fråga mottagen av klienten:", questionText);
            });
        },
        methods: {
            submitQuestion: function () {
            socket.emit("addFaqQuestion", { question: this.nq })
            }
        }
    }
</script>

<style scoped>
    footer {
        position: fixed;
        bottom: 1em;
        left: 2em;
        right: 2em;
        background-color: beige;
            }
    form {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1em;
            }
    .faq {
        gap: 1rem;
        padding: 1em 2em;
            }
    .chat {
        display: flex;
        flex:1;
        align-items: center;
        max-width: 48em;
        border: 0.1em solid;
  }
    .wrapper {
        display: flex;
        flex-wrap: wrap;
    }

    .consent {
        width: 10em;
        font-size: 0.8em;
        }

    #newquestion {
        flex:1;
        padding: 1em; /*Gör att rutan blir större*/
        font-size: 1em;
        border: none;
        outline: none;
    }
    #sendquestion {
        align-items: center;
        justify-content: center;
        width: 2.4em;
        height: 2.4em;
        border-radius: 50%;
        border: none;
        margin-left: 0.5em;
        margin-right: 0.5em;
    }
    #sendquestion:hover {
        background-color: green;
    }
</style>
