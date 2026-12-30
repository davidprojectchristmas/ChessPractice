/* =====================================================================
   THE TRAINER. You are always Black. The opening lines are in lines.js.

   Three modes:
     learn     shows you each move and why, and you play it
     practise  you play the chosen line from memory
     mix       like practise, but White picks the line and keeps it secret
   In practise and mix, a wrong move shows the answer and the reason, and
   then the line starts again from move 1.
   ===================================================================== */
import { Chess } from "./chess.js";
import { LINES } from "./lines.js";

const $ = id => document.getElementById(id);
const NAMES = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const WHITE_DELAY = 550; // milliseconds before White replies

/* ---------- Get the lines ready -------------------------------------- */
// A position, ignoring the move counters, so that shared positions match.
const positionKey = game => game.fen().split(" ").slice(0, 4).join(" ");

const reasons = {}; // position -> why Black plays the move there
for (const line of LINES) {
  const game = new Chess();
  line.list = line.moves.split(" ");
  line.list.forEach((san, i) => {
    const text = i % 2 === 1 && line.why[(i + 1) / 2];
    if (text) reasons[positionKey(game)] = text;
    game.move(san);
  });
}

/* ---------- What we remember between visits --------------------------- */
const SAVE_KEY = "caro-kann-practice";
let saved = { mode: "learn", line: LINES[0].id, done: {} };
try { saved = Object.assign(saved, JSON.parse(localStorage.getItem(SAVE_KEY))); } catch (e) { /* nothing saved yet */ }
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); } catch (e) { /* storage is switched off */ }
}

/* ---------- The current game ------------------------------------------ */
let mode = ["learn", "practise", "mix"].includes(saved.mode) ? saved.mode : "learn";
let line = LINES.find(l => l.id === saved.line) || LINES[0];
let game = new Chess();
let state = "waiting"; // waiting (White is moving), yours, wrong, done
let selected = null;
let wrongMove = null;
let timer = 0;

const step = () => game.history().length;
const nextSan = () => line.list[step()];
const reason = () => reasons[positionKey(game)] || "";
function nextMove() { // the full details of the next move, without playing it
  const copy = new Chess(game.fen());
  return copy.move(nextSan());
}
const numbered = san => Math.floor(step() / 2) + 1 + "..." + san;

function start(newLine = line) {
  clearTimeout(timer);
  line = newLine;
  game = new Chess();
  selected = wrongMove = null;
  if (mode !== "mix") saved.line = line.id;
  saved.mode = mode;
  save();
  say("You're Black", mode === "learn"
    ? "Follow the arrow and read why each move is played."
    : "Play the line from memory. One wrong move and you start again.");
  whiteTurn();
}

function whiteTurn() {
  state = "waiting";
  draw();
  timer = setTimeout(() => {
    const move = game.move(nextSan());
    state = "yours";
    if (mode === "learn") say("Play " + numbered(nextSan()), reason());
    draw();
    slide(move);
  }, WHITE_DELAY);
}

function tryMove(from, to, dragged) {
  const right = nextMove();
  selected = null;
  if (from === right.from && to === right.to) {
    const title = numbered(right.san);
    const why = reason();
    const move = game.move(right.san);
    if (mode !== "learn") say(title + " is right", why);
    if (step() >= line.list.length) finish();
    else whiteTurn();
    if (!dragged) slide(move);
  } else if (mode === "learn") {
    draw(); // just let them try again, the arrow shows the move
  } else {
    wrongMove = { from, to, san: new Chess(game.fen()).move({ from, to, promotion: "q" }).san };
    showAnswer(wrongMove.san + " isn't the move. Play " + numbered(right.san));
  }
}

function showAnswer(title) {
  state = "wrong";
  selected = null;
  say(title, reason(), "is-wrong");
  draw();
}

function finish() {
  state = "done";
  if (mode === "learn") {
    say("That's the whole line", line.plan, "is-done");
  } else {
    saved.done[line.id] = (saved.done[line.id] || 0) + 1;
    save();
    say("Line complete, no mistakes", line.plan, "is-done");
  }
  draw();
}

function goBack() { // learn mode: undo your last move and White's reply
  clearTimeout(timer);
  // If White hasn't replied yet, only your own move needs undoing.
  game.undo();
  if (game.turn() === "w") game.undo();
  state = "yours";
  selected = null;
  say("Play " + numbered(nextSan()), reason());
  draw();
}

// Pick the variation first, so ones with more lines don't come up more often.
function surprise() {
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const others = LINES.filter(l => l !== line);
  const group = pick([...new Set(others.map(l => l.group))]);
  return pick(others.filter(l => l.group === group));
}
const nextLine = () => LINES[(LINES.indexOf(line) + 1) % LINES.length];

