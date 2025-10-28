console.log("Hello, Rock Paper Scissors!");

// Cache DOM nodes
const btnContainer = document.querySelector("#btns");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const finalResultEl = document.getElementById("final-result");
const buttons = Array.from(document.querySelectorAll("#btns button"));

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3);
    return ["rock", "paper", "scissors"][choice];
}

function getHumanChoiceFromEvent(e) {
    // Ignore clicks that are not on a button
    if (!e.target || e.target.tagName !== "BUTTON") return null;
    return e.target.id; // assumes button ids are "rock", "paper", "scissors"
}

function determineOutcome(human, computer) {
    if (human === computer) return 0; // tie
    if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) return 1; // human wins
    return -1; // computer wins
}

function updateScoreUI() {
    scoreEl.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;
}

function endGame() {
    buttons.forEach(b => b.disabled = true);
    const winnerText = humanScore > computerScore
        ? "Congratulations! You won the game!"
        : "Sorry! The computer won the game.";
    finalResultEl.textContent = winnerText;

    // Add one restart button (remove any existing)
    finalResultEl.innerHTML = ""; // clear children
    const restartBtn = document.createElement("button");
    restartBtn.textContent = "Restart Game";
    restartBtn.addEventListener("click", () => {
        humanScore = 0;
        computerScore = 0;
        updateScoreUI();
        resultEl.textContent = "";
        finalResultEl.textContent = "";
        buttons.forEach(b => b.disabled = false);
    });
    finalResultEl.appendChild(restartBtn);
}

function playRound(e) {
    const humanChoice = getHumanChoiceFromEvent(e);
    if (!humanChoice) return; // click was not a valid button

    const computerChoice = getComputerChoice();
    const outcome = determineOutcome(humanChoice, computerChoice);

    if (outcome === 0) {
        resultEl.textContent = `It's a tie! Both selected ${humanChoice}.`;
    } else if (outcome === 1) {
        humanScore++;
        resultEl.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        resultEl.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
    }

    updateScoreUI();

    if (humanScore === 5 || computerScore === 5) {
        endGame();
    }
}

// Use event delegation on container
btnContainer.addEventListener("click", playRound);
