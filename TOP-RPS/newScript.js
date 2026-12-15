// Inital variables
let computerChoice = 0;
let humanChoice = 0;
let intComputerChoice = 0;
let intHumanChoice = 0;
const rockBtn = document.querySelector("#rock")
const paperBtn = document.querySelector("#paper")
const scissorsBtn = document.querySelector("#scissors")

// 1 = Rock
// 2 = Paper
// 3- = Scissors

function getHumanChoice() {
    rockBtn.addEventListener("click", (e) => {
        return humanChoice = 1;
    })

    paperBtn.addEventListener("click", (e) => {
        return humanChoice = 2;
    })

    scissorsBtn.addEventListener("click", (e) => {
        return humanChoice = 3;
    })
}
// Robot choice
function getComputerChoice() {
  return (intComputerChoice = Math.floor(Math.random() * 3 + 1));
}


getHumanChoice()