function setMode(newMode) {
  mode = newMode;
  if (mode === "mix") return start(surprise());
  start(LINES.find(l => l.id === saved.line) || line);
}

/* ---------- Drawing --------------------------------------------------- */
function say(title, text, look = "") {
  $("message-title").textContent = title;
  $("message-text").textContent = text;
  $("message").className = look;
}

// Load the piece drawings into the page once, so they never flicker.
const sprite = document.createElement("div");
sprite.hidden = true;
sprite.innerHTML = (await (await fetch("images/pieces.svg")).text()).replace(/^[^]*?(?=<svg)/, "");
document.body.append(sprite);

const pieceSvg = p => `<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#${p.color}${p.type}"/></svg>`;

// Make the 64 squares once, seen from Black's side (h1 is top left).
const squares = {};
for (let rank = 1; rank <= 8; rank++) {
  for (const file of "hgfedcba") {
    const el = document.createElement("button");
    const col = "abcdefgh".indexOf(file) + 1;
    el.className = "sq" + ((col + rank) % 2 === 0 ? " dark" : "");
    el.dataset.square = file + rank;
    el.innerHTML = '<span class="piece"></span>'
      + (file === "h" ? `<i class="rank">${rank}</i>` : "")
      + (rank === 8 ? `<i class="file">${file}</i>` : "");
    $("board").append(el);
    squares[file + rank] = el;
  }
}
$("board").insertAdjacentHTML("beforeend", '<svg id="arrow" viewBox="0 0 8 8" aria-hidden="true"></svg>');

