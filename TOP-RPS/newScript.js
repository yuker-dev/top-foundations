// Inital variables
let computerChoice = "";
let humanChoice = "";
let intComputerChoice = 0;
let intHumanChoice = 0;
let computerScore = 0
let humanScore = 0
const rockBtn = document.querySelector("#rock")
const paperBtn = document.querySelector("#paper")
const scissorsBtn = document.querySelector("#scissors")

// 1 = Rock
// 2 = Paper
// 3- = Scissors

// Human choice
function getHumanChoice() {
    rockBtn.addEventListener("click", (e) => {
        humanChoice = "Rock"
        console.log(humanChoice)
        return humanChoice
    })

    paperBtn.addEventListener("click", (e) => {
        humanChoice = "Paper"
        console.log(humanChoice)
        return humanChoice
    })

    scissorsBtn.addEventListener("click", (e) => {
        humanChoice = "Scissors"
        console.log(humanChoice)
        return humanChoice
    })
}

// Converter
function convert(int) {
    if (int == 1) {return choice = "Rock"}
    else if (int == 2) {return choice = "Paper"}
    else if (int == 3) {return choice = "Scissors"}
}

// Robot choice
function getComputerChoice() {
  intComputerChoice = Math.floor(Math.random() * 3 + 1)
  computerChoice = convert(intComputerChoice)
  console.log(intComputerChoice)
  console.log(computerChoice)
}

function playRound(human, computer) {
    
}
