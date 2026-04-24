var QUESTIONS = [
["Quelle est la capitale de la France ?", "Paris"],
["Combien font 7 x 8 ?", "56"],
["Quel est le plus grand océan du monde ?", "Océan Pacifique"],
["Qui a écrit 'Les Misérables' ?", "Victor Hugo"],
["Quelle est la formule chimique de l'eau ?", "H2O"],
];

window.lancerQuiz = function () {
var score = 0;

for (var i = 0; i < QUESTIONS.length; i++) {
    var question = QUESTIONS[i][0];
    var bonneReponse = QUESTIONS[i][1];

    var reponseUtilisateur = prompt(question);

    if (reponseUtilisateur.toLowerCase() === bonneReponse.toLowerCase()) {
    alert("Bonne réponse !");
    score = score + 1;
    } else {
    alert("Mauvaise réponse.");
    }
}
alert(
    "Votre avez repondu correctement " +
    score +
    "  question sur " +
QUESTIONS.length,
);
};
