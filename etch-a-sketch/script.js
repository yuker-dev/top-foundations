// Variables
const container = document.querySelector("#container");
const promptBtn = document.querySelector("#promptBtn");
let perSide = 16;
let gridSize = perSide * perSide;

// Initial call
createGrid(gridSize);
// Define grid button
promptBtn.addEventListener("click", () => {
	container.replaceChildren();
	perSide = prompt("How many squares would you like per side?");
	let squareSize = 960/perSide
	gridSize = perSide * perSide;
	createGrid(gridSize);
	square.style.width = `${squareSize}px`
	square.style.height = `${squareSize}px`
});

// Create square function
function createSquare() {
	const square = document.createElement("div");
	square.classList.add("square");
	square.addEventListener("mouseenter", () => {
		console.log("Event fired: Mouse Enter ");
	});
	container.append(square);
}

// Loop to create the grid
function createGrid(gridSize) {
	for (let i = 1; i < gridSize + 1; i++) {
		createSquare();
	}
}
