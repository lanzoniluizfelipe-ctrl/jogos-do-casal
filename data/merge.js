
// Merge all category data into INITIAL_DATA
(function() {
  const allQ = [].concat(
    window.QUESTIONS_LEVE || [],
    window.QUESTIONS_QUENTE || [],
    window.QUESTIONS_DIFICIL || [],
    window.QUESTIONS_EXTREMO || []
  );
  const allC = [].concat(
    window.CHALLENGES_LEVE || [],
    window.CHALLENGES_QUENTE || [],
    window.CHALLENGES_DIFICIL || [],
    window.CHALLENGES_EXTREMO || []
  );
  if (typeof INITIAL_DATA !== 'undefined') {
    INITIAL_DATA.questions = allQ;
    INITIAL_DATA.challenges = allC;
  }
})();
