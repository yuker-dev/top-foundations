// Variables
const container = document.querySelector("#container");
let perSide = 16
let gridSize = perSide * perSide

// Create square function
function createSquare() {
	const square = document.createElement("div");
	square.classList.add("square");
	container.append(square);
}

for (let i = 0; i < gridSize; i++) {
	createSquare();
	console.log(`Div number: ${i}`);
}
