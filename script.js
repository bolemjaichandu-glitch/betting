let isSignup = false;
let questions = [];
let index = 0;

// Toggle Sign In / Sign Up
function toggleAuth() {
    isSignup = !isSignup;
    document.getElementById("authTitle").innerText = isSignup ? "Sign Up" : "Sign In";
    document.getElementById("email").classList.toggle("hidden");
    document.getElementById("toggleText").innerHTML = isSignup
        ? 'Already have an account? <span onclick="toggleAuth()">Sign In</span>'
        : 'Don\'t have an account? <span onclick="toggleAuth()">Sign Up</span>';
}

// Login
function login() {
    let user = document.getElementById("username").value;
    if (user === "") {
        alert("Enter username");
        return;
    }
    document.getElementById("authBox").classList.add("hidden");
    document.getElementById("levelBox").classList.remove("hidden");
}

// Quiz Data
const quizData = {
    easy: [
        { q: "What are betting odds?", o: ["Winning chance", "Player name", "Match time"], a: 0 },
        { q: "Who places a bet?", o: ["Referee", "Bettor", "Coach"], a: 1 },
        { q: "What is a stake?", o: ["Money placed", "Profit", "Bonus"], a: 0 }
    ],
    medium: [
        { q: "Who sets betting odds?", o: ["Players", "Bookmakers", "Fans"], a: 1 },
        { q: "What is live betting?", o: ["After match", "Before match", "During match"], a: 2 },
        { q: "What do low odds mean?", o: ["High chance", "Low chance", "No chance"], a: 0 }
    ],
    isospeed: [
        { q: "What is arbitrage betting?", o: ["Guaranteed profit", "Random betting", "Loss betting"], a: 0 },
        { q: "Why do odds change?", o: ["Market demand", "Luck", "Team color"], a: 0 },
        { q: "What is bankroll management?", o: ["Money control", "Odds fixing", "Match fixing"], a: 0 }
    ]
};

// Start Quiz
function startQuiz(level) {
    questions = quizData[level];
    index = 0;
    document.getElementById("levelBox").classList.add("hidden");
    document.getElementById("quizBox").classList.remove("hidden");
    loadQuestion();
}

// Load Question
function loadQuestion() {
    let q = questions[index];
    document.getElementById("question").innerText = q.q;
    let options = document.getElementById("options");
    options.innerHTML = "";

    q.o.forEach((opt, i) => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;
        div.onclick = () => alert(i === q.a ? "Correct ✅" : "Wrong ❌");
        options.appendChild(div);
    });
}

// Next Question
function nextQuestion() {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        alert("Quiz Completed 🎉");
        location.reload();
    }
}