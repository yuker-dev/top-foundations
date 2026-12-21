// Inital variables
let computerChoice = "";
let humanChoice = "";
let computerScore = 0;
let humanScore = 0;
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const humanScoreSpan = document.querySelector("#human");
const computerScoreSpan = document.querySelector("#computer")

// Array Pair
const rule = [
	["Rock", "Scissors"],
	["Scissors", "Paper"],
	["Paper", "Rock"],
];

// 1 = Rock
// 2 = Paper
// 3- = Scissors

// Converter
function convert(int) {
	if (int == 1) {
		return "Rock";
	} else if (int == 2) {
		return "Paper";
	} else if (int == 3) {
		return "Scissors";
	}
}

// Robot choice
function getComputerChoice() {
	intComputerChoice = Math.floor(Math.random() * 3 + 1);
	return computerChoice = convert(intComputerChoice);
}

// Check winner function
function checkWinner(human, computer) {
	if (human >= 5) {
		console.log("YOU WIN THE GAME! ");
        humanScore = 0
        computerScore = 0
        return
	}
	if (computer >= 5) {
		console.log("You lost the game...");
        humanScore = 0
        computerScore = 0
        return
	}
}

// Play round logic
function playRound(human, computer) {
	let beforeHumanScore = humanScore;
    console.log("You:", human, "| Computer:", computer);
	if (human === computer) {
		return console.log("It's a tie!");
	}

	for (let i = 0; i < rule.length; i++) {
		if (human === rule[i][0] && computer === rule[i][1]) {
			humanScore += 1;
            console.log("You win!", humanScore, "to", computerScore);
		}
	}
	if ((beforeHumanScore == humanScore)) {
		computerScore += 1;
        console.log("The computer wins...", humanScore, "to", computerScore);
	}
	checkWinner(humanScore, computerScore);
	humanScoreSpan.textContent = humanScore
	computerScoreSpan.textContent = computerScore
}

rockBtn.addEventListener("click", () => playRound("Rock", getComputerChoice()))
paperBtn.addEventListener("click", () => playRound("Paper", getComputerChoice()))
scissorsBtn.addEventListener("click", () => playRound("Scissors", getComputerChoice()))
