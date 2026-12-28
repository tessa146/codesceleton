'use strict';
import {readFileSync} from "fs";

// Store data in an object to keep the global namespace clean. In an actual implementation this would be interfacing a database...
function Data() {
  this.faqQuestions = [];
  this.answeredFaqQuestions = [];
  this.nextFaqId = this.answeredFaqQuestions.length;
  
  
  this.polls = {};
  this.polls['test'] = {
    lang: "en",
    questions: [
      {q: "How old are you?", 
       a: ["0-13", "14-18", "19-25", "26-35", "36-45","45-"]
      },
      {q: "How much do you enjoy coding?", 
       a: ["1", "2", "3", "4", "5"]
      }
    ],
    answers: [],
    currentQuestion: 0,
    participants: []
  }

  //arrayren initieras tom, om en view importerar 
  //denna och ser att den är tom vet vi att quizet inte har fyllts 
  //i och användaren vill välja egna program/resultatdel ska visa ngt felmeddelande
  //för att fylla arrayen måste funktionen match_programs(likes, dislikes) anropas
  this.best_program_match = [];


}

/***********************************************
For performance reasons, methods are added to the
prototype of the Data object/class
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
***********************************************/

//---------- Funktioner för att matcha användare med program-----------------
Data.prototype.loadJSON = function(file){
  const ans = JSON.parse(readFileSync(new URL(`./data/${file}`, import.meta.url), "utf8"));
  console.log("file successfully loaded!");
  return ans;
}

//specificerar hur arrayen ska sorteras 
Data.prototype.compare = function(a, b){
  
  if (a.match < b.match) { return 1; }
  
  if (a.match > b.match) { return -1; }
  
  return 0;
}

Data.prototype.fill_best_match = function (program_data){

  //fyller i best_match med id och startvärde 0
  for (let program_id of Object.keys(program_data)){
    let obj = {id: program_id,
                match: 0};
    this.best_program_match.push(obj);
  }
}

Data.prototype.find_best_match = function (program_data, likes, dislikes){

  for (let program of this.best_program_match){

    for (let like of likes){

        let amount = program_data[program.id].quiz_classifications[like];
       
        if(amount){
            program.match += amount;
        }
        
    }

     for (let dislike of dislikes){

        let amount = program_data[program.id].quiz_classifications[dislike];
        if(amount){
            program.match -= amount;
        }
    }
  }

  this.best_program_match.sort(this.compare);

}

//denna anropas utifrån för att fylla och sortera best_program_match
//inget returvärde, best_program_match uppdateras och får importeras från data
Data.prototype.match_programs = function(likes, dislikes){
  const program_data = this.loadJSON("eng_data/eng_program_data.json");
  this.best_program_match = []; //återställer arrayen ifall den inte är tom
  this.fill_best_match(program_data);
  this.find_best_match(program_data, likes, dislikes);
}
//----------------------------------------------------------------


Data.prototype.pollExists = function (pollId) {
  return typeof this.polls[pollId] !== "undefined"
}

Data.prototype.createPoll = function(pollId, lang="en") {
  if (!this.pollExists(pollId)) {
    let poll = {};
    poll.lang = lang;  
    poll.questions = [];
    poll.answers = [];
    poll.participants = [];
    poll.currentQuestion = 0;              
    this.polls[pollId] = poll;
    console.log("poll created", pollId, poll);
  }
  return this.polls[pollId];
}

Data.prototype.getPoll = function(pollId) {
  if (this.pollExists(pollId)) {
    return this.polls[pollId];
  }
  return {};
}

Data.prototype.participateInPoll = function(pollId, name) {
  console.log("participant will be added to", pollId, name);
  if (this.pollExists(pollId)) {
    this.polls[pollId].participants.push({name: name, answers: []})
  }
}

Data.prototype.getParticipants = function(pollId) {
  const poll = this.polls[pollId];
  console.log("participants requested for", pollId);
  if (this.pollExists(pollId)) { 
    return this.polls[pollId].participants
  }
  return [];
}

Data.prototype.addQuestion = function(pollId, q) {
  if (this.pollExists(pollId)) {
    this.polls[pollId].questions.push(q);
  }
}

Data.prototype.addFaqQuestion = function(d) {
  const faqItem = {
    id:this.nextFaqId++,
    text: d.question ?? "",
    name: d. name ?? "",
    email: d.email ?? "",
    consent: d.consent ?? false,
    programId: d.programId ?? ""
  }
  this.faqQuestions.push(faqItem);
  console.log(faqItem);
}
Data.prototype.throwQuestion=function(questionID) {
  for (let i=0; i < this.faqQuestions.length; i++) {
    if (this.faqQuestions[i].id === questionID) {
      this.faqQuestions.splice(i,1);
      break;
    }
  }
}

Data.prototype.submitFaqAnswer = function(questionID, answer, programID)
{
  for (let i=0; i < this.faqQuestions.length; i++) {
    if (this.faqQuestions[i].id === questionID) {
      if (this.faqQuestions[i].consent === true && programID !== "none") {
      this.answeredFaqQuestions.push({
        id: questionID,
        question: this.faqQuestions[i].text,
        answer: answer,
        programId: programID === "all"
        ? "all"
        : this.faqQuestions[i].programId
      });
    }
    this.faqQuestions.splice(i,1);
    break;
    }
  }
}

Data.prototype.activateQuestion = function(pollId, qId = null) {
  if (this.pollExists(pollId)) {
    const poll = this.polls[pollId];
    if (qId !== null) {
      poll.currentQuestion = qId;
    }
    return poll.questions[poll.currentQuestion];
  }
  return {}
}

Data.prototype.getSubmittedAnswers = function(pollId) {
  if (this.pollExists(pollId)) {
    const poll = this.polls[pollId];
    const answers = poll.answers[poll.currentQuestion];
    if (typeof poll.questions[poll.currentQuestion] !== 'undefined') {
      return answers;
    }
  }
  return {}
}

Data.prototype.submitAnswer = function(pollId, answer) {
  if (this.pollExists(pollId)) {
    const poll = this.polls[pollId];
    let answers = poll.answers[poll.currentQuestion];
    // create answers object if no answers have yet been submitted
    if (typeof answers !== 'object') {
      answers = {};
      answers[answer] = 1;
      poll.answers.push(answers);
    }
    // create answer property if that specific answer has not yet been submitted
    else if (typeof answers[answer] === 'undefined') {
      answers[answer] = 1;
    }
    // if the property already exists, increase the number
    else
      answers[answer] += 1
    console.log("answers looks like ", answers, typeof answers);
  }
}

export { Data };



