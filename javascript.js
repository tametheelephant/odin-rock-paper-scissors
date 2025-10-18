console.log("Hello, Rock Paper Scissors!");

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "rock";
    } else if (choice === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

let getHumanChoice = function() {
    let choice = prompt("Enter rock, paper, or scissors:");
    choice = choice.toLowerCase();
    if (choice !== "rock" && choice !== "paper" && choice !== "scissors") {
        alert("Invalid choice. Please enter rock, paper, or scissors.");
        return getHumanChoice();
    }
    return choice;
};

function playGame () {

    let humanScore = 0, computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log(`You win this round! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
        } else {
            console.log(`Computer wins this round! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
        }
    }

    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    console.log(`FINAL SCORE: Human: ${humanScore} vs Computer: ${computerScore}.`)
    if (humanScore > computerScore) {
        console.log("Human wins!")
    } else if (computerScore > humanScore) {
        console.log("Computer wins!")
    } else {
        console.log("It's a tie!")
    }

}

playGame();