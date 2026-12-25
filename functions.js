// ---------- Pictures ----------
// Each letter is one coloured square and a dot is a black one. Add your own at the end of the list!

const COLOURS = {
    r: "#e8394a", p: "#ff9ebb", o: "#f0a552", y: "#ffd35c", g: "#2fae5f", d: "#0d7a45", t: "#19b0a8",
    b: "#2a66dc", l: "#add8e6", v: "#7a5bd0", n: "#8a4b26", w: "#ffffff", s: "#9aa3b2"
};

const PICTURES = [
    { name: "a heart", art: ["........", ".rr..rr.", "rwrrrrrr", "rrrrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr..", "...rr..."] },
    { name: "a smiley face", art: ["..yyyy..", ".yyyyyy.", "yy.yy.yy", "yyyyyyyy", "y.yyyy.y", "yy....yy", ".yyyyyy.", "..yyyy.."] },
    { name: "a fish", art: ["........", "...bb...", "b.llll..", "bblllwl.", "bblllllb", "b.llll..", "...bb...", "........"] },
    { name: "a flower", art: ["..pppp..", ".pppppp.", ".ppyypp.", ".ppyypp.", ".pppppp.", "..pppp..", "g..gg..g", ".gggggg."] },
    { name: "a cat", art: ["o......o", "oo....oo", "oooooooo", "o.oooo.o", "oooppooo", "oww..wwo", ".owwwwo.", "..oooo.."] },
    { name: "a house", art: ["...rr...", "..rrrr..", ".rrrrrr.", "rrrrrrrr", ".yyyyyy.", ".ylynny.", ".yyynny.", "gggnnggg"] },
    { name: "a cookie", art: ["..oooo..", ".oonooo.", "oooooono", "onoooooo", "ooooonoo", "oonooooo", ".oooono.", "..oooo.."] },
    { name: "a mountain", art: ["llllllyy", "lllwwlyy", "llwwwwll", "llvwvvll", "lvvvvvvl", "lvvvvvvl", "vvvvvvvv", "dddddddd"] },
    { name: "a rocket", art: ["...rr...", "...ww...", "..wwww..", "..wbbw..", "..wwww..", ".rwwwwr.", ".r.oo.r.", "...yy..."] },
    { name: "a tree", art: ["...yy...", "...gg...", "..gggg..", "..grgg..", ".gggggg.", ".gyggbg.", "gggggggg", "...nn..."] },
    { name: "a chess pawn", art: ["........", "...ww...", "..wwww..", "..wwww..", "...ww...", "...ww...", "..wwww..", ".wwwwww."] },
    { name: "a rainbow", art: ["........", ".rrrrrr.", "rroooorr", "rooyyoor", "royggyor", "roy..yor", "roy..yor", "www..www"] }
];

// ---------- The game ----------

const SAVE_KEY = "kaan-blackinator";
const $ = (id) => document.getElementById(id);

let mode = "classic";   // "classic" is always 3 x 3, "pictures" has growing boards
const cleared = { pictures: 0, classic: 0 }; // how many boards have been finished in each mode
let gridSize = 3;
let complete = false;
let completeTime = 0;
let timer = 0;          // for what happens after a board is finished

// Boards get bigger as you go, up to 7 x 7. Classic boards stay the same size.
function sizeOfBoard(board) {
    if (mode === "classic") return 3;
    if (board <= 2) return 3;
    if (board <= 5) return 4;
    if (board <= 8) return 5;
    if (board <= 12) return 6;
    return 7;
}

