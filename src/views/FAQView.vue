<template>
    <Info v-if="showIntro" v-bind:uiLabels="uiLabels" v-on:close="closeIntro">
    </Info>
    <Confirmation v-if="showConfirmation" v-bind:uiLabels="uiLabels" v-on:close="showConfirmation = false">
    </Confirmation>
    <header>
        <div class="headertop">
        <button type="button" class="primaryButton" v-on:click="showIntro=true">
            ?
        </button>
        <h1>{{uiLabels.questionsAndAnswers}}</h1>
        </div>
        <h3> {{uiLabels.answersOnQuestions}}
            {{ uiLabels.program_nameinfo?.[currentProgramId]?.shortName}}!</h3>
    </header>
    <section>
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
</template>

<script>
    import FAQ from '../components/OneFAQ.vue'
    import Chat from '../components/ChatComponent.vue'
    import Info from '../components/InfoComponent.vue'
    import faqData from '../../server/data/faq_questions_and_answers.json'
    import Confirmation from '../components/ConfirmationComponent.vue'
    import io from 'socket.io-client';
    const socket = io("localhost:3000");

    export default {
        name: 'FAQView',
        props: ['uiLabels'],
        components: {
        FAQ,
        Chat,
        Info,
        Confirmation
        },

        data: function () {
        return {
            questions: faqData,
            showIntro: true,
            showConfirmation: false
            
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
            if (localStorage.getItem('faqIntroSeen') === '1') {
            this.showIntro = false;
            }
            socket.on("faqQuestionReceived", d => { /*pil för att ärva this från omgivningen*/
                console.log("Fråga mottagen av klienten:", d);
                this.showConfirmation = true;
            });
             socket.on("answeredFaqQuestionsUpdate", questions => {
                this.questions = [...faqData, ...questions];
            });
            socket.emit("getAnsweredFaqQuestions")
        },
        methods: {
            closeIntro() {
                this.showIntro = false;
                localStorage.setItem('faqIntroSeen', '1');
            },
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
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        padding: 1em 2em 10em;
        gap: 1rem;
    }   
    @media screen and (max-width:60em){
        .faq { /* delen med endast frågerutor*/
            display: flex;
            flex-direction: column;
            overflow-y: auto;
                }
            }
    .headertop {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;  
    }
    .primaryButton{
        position: absolute;
        right: 1em;
        width: 2.2em;
        height: 2.2em;
        padding:0;
        display:flex;
        align-items: center;
        justify-content: center;
        /*background: transparent;*/
        border:solid 1.5px;
        border-radius:50%;
        }
    .chat{ /* chattruta + knapp + concent*/
        
        position: fixed;
        bottom:0;
        left: 0;
        right: 0;
            }
</style>
