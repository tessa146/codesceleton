<template>
        <form v-on:submit.prevent="sendQuestion">
            <h4> {{uiLabels.askYourQuestion}} </h4>
            <div class="chatbox">
                <div class="chat">
                    <div v-if="nq.trim().length>0" class="contactdetails">
                        <input type="text" id="name" v-model="n" required="required" :placeholder="uiLabels.nameInput">
                        <input type="email" id="e-mail" v-model="em" required="required" :placeholder="uiLabels.emailInput">
                    </div>
<<<<<<< Updated upstream
                    <input type="text" id="newquestion" v-model="nq" required="required" :placeholder="uiLabels.questionText">
=======
                <div class="form-footer">
                    <div class="consent">
                        <input type="checkbox" id="showquestion" v-model="qc">
                        <label for="showquestion">{{uiLabels.consentText}}</label>
                    </div>
                    <button type="submit" id="sendquestion" class="primaryButton" :class="{active:allFieldsFilled}">
                   {{uiLabels.sendButton}}
                    </button>
>>>>>>> Stashed changes
                </div>
                <div class="consent">
                    <input type="checkbox" id="showquestion" v-model="qc">
                     <label for="showquestion">{{uiLabels.consentText}}</label>
                </div>
                <button type="submit" id="sendquestion" :class="{active:allFieldsFilled}">
                    ↑
                </button>
            </div>
        </form>
</template>
<script>
    export default {
        name:'Chat',
        props: ['uiLabels'],
    
    data () {
        return{
            nq: '',
            n:'',
            em:'',
            qc: false
        }
    },
    methods: {
        sendQuestion: function() {
            console.log("Chat component:" , this.nq)
            this.$emit('submitQuestion', {
                question: this.nq,
                name: this.n,
                email: this.em,
                consent: this.qc
                });
            this.nq = '';
            this.qc = false;
        }
    },
    computed:{
        allFieldsFilled(){
            return (
            this.nq.trim().length>0 &&
            this.n.trim().length>0 &&
            this.em.trim().length>0
            )
           
        }

    }
}
</script>
<style scoped>
    form { /* chattruta + knapp + concent*/
        display: flex;
        flex-direction: column;
        padding: 1em 2em;
        background-color: #FFFFF8;

            }
    .chatbox{
        display: flex;
        flex:1;
        gap: 1em;
        width: 100%;
        align-items: center;
        justify-content: center;

    }
    .chat { /* chattruta*/
        display: flex;
        flex:1;
        flex-direction: column;
        max-width: 48em;
        border: 0.1em solid;
        }

    input[type="text"], input[type="email"]{
        box-sizing: border-box;
        width:100%;
        padding: 1em;
        font-size: 1em;
        border: none;
        outline: none;
        }
    .contactdetails {
        display: flex;
        flex-direction: column;
        width:100%;
        }
    
    .consent {
        width: 10em;
        font-size: 0.8em;
        display:flex;
        align-items: center;
        }
    input[type="checkbox"]{
        appearance:none;
        -webkit-appearance: none;
        width: 1.1rem;
        height: 1.1rem;
        border: 2px solid black;
        border-radius: 4px;
        cursor: pointer;
        display: inline-grid;
        place-content: center;
        flex-shrink: 0;
    }
    
   input[type=checkbox]:checked {
    background-color: rgb(255, 182, 45);
}

    input[type=checkbox]:checked::after {
    content: "✓";
    color: black;
    font-size: 0.85rem;
    font-weight: bold;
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
    /*gör knappen rosa när alla fält är ifyllda, då allFieldsFilled activeras*/
    #sendquestion.active{
        background-color: #F5B056;
        color:black;
        cursor:pointer;
    }
    h4 {
        margin:0 0 1em 0;
    }
<<<<<<< Updated upstream
=======
    .form-footer{
        display:flex;
        align-items: center;
        justify-content: space-between;
        padding:0.75em;
        border-top: solid black 0.1em;  
    }
    .chatHeader{
        display:flex;
        align-items: flex;
        justify-content: center;
        position:relative;
        
    }
   .hideForm{
    position:absolute;
    right:1.2em;
    width:1.8em;
    height:1.8em;
    border-radius: 50%;
    border:none;
    background-color: transparent;
    font-size: 1em;
    align-items: center;
    cursor:pointer;
   }

>>>>>>> Stashed changes
</style>