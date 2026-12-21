<template>
    <button v-on:click=toggleWideScreen> Toggle wideScreen </button>
        <p> wideScreen: {{ this.wideScreen }} </p>
    <header>
        <h1>FAQ</h1>
        <h2> {{ uiLabels.program_nameinfo?.[currentProgramId]?.name }} </h2>
        <h3> {{uiLabels.answersOnQuestions}} </h3>
    </header>
        <div :class="{
        compareContainer: true,
        wideView: wideScreen,
        skinnyView: !wideScreen
        }">
    <section>
        <h4>{{uiLabels.othersQuestions}}</h4>
        <!-- Här lägger vi in alla frågor och svar med hjälp av Answercomponent -->
        <div class="faq">
            <FAQ
                v-for="item in filteredQuestions"
                    v-bind:key="item.id"
                    v-bind:faq="item"
                    :class="{
                    wideView: wideScreen,
                    skinnyView: !wideScreen
                    }"
              />
        </div>
    </section>
    <section class="chat">
    <Chat 
        v-bind:uiLabels="uiLabels"
        v-on:submitQuestion="submitQuestion"
        />
    </section>
    </div>
</template>

<script>
    import FAQ from '../components/OneFAQ.vue'
    import Chat from '../components/ChatComponent.vue'
    import faqData from '../../server/data/faq_questions_and_answers.json'
    import programs from '../../server/data/program_names_sv.json'
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: 'FAQView',
        props: ['uiLabels'],
        components: {
        FAQ,
        Chat
        },

        data: function () {
        return {
            questions:faqData,
            wideScreen: true,
            
            }
        },
        computed: {
            currentProgramId() {
                return this.$route.params.programid;
            },
            filteredQuestions() {
                return this.questions.filter(
                item => item.programId === this.currentProgramId
                || item.programId === "all"

    );
  }
            
        },
        created: function () {
            socket.on("faqQuestionReceived", function (d) {
                console.log("Fråga mottagen av klienten:", d);
            });
             socket.on("answeredFaqQuestionsUpdate", questions => {
                this.questions = [...faqData, ...questions];
            });
            socket.emit("getAnsweredFaqQuestions")
        },
        methods: {
            submitQuestion: function (d) {
            socket.emit("addFaqQuestion", {
                question: d.question,
                name: d.name,
                email: d.email,
                consent: d.consent,
                programId: this.currentProgramId
            })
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

    .chat{ /* chattruta + knapp + concent*/
        
        position: fixed;
        bottom:0;
        left: 0;
        right: 0;
            }
</style>
