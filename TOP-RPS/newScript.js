// Inital variables
let computerChoice = "";
let humanChoice = "";
let intComputerChoice = 0;
let intHumanChoice = 0;
const rockBtn = document.querySelector("#rock")
const paperBtn = document.querySelector("#paper")
const scissorsBtn = document.querySelector("#scissors")

// 1 = Rock
// 2 = Paper
// 3- = Scissors

// Human choice
function getHumanChoice() {
    rockBtn.addEventListener("click", (e) => {
        intHumanChoice = 1;
        humanChoice = "Rock"
        console.log(intHumanChoice)
        console.log(humanChoice)
    })

    paperBtn.addEventListener("click", (e) => {
        intHumanChoice = 2;
        humanChoice = "Paper"
        console.log(intHumanChoice)
        console.log(humanChoice)
    })

    scissorsBtn.addEventListener("click", (e) => {
        intHumanChoice = 3;
        humanChoice = "Scissors"
        console.log(intHumanChoice)
        console.log(humanChoice)
    })
}

// Robot choice
function getComputerChoice() {
  intComputerChoice = Math.floor(Math.random() * 3 + 1)
  console.log(intComputerChoice)
}

function playRound(x, y) {
if ((x == 1 && y == 2) || (x == 2 && y == 3) || (x == 3 && y == 1)) {
    computerScore += 1;
    console.log(
    "You lost this round! " +
        computerChoice +
        " beats " +
        humanChoice +
        " .",
    );
    return;
} else if ((x == 1 && y == 3) || (x == 2 && y == 1) || (x == 3 && y == 2)) {
    humanScore += 1;
    console.log(
    "You won this round! " +
        humanChoice +
        " beats " +
        computerChoice +
        " .",
    );
    return;
} else {
    console.log("It's a tie!");
    return;
}
}

