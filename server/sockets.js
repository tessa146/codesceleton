function sockets(io, socket, data, staticData) {
  

  socket.on('getUILabels', function(lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('getRandomCourseQuestion', function(lang) {
    socket.emit('randomCourseQuestion', staticData.getRandomCourseQuestion(lang));
  });

  socket.on('createPoll', function(d) {
    data.createPoll(d.pollId, d.lang)
    socket.emit('pollData', data.getPoll(d.pollId));
  });

  socket.on('addQuestion', function(d) {
    data.addQuestion(d.pollId, {q: d.q, a: d.a});
    socket.emit('questionUpdate', data.activateQuestion(d.pollId));
  });

  socket.on('addFaqQuestion', function(d) {
    data.addFaqQuestion(d);
    socket.emit("faqQuestionReceived", d.question);
    io.emit("faqQuestionsUpdate", data.faqQuestions);
  });

  socket.on('getFaqQuestions', function() {
    socket.emit("faqQuestionsUpdate", data.faqQuestions);
  });

  socket.on('throwQuestion', function(questionID) {
    data.throwQuestion(questionID);
    io.emit("faqQuestionsUpdate", data.faqQuestions);
  });

  socket.on('submitFaqAnswer', function(d) {
    data.submitFaqAnswer(d.questionID, d.answer, d.programID);
    io.emit('faqQuestionsUpdate', data.faqQuestions);
    io.emit('answeredFaqQuestionsUpdate', data.answeredFaqQuestions);
  });

  socket.on('getAnsweredFaqQuestions', function() {
    socket.emit('answeredFaqQuestionsUpdate', data.answeredFaqQuestions);
  });
  
  socket.on('joinPoll', function(pollId) {
    socket.join(pollId);
    socket.emit('questionUpdate', data.activateQuestion(pollId))
    socket.emit('submittedAnswersUpdate', data.getSubmittedAnswers(pollId));
  });

  socket.on('participateInPoll', function(d) {
    data.participateInPoll(d.pollId, d.name);
    io.to(d.pollId).emit('participantsUpdate', data.getParticipants(d.pollId));
  });
  socket.on('startPoll', function(pollId) {
    io.to(pollId).emit('startPoll');
  })
  socket.on('runQuestion', function(d) {
    let question = data.activateQuestion(d.pollId, d.questionNumber);
    io.to(d.pollId).emit('questionUpdate', question);
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
  });

  socket.on('submitAnswer', function(d) {
    data.submitAnswer(d.pollId, d.answer);
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
  }); 

  socket.on('quizAnswered', function(d, done) {
    data.match_programs(d.likedSubjects, d.dislikedSubjects);
    done(data.best_program_match)
  });

  socket.on('rankingViewOpened', function(){
    socket.emit('rankedPrograms', data.best_program_match);
  })

}


export { sockets };