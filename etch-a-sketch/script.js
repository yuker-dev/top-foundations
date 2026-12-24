// Variables
const container = document.querySelector("#container");
const promptBtn = document.querySelector("#promptBtn");
let perSide = 0;
let gridSize = perSide * perSide;

// Define grid button

// On click event
promptBtn.addEventListener("click", () => {
	container.replaceChildren();
	perSide = prompt("How many squares would you like per side?");
	gridSize = perSide * perSide;
	console.clear()
	createGrid(gridSize)
});

// Create square function
function createSquare() {
	const square = document.createElement("div");
	square.classList.add("square");
	container.append(square);
}

// Loop to create the grid
function createGrid(gridSize) {
	for (let i = 1; i < gridSize + 1; i++) {
		createSquare();
		console.log(`Div number: ${i}`);
	}
}