function generateGrid() {
    const board = cleared[mode] + 1;
    const canNeedTwo = mode === "pictures" && board >= 4;
    clearTimeout(timer);
    fingers.clear(); // a swipe on the old board shouldn't carry on to this one
    complete = false;
    gridSize = sizeOfBoard(board);
    document.body.classList.remove("complete");
    $("next").classList.add("hidden");

    const grid = $("grid");
    grid.style.setProperty("--size", gridSize);
    grid.innerHTML = "";

    // Shuffle the squares, then make about half of them white.
    const total = gridSize * gridSize;
    const order = [...Array(total).keys()];
    for (let i = total - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    const whites = Math.round(total * (0.45 + Math.random() * 0.2));

    for (let i = 0; i < total; i++) {
        const square = document.createElement("button");
        square.type = "button";
        square.className = "square";
        // "taps" is how many goes the square needs. From board 4 in pictures mode, some white squares need two.
        const isWhite = order[i] < whites;
        square.dataset.taps = !isWhite ? 0 : canNeedTwo && Math.random() < 0.25 ? 2 : 1;
        grid.append(square);
        drawSquare(square);
    }

    $("message").textContent = canNeedTwo && board === 4 ? "Squares with grey need two goes"
        : board === 1 ? "Tap or swipe to turn every square black" : `Board ${board}`;
}

function drawSquare(square) {
    const taps = Number(square.dataset.taps);
    const number = [...$("grid").children].indexOf(square);
    square.classList.toggle("black", taps === 0);
    square.classList.toggle("twice", taps === 2);
    square.setAttribute("aria-label", `Row ${Math.floor(number / gridSize) + 1}, column ${number % gridSize + 1}: `
        + ["black", "white", "white, needs two goes"][taps]);
}

function changeColour(square) {
    if (complete || square.dataset.taps === "0") return;
    square.dataset.taps -= 1;
    drawSquare(square);
    if ([...$("grid").children].every((s) => s.dataset.taps === "0")) finishBoard();
}

function finishBoard() {
    const picture = PICTURES[cleared.pictures % PICTURES.length];
    const isNew = cleared.pictures < PICTURES.length;
    const hadFocus = $("grid").contains(document.activeElement);
    complete = true;
    cleared[mode]++;
    save();

    // Leave the last square black for a moment before showing the picture.
    timer = setTimeout(() => {
        completeTime = Date.now();
        document.body.classList.add("complete");
        if (mode === "classic") {
            // Classic has no picture, so go straight on to the next board.
            $("message").textContent = "All black!";
            showGallery();
            timer = setTimeout(() => {
                generateGrid();
                if (hadFocus) $("grid").firstElementChild.focus({ preventScroll: true });
            }, 700);
            return;
        }
        $("grid").innerHTML = drawPicture(picture, true);
        $("message").textContent = isNew ? `You found ${picture.name}!` : `It's ${picture.name} again!`;
        $("next").classList.remove("hidden");
        if (hadFocus) $("next").focus({ preventScroll: true });
        showGallery();
    }, 250);
}

function nextBoard() {
    if (!document.body.classList.contains("complete")) return;
    generateGrid();
}

// ---------- Pictures and gallery ----------

function drawPicture(picture, animated) {
    let squares = "";
    picture.art.forEach((row, y) => [...row].forEach((letter, x) => {
        if (letter === ".") return;
        const delay = animated ? ` style="animation-delay:${(x + y) * 40}ms"` : "";
        squares += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${COLOURS[letter]}"${delay}/>`;
    }));
    return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" role="img" aria-label="${picture.name}">${squares}</svg>`;
}

function showGallery() {
    if (mode === "classic") {
        $("found").textContent = `Boards cleared: ${cleared.classic}`;
        return;
    }
    const found = Math.min(cleared.pictures, PICTURES.length);
    $("found").textContent = found === PICTURES.length
        ? `You found every picture! Boards cleared: ${cleared.pictures}` : `Pictures found: ${found} of ${PICTURES.length}`;
    $("gallery").innerHTML = PICTURES.map((p, i) => i < found ? drawPicture(p, false) : "<span></span>").join("");
}

// ---------- Modes ----------

function showMode() {
    document.body.classList.toggle("classic", mode === "classic");
    for (const button of $("modes").children) button.setAttribute("aria-pressed", button.dataset.mode === mode);
    $("resetText").textContent = mode === "classic"
        ? "This sets your classic boards cleared back to 0. Your pictures are safe."
        : "This takes you back to board 1 and hides all your pictures.";
    generateGrid();
    showGallery();
}

$("modes").addEventListener("click", (event) => {
    const chosen = event.target.closest("button")?.dataset.mode;
    if (!chosen || chosen === mode) return;
    mode = chosen;
    save();
    showMode();
});

// ---------- Tapping, swiping and keyboard ----------

const fingers = new Map(); // where each finger was last, and which square it was on

function touch(x, y, finger) {
    const square = document.elementFromPoint(x, y)?.closest(".square");
    if (square && square !== finger.square) changeColour(square);
    finger.square = square;
}

$("grid").addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    const finger = { x: event.clientX, y: event.clientY, square: null };
    fingers.set(event.pointerId, finger);
    touch(finger.x, finger.y, finger);
});

window.addEventListener("pointermove", (event) => {
    const finger = fingers.get(event.pointerId);
    if (!finger) return;
    // Check points along the way, so a fast swipe doesn't jump over squares.
    const fromX = finger.x, fromY = finger.y;
    const steps = Math.ceil(Math.hypot(event.clientX - fromX, event.clientY - fromY) / 10);
    for (let i = 1; i <= steps; i++) {
        touch(fromX + (event.clientX - fromX) * i / steps, fromY + (event.clientY - fromY) * i / steps, finger);
    }
    finger.x = event.clientX;
    finger.y = event.clientY;
});
for (const name of ["pointerup", "pointercancel"]) {
    window.addEventListener(name, (event) => fingers.delete(event.pointerId));
}

$("grid").addEventListener("click", (event) => {
    // Tapping the picture also moves on, but not by accident straight after finishing.
    if (complete) { if (Date.now() - completeTime > 900) nextBoard(); return; }
    // Keyboard clicks have no pointer, so they are counted here.
    const square = event.target.closest(".square");
    if (square && event.detail === 0) changeColour(square);
});

$("grid").addEventListener("keydown", (event) => {
    const number = [...$("grid").children].indexOf(document.activeElement);
    const column = number % gridSize;
    const move = { ArrowLeft: column > 0 ? -1 : 0, ArrowRight: column < gridSize - 1 ? 1 : 0, ArrowUp: -gridSize, ArrowDown: gridSize }[event.key];
    if (number < 0 || move === undefined) return;
    event.preventDefault();
    $("grid").children[number + move]?.focus();
});

$("next").addEventListener("click", () => { nextBoard(); $("grid").firstElementChild.focus({ preventScroll: true }); });

// ---------- Saving ----------

function save() {
    // Saving can fail in private browsing. The game still works without it.
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ cleared: cleared.pictures, classic: cleared.classic, lastMode: mode })); } catch (error) {}
}

function load() {
    try {
        const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
        if (!saved) return;
        if (Number.isInteger(saved.cleared) && saved.cleared > 0) cleared.pictures = saved.cleared;
        if (Number.isInteger(saved.classic) && saved.classic > 0) cleared.classic = saved.classic;
        if (saved.lastMode === "pictures") mode = "pictures";
    } catch (error) {}
}

$("reset").addEventListener("click", () => { $("resetDialog").returnValue = ""; $("resetDialog").showModal(); });
$("resetDialog").addEventListener("close", () => {
    if ($("resetDialog").returnValue !== "reset") return;
    cleared[mode] = 0;
    save();
    generateGrid();
    showGallery();
});

// ---------- Start ----------

$("currentYear").textContent = new Date().getFullYear();
load();
showMode();
