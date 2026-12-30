<template>
        <form v-on:submit.prevent="sendQuestion">
            <div class="chatHeader">
                 <h4> {{uiLabels.askYourQuestion}} </h4>
                 <button type="button" class="hideForm" v-on:click="isOpen=!isOpen">
                    {{isOpen ? "↓":"↑"}}
                 </button>      
                </div>
           
            <div class="chatbox" v-if="isOpen">
                <div class="chat">
                    <textarea id="newquestion" maxlength="500" v-model="nq" required="required" rows="1" :placeholder="uiLabels.questionText"> </textarea>
                    <div v-if="nq.trim().length>0" class="contactdetails">
                        <input type="text" id="name" v-model="n" required="required" :placeholder="uiLabels.nameInput">
                        <input type="email" id="e-mail" v-model="em" required="required" :placeholder="uiLabels.emailInput">
                    </div>
                <div class="form-footer">
                    <div class="consent">
                        <input type="checkbox" id="showquestion" v-model="qc">
                        <label for="showquestion">{{uiLabels.consentText}}</label>
                    </div>
                    <button type="submit" id="sendquestion" class="primaryButton" :class="{active:allFieldsFilled}">
                   {{uiLabels.sendButton}} ↑
                    </button>
                </div>
               
            </div>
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
            qc: false,
            isOpen:true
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
        background-color: ivory;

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

    textarea, input[type="text"], input[type="email"]{
        box-sizing: border-box;
        width:100%;
        padding: 0.8em;
        font-size: 1em;
        border: none;
        outline: none;
        resize:none;
        }
    .contactdetails {
        display: flex;
        flex-direction: column;
        width:100%;
        }
    
    .consent {
        font-size: 0.8em;
        gap:0.5em;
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
    background-color: hotpink;
}

    input[type=checkbox]:checked::after {
    content: "✓";
    color: black;
    font-size: 0.85rem;
    font-weight: bold;
}
    #sendquestion {
        display:inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 1em;
        gap:0.4em;
        width: auto;
        height: auto;
        margin:0;
        border: solid black 1.5px;
        margin-left: 0.5em;
        margin-right: 0.5em;
    }
    #sendquestion:hover{
        background-color: ivory;
    }
    /*gör knappen rosa när alla fält är ifyllda, då allFieldsFilled activeras*/
    #sendquestion.active{
        background-color: hotpink;
        color:black;
        cursor:pointer;
    }
    h4 {
        margin:0 0 1em 0;
    }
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
    border:1.5px solid black;
    background-color: ivory;
    font-size: 1em;
    align-items: center;
    cursor:pointer;
   }
   .hideForm:hover{
    background-color: hotpink;
   }

</style>