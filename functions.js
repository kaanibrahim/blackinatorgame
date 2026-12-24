const ROUND_LENGTH = 30000;
const BEST_KEY = "blackinator-best";

const page = document.body;
const frame = document.getElementById("frame");
const grid = document.getElementById("grid");
const result = document.getElementById("result");
const again = document.getElementById("again");
const modeButtons = document.querySelectorAll("#modes button");

let mode = "timed";
let state = "ready"; // ready (clock waits for the first tap), playing, or over
let locked = false;  // true while a finished board is showing green
let score = 0;
let best = loadBest();
let endsAt = 0;
let squares = [];    // true means black
let nextBoard;       // timeout that brings in the next board

// Storage can be blocked, in which case the best score lasts until the page closes
function loadBest(){
    try {
        return Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
        return 0;
    }
}

function saveBest(){
    try {
        localStorage.setItem(BEST_KEY, best);
    } catch {}
}

// Timed rounds move up to a bigger board after every five cleared
function gridSize(){
    return mode === "endless" ? 3 : Math.min(5, 3 + Math.floor(score / 5));
}

function drawSquare(index){
    const size = gridSize();
    const button = grid.children[index];
    const colour = squares[index] ? "black" : "white";
    button.className = "grid-item " + colour;
    button.setAttribute("aria-label", `Row ${Math.floor(index / size) + 1}, column ${index % size + 1}, ${colour}`);
}

function generateGrid(){
    const count = gridSize() ** 2;
    const previous = squares.join();
    // Always leave something to do, and never deal the same board twice in a row
    do {
        squares = Array.from({ length: count }, () => Math.random() < 0.5);
    } while (squares.filter(black => !black).length < 2 || squares.join() === previous);

    if (grid.children.length !== count){
        const focused = [...grid.children].indexOf(document.activeElement);
        grid.style.setProperty("--size", gridSize());
        grid.replaceChildren(...squares.map(() => {
            const button = document.createElement("button");
            button.type = "button";
            return button;
        }));
        if (focused >= 0) grid.children[focused].focus();
    }
    squares.forEach((black, index) => drawSquare(index));
    frame.classList.remove("complete");
    locked = false;
}

function updateScore(){
    document.getElementById("score").textContent = score;
    document.getElementById("best").textContent = best;
}

function drawClock(left){
    frame.style.setProperty("--left", left / ROUND_LENGTH);
    document.getElementById("time").textContent = Math.ceil(left / 1000);
}

function newGame(){
    clearTimeout(nextBoard);
    state = "ready";
    score = 0;
    result.hidden = true;
    page.classList.toggle("endless", mode === "endless");
    document.getElementById("rule").textContent = mode === "endless"
        ? "Turn every square black. No clock, no rush."
        : "Turn every square black. Hit a black one and it turns white.";
    modeButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.mode === mode));
    updateScore();
    drawClock(ROUND_LENGTH);
    generateGrid();
}

function tick(){
    if (state !== "playing" || mode !== "timed") return;
    const left = Math.max(0, endsAt - performance.now());
    drawClock(left);
    if (left === 0){
        endRound();
    } else {
        requestAnimationFrame(tick);
    }
}

function endRound(){
    clearTimeout(nextBoard);
    state = "over";
    frame.classList.remove("complete");
    const beaten = score > best;
    if (beaten){
        best = score;
        saveBest();
    }
    updateScore();

    const number = document.createElement("strong");
    number.textContent = score;
    const note = beaten ? "New best!" : `Your best is ${best}.`;
    result.hidden = false;
    document.getElementById("result-text").replaceChildren(
        number, ` ${score === 1 ? "board" : "boards"} cleared. ${note}`);

    // Wait a moment, so that a tap meant for the board doesn't start a new round
    again.disabled = true;
    setTimeout(() => {
        again.disabled = false;
        if (state === "over") again.focus({ preventScroll: true });
    }, 700);
}

function hitSquare(index){
    if (index < 0 || locked || state === "over") return;
    // Only a timed round punishes hitting a black square
    if (squares[index] && mode === "endless") return;

    if (state === "ready"){
        state = "playing";
        endsAt = performance.now() + ROUND_LENGTH;
        requestAnimationFrame(tick);
    }

    squares[index] = !squares[index];
    drawSquare(index);
    if (!squares[index]) grid.children[index].classList.add("mistake");

    if (squares.every(black => black)){
        locked = true;
        score++;
        updateScore();
        frame.classList.add("complete");
        nextBoard = setTimeout(generateGrid, mode === "endless" ? 500 : 180);
    }
}

function squareIndex(event){
    return [...grid.children].indexOf(event.target);
}

// pointerdown reacts faster than click, and lets two thumbs play at once
grid.addEventListener("pointerdown", event => {
    if (event.button === 0) hitSquare(squareIndex(event));
});

// Keyboards and screen readers send a click with no pointer press (detail is 0)
grid.addEventListener("click", event => {
    if (event.detail === 0) hitSquare(squareIndex(event));
});

grid.addEventListener("keydown", event => {
    const size = Math.sqrt(squares.length);
    const index = squareIndex(event);
    const column = index % size;
    let target;
    if (event.key === "ArrowLeft" && column > 0) target = index - 1;
    if (event.key === "ArrowRight" && column < size - 1) target = index + 1;
    if (event.key === "ArrowUp") target = index - size;
    if (event.key === "ArrowDown") target = index + size;
    if (event.key.startsWith("Arrow")) event.preventDefault();
    grid.children[target]?.focus();
});

again.addEventListener("click", () => {
    newGame();
    grid.children[0].focus({ preventScroll: true });
});

modeButtons.forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    newGame();
}));

newGame();
