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
    { name: "a rainbow", art: ["........", ".rrrrrr.", "rroooorr", "rooyyoor", "royggyor", "roy..yor", "roy..yor", "www..www"] },
    { name: "a star", art: ["...yy...", "...yy...", "yyyyyyyy", ".yyyyyy.", "..yyyy..", ".yyyyyy.", ".yy..yy.", "yy....yy"] },
    { name: "a mushroom", art: ["..rrrr..", ".rwrrrr.", "rrrrrwwr", "rwwrrwwr", "rwwrrrrr", "..wwww..", "..wwww..", "..wwww.."] },
    { name: "a penguin", art: ["..bbbb..", ".bwbbwb.", ".bboobb.", "bbwwwwbb", "bbwwwwbb", "bbwwwwbb", ".bwwwwb.", "..o..o.."] },
    { name: "an ice cream", art: ["..pppp..", ".pppppp.", ".pwpppp.", "pppppppp", ".oooooo.", "..onno..", "..oooo..", "...oo..."] },
    { name: "a sailing boat", art: ["...nw...", "...nww..", "...nwww.", "...nwwww", "...n....", "rrrrrrrr", ".rrrrrr.", "bbbbbbbb"] },
    { name: "a butterfly", art: ["v.n..n.v", "vv.nn.vv", "vpvnnvpv", "vvvnnvvv", ".vvnnvv.", "vpvnnvpv", "vvvnnvvv", ".v....v."] },
    { name: "an apple", art: ["....n.g.", "...ngg..", ".rrnrrr.", "rwrrrrrr", "rrrrrrrr", "rrrrrrrr", ".rrrrrr.", "..rrrr.."] },
    { name: "a ghost", art: ["..wwww..", ".wwwwww.", "ww.ww.ww", "ww.ww.ww", "wwwwwwww", "wwwwwwww", "wwwwwwww", "w.w..w.w"] },
    { name: "a car", art: ["........", "..bbbb..", ".bllbll.", "bbbbbbbb", "ybbbbbbr", "bbbbbbbb", ".ss..ss.", ".ss..ss."] },
    { name: "a frog", art: [".gg..gg.", "gw.gg.wg", "gggggggg", "gggggggg", "grrrrrrg", "gggggggg", ".gggggg.", "gg....gg"] },
    { name: "a crown", art: ["........", "y..yy..y", "yy.yy.yy", "yyyyyyyy", "yyryybyy", "yyyyyyyy", "yyyyyyyy", "........"] },
    { name: "a duck", art: ["..yyy...", ".yy.yy..", "ooyyyy..", "..yyy..y", ".yyyyyyy", ".yyyyyyy", "..yyyyy.", "bbbbbbbb"] },
    { name: "an umbrella", art: ["...ss...", "..ryyr..", ".rryyrr.", "rrryyrrr", "....s...", "....s...", ".s..s...", "..ss...."] },
    { name: "a strawberry", art: ["..g..g..", ".gggggg.", "rrggggrr", "rrrrrrrr", "ryrryrrr", "rrrrrryr", ".ryrrrr.", "..rrrr.."] },
    { name: "a robot", art: ["...rr...", ".ssssss.", ".slssls.", ".ssssss.", ".srrrrs.", "..ssss..", "bbbbbbbb", "b.bbbb.b"] },
    { name: "a cactus", art: ["...gg...", "...gg..g", "g..gg..g", "g..ggggg", "gggggg..", "...gg...", ".oooooo.", "..oooo.."] },
    { name: "a moon", art: ["..yyyy..", ".yyy....", "yyy.....", "yyy.....", "yyy.....", "yyy....y", ".yyyyyy.", "..yyyy.."] },
    { name: "a present", art: [".yy..yy.", "..yyyy..", "vvvyyvvv", "vvvyyvvv", "yyyyyyyy", "vvvyyvvv", "vvvyyvvv", "vvvyyvvv"] }
];

// ---------- The game ----------

const SAVE_KEY = "kaan-blackinator";
const $ = (id) => document.getElementById(id);