function draw() {
  const last = game.history({ verbose: true }).pop();
  const targets = selected ? game.moves({ square: selected, verbose: true }).map(m => m.to) : [];
  for (const name in squares) {
    const el = squares[name];
    const piece = game.get(name);
    const code = piece ? piece.color + piece.type : "";
    if (el.dataset.piece !== code) { // only touch squares that changed
      el.dataset.piece = code;
      el.querySelector(".piece").innerHTML = piece ? pieceSvg(piece) : "";
    }
    el.setAttribute("aria-label", name + (piece ? `, ${piece.color === "w" ? "white" : "black"} ${NAMES[piece.type]}` : ""));
    el.classList.toggle("last", !!last && (last.from === name || last.to === name));
    el.classList.toggle("selected", selected === name);
    el.classList.toggle("target", targets.includes(name));
    el.classList.toggle("full", !!piece);
    el.classList.toggle("wrong", state === "wrong" && !!wrongMove && wrongMove.to === name);
  }
  const showArrow = state === "wrong" || (state === "yours" && mode === "learn");
  $("arrow").innerHTML = showArrow ? arrow(nextMove()) : "";

  const secret = mode === "mix" && state !== "done";
  $("line-group").textContent = secret ? "Surprise mix" : line.group + " variation";
  if (line.group === "Other tries" && !secret) $("line-group").textContent = line.group;
  $("line-name").textContent = secret ? "Which line is White playing?" : line.name;

  const sans = game.history();
  let html = "";
  for (let i = 0; i < sans.length; i += 2) html += `<li>${i / 2 + 1}. ${sans[i]} <b>${sans[i + 1] || ""}</b></li>`;
  $("moves").innerHTML = html;

  document.querySelectorAll(".modes button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  drawButtons();
  drawLines();
}

function arrow(move) {
  const point = sq => ["hgfedcba".indexOf(sq[0]) + 0.5, Number(sq[1]) - 0.5];
  const [x1, y1] = point(move.from), [x2, y2] = point(move.to);
  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<g transform="translate(${x1} ${y1}) rotate(${angle})" opacity=".85">
    <path d="M.25 -.09H${length - 0.4}V-.27L${length - 0.02} 0L${length - 0.4} .27V.09H.25Z" fill="#0f8c69" stroke="#fff" stroke-width=".035"/></g>`;
}

function drawButtons() {
  let list = [];
  if (state === "wrong") {
    list = [["Start again from move 1", () => start()]];
  } else if (state === "done" && mode === "learn") {
    list = [["Practise this line", () => setMode("practise")], ["Learn the next line", () => start(nextLine())]];
  } else if (state === "done" && mode === "mix") {
    list = [["Next surprise", () => start(surprise())], ["Play it again", () => start()]];
  } else if (state === "done") {
    list = [["Play it again", () => start()], ["Next line", () => start(nextLine())]];
  } else if (mode === "learn") {
    if (step() >= 2) list = [["Back one move", goBack], ["Start again", () => start()]];
  } else if (state === "yours") {
    list = [["I don't know", () => { wrongMove = null; showAnswer("Play " + numbered(nextSan())); }]];
  }
  $("buttons").replaceChildren(...list.map(([label, action], i) => {
    const b = document.createElement("button");
    b.textContent = label;
    if (i === 0 && (state === "wrong" || state === "done")) b.className = "main";
    b.onclick = action;
    return b;
  }));
}

function drawLines() {
  const known = LINES.filter(l => saved.done[l.id]).length;
  $("progress").textContent = `${known} of ${LINES.length} lines played from memory without a mistake.`;
  const groups = [...new Set(LINES.map(l => l.group))];
  $("lines").innerHTML = groups.map(group => `<div class="group"><h3>${group}</h3>` +
    LINES.filter(l => l.group === group).map(l => {
      const n = saved.done[l.id] || 0;
      return `<button data-line="${l.id}" aria-current="${l === line && mode !== "mix"}"><span>${l.name}</span>
        <span class="count${n ? " known" : ""}">${n ? (n === 1 ? "Done once" : `Done ${n} times`) : "Not yet"}</span></button>`;
    }).join("") + "</div>").join("");
}

// Slide a piece from its old square to its new one.
function slide(move) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hop = (from, to) => {
    const a = squares[from].getBoundingClientRect(), b = squares[to].getBoundingClientRect();
    const piece = squares[to].querySelector("svg");
    squares[to].style.zIndex = 3;
    piece.animate([{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: "none" }],
      { duration: 220, easing: "ease-out" }).onfinish = () => { squares[to].style.zIndex = ""; };
  };
  hop(move.from, move.to);
  const rank = move.to[1];
  if (move.san.startsWith("O-O-O")) hop("a" + rank, "d" + rank);
  else if (move.san.startsWith("O-O")) hop("h" + rank, "f" + rank);
}

/* ---------- Moving pieces: tap-tap, drag, or keyboard ------------------ */
const isMine = sq => game.get(sq)?.color === "b";
const canGo = (from, to) => game.moves({ square: from, verbose: true }).some(m => m.to === to);

function choose(sq) { // tapping (or pressing Enter on) a square
  if (state !== "yours") return;
  if (selected && canGo(selected, sq)) return tryMove(selected, sq);
  selected = isMine(sq) && sq !== selected ? sq : null;
  draw();
}

let drag = null;
$("board").addEventListener("pointerdown", e => {
  const sq = e.target.closest(".sq")?.dataset.square;
  if (!sq || !e.isPrimary || e.button) return;
  drag = { sq, x: e.clientX, y: e.clientY, ghost: null };
  $("board").setPointerCapture(e.pointerId);
});
$("board").addEventListener("pointermove", e => {
  if (!drag) return;
  if (!drag.ghost) {
    if (state !== "yours" || !isMine(drag.sq) || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    selected = drag.sq;
    draw();
    drag.ghost = squares[drag.sq].querySelector("svg").cloneNode(true);
    drag.ghost.setAttribute("class", "ghost");
    drag.ghost.style.width = squares[drag.sq].offsetWidth + "px";
    document.body.append(drag.ghost);
    squares[drag.sq].classList.add("lifting");
  }
  drag.ghost.style.left = e.clientX + "px";
  drag.ghost.style.top = e.clientY + "px";
});
function endDrag(e) {
  if (!drag) return;
  const { sq, ghost } = drag;
  drag = null;
  squares[sq].classList.remove("lifting");
  if (!ghost) { if (e.type === "pointerup") choose(sq); return; }
  ghost.remove();
  const to = document.elementFromPoint(e.clientX, e.clientY)?.closest(".sq")?.dataset.square;
  if (e.type === "pointerup" && state === "yours" && to && canGo(sq, to)) return tryMove(sq, to, true);
  selected = null;
  draw();
}
$("board").addEventListener("pointerup", endDrag);
$("board").addEventListener("pointercancel", endDrag);
$("board").addEventListener("click", e => { // keyboard only: taps are handled above
  const sq = e.target.closest(".sq")?.dataset.square;
  if (sq && e.detail === 0) choose(sq);
});

/* ---------- Mode buttons and the list of lines ------------------------ */
document.querySelectorAll(".modes button").forEach(b => { b.onclick = () => setMode(b.dataset.mode); });
$("lines").addEventListener("click", e => {
  const id = e.target.closest("button")?.dataset.line;
  if (!id) return;
  if (mode === "mix") mode = "practise";
  start(LINES.find(l => l.id === id));
  scrollTo({ top: 0 });
});

if (mode === "mix") start(surprise()); else start();

/* ---------- Offline --------------------------------------------------- */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(reg => {
    reg.active.postMessage("check-files"); // replaces any saved files that have gone missing
    $("offline").textContent = "It works without internet after your first visit.";
  }).catch(() => { /* the site still works online */ });
}
