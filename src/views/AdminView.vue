<template>
    <div class="adminPage">
    <header>
        <h1>{{uiLabels.adminPageTitle}}</h1>
    </header>
    <main>
        <AdminFilter
            v-bind:programs="uiLabels.program_nameinfo"
            v-bind:filterText="uiLabels.filterProgram"
            v-bind:allProgramsText="uiLabels.allPrograms"
            v-on:selectProgram="selectProgram" />
        <section class="box"
            v-for="question in filtering()"
            v-bind:key="question.id">
            <section class="questionFromFAQ">
                <p>{{ question.text}}</p>
            </section>
            <section class="questionInformation">
                <p class ="programname"> 
                    {{uiLabels.program_nameinfo?.[question.programId]?.name}}</p>
                <p class="name">
                    {{ uiLabels.name }}: {{ question.name }}
                </p>
                <p class="email"> 
                    {{ uiLabels.emailAddress }}: {{question.email}}</p>
                <p class="accepted" v-if="question.consent === false">
                    {{ uiLabels.publicationAccepted }}
                </p>
                <p class="unAccepted" v-else>
                    {{ uiLabels.publicationNotAccepted }}
                </p>
                
            </section>

            <section class="answerBox">
                <AnswerBox 
                    v-bind:questionID="question.id"
                    v-bind:answerPlaceholder="uiLabels.answerPlaceholder"
                    v-bind:buttonText="getButtonText(question)"
                    v-bind:consent="question.consent"
                    v-bind:publishToAllText="uiLabels.publishToAll"
                    v-on:submitFaqAnswer="submitFaqAnswer" />
            </section>
            <section class="throwQuestionButton">
                <ThrowQuestionButton
                    v-bind:questionID="question.id"
                    v-bind:buttonText="uiLabels.throwQuestionButtonText"
                    v-on:throwQuestion="throwQuestion" />
            </section>
        </section>
    </main>
    </div>
</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");
import AdminFilter from '../components/AdminFilter.vue';
import AnswerBox from '@/components/AnswerBox.vue';
import ThrowQuestionButton from '@/components/ThrowQuestionButton.vue';


export default {
    name: 'AdminView',
    props: ['uiLabels'],
    components: {
        AdminFilter,
        AnswerBox,
        ThrowQuestionButton,
    
    },
    data: function () {
        return {
            questions: [],
            selectedProgram: "all"
        }
    },
    created: function () {
    socket.on("faqQuestionsUpdate", questions => {
    this.questions = questions; });
    socket.emit("getFaqQuestions");
  },
    methods: {
        selectProgram(programID) {
            this.selectedProgram = programID;
        },

        filtering() {
            if (this.selectedProgram === "all") {
                return this.questions;
            }
            else {
                return this.questions.filter(
                    question => question.programId === this.selectedProgram);
            }
        },

        getButtonText(question) {
            if (question.consent === false) {
                return this.uiLabels.publishAndEmail;
            }
            else {
                return this.uiLabels.onlyEmail;
            }
        },

        submitFaqAnswer({questionID, answer, programID}) {
            const question = this.questions.find (
                question => question.id === questionID
            );
            if (question && question.email) {
                socket.emit('submitFaqAnswer', {
                    questionID, 
                    answer,
                    programID});
                this.sendEmail(question,answer);
            }   
        },

        sendEmail(question, answer){
            const subject = this.uiLabels.emailSubject;
            const body = this.uiLabels.emailGreeting + " " + question.name + "!"
            + "\n\n"  + this.uiLabels.emailQuestion + " " + question.text
            + "\n\n" + this.uiLabels.emailAnswer + " " + answer;

            window.location.href = "mailto:" + question.email
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);
        },

        throwQuestion(questionID) {
            socket.emit('throwQuestion', questionID);
            
        }
    }
}
</script>

<style scoped>
    .adminPage {
        min-height: 100vh;
    }
    header {
        width: 100%;
        display: grid;
        text-align: center;
        padding: 1em 0; 
    }
    header h1 {
        font-size: 2em;
        color: rgb(6, 1, 1);
        font-family: 'Times New Roman', serif;
    }
    main {
        display: grid;
        grid-template-columns: 100%;
        margin: 2em 2em 0 2em;
    }
    
    .box{
        background-color: rgb(105, 205, 207);
        color: black;
        border-radius: 0.1em;
        box-shadow: 0.5em 0.5em 1em #000000;
        padding: 1em;
        margin: 1em;
    }

    .programname {
        font-size: 1em;
        margin: 0.1em;
    }

    .name {
        font-size: 1em;
        margin: 0.1em;
    }

    .email {
        font-size: 1em;
        margin: 0.1em;
    }

    .accepted {
        font-size: 1em;
        color:rgb(2, 92, 2)
    }

    .unAccepted {
        font-size: 1em;
        color: rgb(148, 76, 76);
    }

    .questionFromFAQ {
        font-size: 1.5em;
        font-family: 'Times New Roman', serif;
        color: black;
        padding: 0.1em;
        margin: 0.1em;
        overflow-wrap: break-word;
    }

    .questionInformation {
        font-size: 1em;
        font-family: 'Times New Roman', serif;
        padding: 0.1em;
        margin:0.1em;
    }

</style>