let mode = "classic";   // "classic" is always 3 x 3, "pictures" has growing boards
const cleared = { pictures: 0, classic: 0 }; // how many boards have been finished in each mode
let order = PICTURES.map((p, i) => i); // the order the pictures come in, by their place in the list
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

const allFound = () => mode === "pictures" && cleared.pictures >= PICTURES.length;

function generateGrid() {
    if (allFound()) { showEnd(); return; }
    const board = cleared[mode] + 1;
    const canNeedTwo = mode === "pictures" && board >= 4;
    clearTimeout(timer);
    fingers.clear(); // a swipe on the old board shouldn't carry on to this one
    complete = false;
    gridSize = sizeOfBoard(board);
    document.body.classList.remove("complete");
    $("next").classList.add("hidden");
    $("next").textContent = "Next board";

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
        : board === 1 ? "Tap or swipe to turn every square black" : mode === "classic" ? "" : `Board ${board}`;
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
    const picture = PICTURES[order[cleared.pictures]];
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
        $("message").textContent = `You found ${picture.name}!`;
        $("next").textContent = allFound() ? "Start again" : "Next board";
        $("next").classList.remove("hidden");
        if (hadFocus) $("next").focus({ preventScroll: true });
        showGallery();
    }, 250);
}

function nextBoard() {
    if (!document.body.classList.contains("complete")) return;
    if (allFound()) askToReset();
    else generateGrid();
}

// With every picture found there are no boards left, so stay on the last picture.
function showEnd() {
    clearTimeout(timer);
    complete = true;
    document.body.classList.add("complete");
    $("grid").innerHTML = drawPicture(PICTURES[order[PICTURES.length - 1]], false);
    $("message").textContent = "That's all of them!";
    $("next").textContent = "Start again";
    $("next").classList.remove("hidden");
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
        ? `You found all ${found} pictures!` : `Pictures found: ${found} of ${PICTURES.length}`;
    $("gallery").innerHTML = order.map((p, i) => i < found ? drawPicture(PICTURES[p], false) : "<span></span>").join("");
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
    if (complete) { if (!allFound() && Date.now() - completeTime > 900) nextBoard(); return; }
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

$("next").addEventListener("click", () => {
    nextBoard();
    if (!complete) $("grid").firstElementChild.focus({ preventScroll: true });
});

// ---------- Saving ----------

function save() {
    // Saving can fail in private browsing. The game still works without it.
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ cleared: cleared.pictures, classic: cleared.classic, lastMode: mode, order })); } catch (error) {}
}

function load() {
    try {
        const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
        if (!saved) return;
        if (Number.isInteger(saved.cleared) && saved.cleared > 0) cleared.pictures = saved.cleared;
        if (Number.isInteger(saved.classic) && saved.classic > 0) cleared.classic = saved.classic;
        if (saved.lastMode === "pictures") mode = "pictures";
        if (Array.isArray(saved.order)) {
            // Pictures added to the list since the last visit go at the end.
            const known = [...new Set(saved.order)].filter((i) => i in PICTURES);
            order = [...known, ...order.filter((i) => !known.includes(i))];
        } else {
            // Older saves had 12 pictures that came round again, so bring in the newer ones next.
            cleared.pictures = Math.min(cleared.pictures, 12);
            order = [...order.slice(0, cleared.pictures), ...order.slice(12), ...order.slice(cleared.pictures, 12)];
        }
    } catch (error) {}
}

function askToReset() {
    $("resetDialog").returnValue = "";
    $("resetDialog").showModal();
}

$("reset").addEventListener("click", askToReset);
$("resetDialog").addEventListener("close", () => {
    if ($("resetDialog").returnValue !== "reset") return;
    if (mode === "pictures") {
        // Pictures already seen go to the back, so a new game carries on with different ones.
        order = [...order.slice(cleared.pictures), ...order.slice(0, cleared.pictures)];
    }
    cleared[mode] = 0;
    save();
    generateGrid();
    showGallery();
});

// ---------- Start ----------

$("currentYear").textContent = new Date().getFullYear();
load();
showMode();
