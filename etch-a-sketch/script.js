// Variables
const container = document.querySelector("#container")

// Create square function
function createSquare() {
    const square = document.createElement("div");
	square.classList.add("square");
	container.append(square);
}

for (let i = 0; i < 16; i++) {
    createSquare()
    console.log(`Div number: ${i}`)
}