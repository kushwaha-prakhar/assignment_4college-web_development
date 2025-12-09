


// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "What is the largest planet in our solar system?",
        answer: "jupiter"
    },
    {
        question: "Who wrote the national anthem of India?",
        answer: "rabindranath tagore"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    }
];

// 2. Function to Run the Quiz
function runQuiz() {

    // 3. Score Initialization
    let score = 0;

    // 4. Loop Through Questions
    for (let i = 0; i < quizQuestions.length; i++) {

        let userInput = prompt(quizQuestions[i].question);

        // 5. Prompt for User Input
        if (userInput === null) {
            alert("Quiz cancelled.");
            return;
        }

        // 6. Normalize Input
        userInput = userInput.toLowerCase().trim();

        // 7. Check the Answer
        if (userInput === quizQuestions[i].answer) {
            score++;
            // 8. Provide Immediate Feedback
            alert("Correct! 🎉");
        } else {
            alert("Wrong ❌. Correct answer is: " + quizQuestions[i].answer);
        }
    }

    // 9. Display Final Score
    alert(`Quiz Over! Your score: ${score} / ${quizQuestions.length}`);
}

// 10. Run the Quiz
runQuiz();