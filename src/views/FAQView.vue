<template>
    <ResponsiveNav v-bind:hideNav="hideNav">
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    <button v-on:click=toggleWideScreen> Toggle wideScreen </button>
    <p> wideScreen: {{ this.wideScreen }} </p>
  </ResponsiveNav>
    <header>
        <h1>FAQ</h1>
        <!-- <h2> programName </h2> -->
        <h2> {{uiLabels.answersOnQuestions}} </h2>
    </header>
    <div :class="{
    compareContainer: true,
    wideView: wideScreen,
    skinnyView: !wideScreen
    }">
        <section>
            <h3>{{uiLabels.othersQuestions}}</h3>
            <!-- Här lägger vi in alla frågor och svar med hjälp av Answercomponent -->
             <div class="faq">
              <FAQ
                v-for="item in questions"
                  v-bind:key="item.id"
                  v-bind:faq="item"
                  :class="{
                    wideView: wideScreen,
                    skinnyView: !wideScreen
                  }"
              />
            </div>
        </section>
        <footer>
            <form>
              <!--<label for="newquestion">Fullständigt namn</label><br>-->
              <div class="chat">
                <input type="text" id="newquestion" v-model="nq" required="required" :placeholder="uiLabels.questionText">
                <button type="submit" id="sendquestion" v-on:click.prevent="submitQuestion">
                ↑
                </button>
              </div>
              <div class="consent">
              <input type="checkbox" id="showquestion" v-model="sq">
              <label for="showquestion">{{uiLabels.concentText}}</label>
              </div>
            </form>
        </footer>
    </div>
</template>

<script>
    import FAQ from '../components/OneFAQ.vue'
    import ResponsiveNav from '../components/ResponsiveNav.vue';
    import faqData from '../../server/data/faq_questions_and_answers.json'
    import programs from '../../server/data/program_names_sv.json'
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: 'FAQView',
        props: { programid: {
                    type: String,
                    required: true
                    }
        },
        components: {
        FAQ,
        ResponsiveNav
        },

        data: function () {
        return {
            questions:faqData,
            nq: '',
            sq: false,
            lang: localStorage.getItem( "lang") || "en",
            hideNav: true,
            uiLabels: {},
            wideScreen: true,
            
            }
        },
        computed: {
            /*programId() {
                return Object.keys(this.programs)
                        .filter(id => id.endsWith('2Y'));
            },*/
            programName(){
                return this.programs[this.programid][0]
            }
            
        },
        created: function () {
            socket.on( "uiLabels", labels => this.uiLabels = labels );
            socket.emit( "getUILabels", this.lang );
            socket.on("faqQuestionReceived", function (questionText) {
                console.log("Fråga mottagen av klienten:", questionText);
            });
             socket.on("answeredFaqQuestionsUpdate", questions => {
                this.questions = [...faqData, ...questions];
            });
            socket.emit("getAnsweredFaqQuestions")
        },
        methods: {
            switchLanguage: function() {
            if (this.lang === "en") {
            this.lang = "sv"
            }
            else {
            this.lang = "en"
            }
            localStorage.setItem( "lang", this.lang );
            socket.emit( "getUILabels", this.lang );
            },
            submitQuestion: function () {
            socket.emit("addFaqQuestion", { question: this.nq })
            },
            toggleWideScreen: function () {
                this.wideScreen = !this.wideScreen;
            }
        }
    }
</script>

<style scoped>
    .faq {
        padding: 1em 2em 6em;
        gap: 1rem;
    }   
    .skinnyView .faq { /* delen med endast frågerutor*/
        display: flex;
        flex-direction: column;
        overflow-y: auto;
            }
    .wideView .faq { /* delen med endast frågerutor*/
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
            }

    footer { 
        position: fixed;
        padding: 1em 2em;
        bottom:0;
        left: 0;
        right: 0;
        background-color: beige;
            }
    form { /* chattruta + knapp + concent*/
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 1em;
            }
   
    .chat { /* chattruta + knapp*/
        display: flex;
        flex:1;
        align-items: center;
        max-width: 48em;
        border: 0.1em solid;
    }
    
    .consent {
        width: 10em;
        font-size: 0.8em;
        }

    #newquestion { /*frågerutan*/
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
