// Compound Interest — boot and wiring.
//
// Owns the page: starts shifts, wires clicks and keys to the brewing
// module, runs the one-second shift clock, and plays the little blips.
// Also owns the screenshot mode the maker uses for the entry's pictures:
//   ?shot=start&seed=1  — the title / how-to-play screen
//   ?shot=play&seed=1   — a round in progress, mid-brew
//   ?shot=end&seed=1    — the end-of-shift screen
// The seed makes every shot deterministic: the same seed always deals the
// same shelves, so the pictures are reproducible.

import { brew, brewWord, demoEndState, demoPlayState, pickHalf, startShift, tick } from "./brewing.js";
import { renderEndScreen, renderPlayScreen, renderTitleScreen, updateHud } from "./render.js";

let state = null;
let timerId = null;

const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") || "1");

// --- tiny sounds: two WebAudio blips, no audio files ---------------------
let audio = null;
function blip(ok) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const ctx = audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = ok ? 660 : 180;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (ok ? 0.25 : 0.4));
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (ok ? 0.25 : 0.4));
  } catch {
    // Sound is garnish: a browser without audio still plays fine.
  }
}

// --- shift lifecycle ------------------------------------------------------
function beginShift() {
  stopClock();
  state = startShift();
  renderPlayScreen(state);
  startClock();
  focusTypeBox();
}

function finishShift() {
  stopClock();
  renderEndScreen(state);
}

function startClock() {
  timerId = window.setInterval(() => {
    if (!state || state.phase !== "playing") return;
    if (tick(state, 1)) {
      finishShift();
    } else {
      updateHud(state);
    }
  }, 1000);
}

function stopClock() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function focusTypeBox() {
  const input = document.getElementById("type-input");
  if (input) input.focus();
}

// --- one brew --------------------------------------------------------------
function doBrew() {
  if (!state || state.phase !== "playing") return;
  const result = brew(state, Date.now());
  if (!result) return;
  blip(result.ok);
  if (state.phase === "over") finishShift();
  else renderPlayScreen(state);
  focusTypeBox();
}

function doBrewWord(raw) {
  if (!state || state.phase !== "playing") return;
  const result = brewWord(state, raw, Date.now());
  if (!result) return;
  blip(result.ok);
  if (state.phase === "over") finishShift();
  else renderPlayScreen(state);
  focusTypeBox();
}

// --- input: clicks, keys, typing -------------------------------------------
document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.id === "start-btn" || target.id === "again-btn") {
    beginShift();
    return;
  }
  if (target.id === "howto-btn") {
    renderTitleScreen();
    return;
  }
  if (target.id === "brew-btn") {
    doBrew();
    return;
  }
  if (target.classList.contains("tile")) {
    if (!state || state.phase !== "playing") return;
    pickHalf(state, target.dataset.side, target.dataset.half);
    renderPlayScreen(state);
    focusTypeBox();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "type-form") return;
  event.preventDefault();
  const input = document.getElementById("type-input");
  if (input) {
    doBrewWord(input.value);
    input.value = "";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "r" || event.key === "R") {
    if (state && state.phase === "over") beginShift();
  }
  if (event.key === "Enter" && state && state.phase === "playing") {
    const active = document.activeElement;
    if (active && active.id !== "type-input" && state.pickLeft && state.pickRight) {
      doBrew();
    }
  }
});

// --- boot -------------------------------------------------------------------
if (shot === "start") {
  renderTitleScreen();
} else if (shot === "play") {
  state = demoPlayState(seed);
  renderPlayScreen(state);
} else if (shot === "end") {
  state = demoEndState(seed);
  renderEndScreen(state);
} else {
  renderTitleScreen();
}
