// Inital variables
let computerChoice = "";
let humanChoice = "";
let intComputerChoice = 0;
let intHumanChoice = 0;
let computerScore = 0;
let humanScore = 0;
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

// Array Pair
const rule = [["Rock", "Scissors"][("Scissors", "Paper")][("Paper", "Rock")]];

// 1 = Rock
// 2 = Paper
// 3- = Scissors

// Human choice
function getHumanChoice() {
	rockBtn.addEventListener("click", (e) => {
		humanChoice = "Rock";
		console.log(humanChoice);
		return humanChoice;
	});

	paperBtn.addEventListener("click", (e) => {
		humanChoice = "Paper";
		console.log(humanChoice);
		return humanChoice;
	});

	scissorsBtn.addEventListener("click", (e) => {
		humanChoice = "Scissors";
		console.log(humanChoice);
		return humanChoice;
	});
}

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
	computerChoice = convert(intComputerChoice);
	console.log(intComputerChoice);
	console.log(computerChoice);
}

function playRound(human, computer) {
	if (human === computer) {
		return console.log("It's a tie!");
	}

	for (let i = 0; i < rule.length; i++) {
		if (human === rule[i][0] && computer === rule[i][1]) {
			console.log("You win!");
			return (humanScore += 1);
		}
	}

	console.log("The computer wins...");
	return (computerScore += 1);
}
