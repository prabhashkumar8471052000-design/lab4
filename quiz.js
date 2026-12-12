
// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const userAnswer = prompt(quizQuestions[i].question);
        const normalizedAnswer =
            userAnswer === null ? "" : userAnswer.toLowerCase().trim();
        const normalizedCorrectAnswer =
            quizQuestions[i].answer.toLowerCase().trim();

        if (normalizedAnswer === normalizedCorrectAnswer) {
            alert("Correct!");
            score++;
        } else {
            alert("Wrong! The correct answer is " +
                  quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " +
          score + " out of " + quizQuestions.length);
}

runQuiz();
