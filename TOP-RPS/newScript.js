// Inital variables
let computerChoice = "";
let humanChoice = "";
let computerScore = 0;
let humanScore = 0;
const btnDiv = document.querySelector("#buttons");
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const humanScoreSpan = document.querySelector("#human");
const computerScoreSpan = document.querySelector("#computer");
const logsDiv = document.querySelector("#logs");
const rstDiv = document.querySelector("#reset");

// Array Pair
const rule = [
	["Rock", "Scissors"],
	["Scissors", "Paper"],
	["Paper", "Rock"],
];

// 1 = Rock
// 2 = Paper
// 3- = Scissors

// Create element function

function createLog(content, color, element) {
	const log = document.createElement(element);
	log.textContent = content;
	log.classList.add("log");
	log.style.color = color;
	logsDiv.append(log);
}

// Reset function

function resetGame() {
	const rstBtn = document.createElement("button");
	rstBtn.textContent = "Play again!";
	rstBtn.classList.add("button");
	rstDiv.appendChild(rstBtn);

	rstBtn.addEventListener("click", () => {
		logsDiv.replaceChildren();
		rstDiv.replaceChildren();
		rockBtn.disabled = false;
		paperBtn.disabled = false;
		scissorsBtn.disabled = false;
		humanScore = 0;
		computerScore = 0;
		humanScoreSpan.textContent = humanScore;
		computerScoreSpan.textContent = computerScore;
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
	const intComputerChoice = Math.floor(Math.random() * 3 + 1);
	return (computerChoice = convert(intComputerChoice));
}

// Check winner function
function checkWinner(human, computer) {
	if (human >= 5) {
		createLog("YOU WON THE GAME!", "#fff", "h3");
		rockBtn.disabled = true;
		paperBtn.disabled = true;
		scissorsBtn.disabled = true;
		resetGame();
		return;
	}
	if (computer >= 5) {
		createLog("You lost the game", "#fff", "h3");
		console.log("You lost the game...");
		rockBtn.disabled = true;
		paperBtn.disabled = true;
		scissorsBtn.disabled = true;
		resetGame();
		return;
	}
}

// Play round logic
function playRound(human, computer) {
	let beforeHumanScore = humanScore;
	console.log("You:", human, "| Computer:", computer);
	if (human === computer) {
		return createLog(
			`It's a tie! ${human}, is the same as, ${computer}`,
			"#9ca3af",
			"p",
		);
	}

	for (let i = 0; i < rule.length; i++) {
		if (human === rule[i][0] && computer === rule[i][1]) {
			humanScore += 1;
			createLog(`You win! ${human}, beats ${computer}`, "#22c55e", "p");
		}
	}
	if (beforeHumanScore == humanScore) {
		computerScore += 1;
		createLog(
			`The computer wins. ${human}, loses to, ${computer}`,
			"#ef4444",
			"p",
		);
	}
	checkWinner(humanScore, computerScore);
	humanScoreSpan.textContent = humanScore;
	computerScoreSpan.textContent = computerScore;
}

rockBtn.addEventListener("click", () => playRound("Rock", getComputerChoice()));
paperBtn.addEventListener("click", () =>
	playRound("Paper", getComputerChoice()),
);
scissorsBtn.addEventListener("click", () =>
	playRound("Scissors", getComputerChoice()),
);
