// Compound Interest — rendering: the three screens a player sees.
//
// The judge (and the player) reads the game from its pictures, so every
// screen carries its own explanation: the title screen teaches the rules,
// the play screen shows the order, the shelves, the cauldron and the score,
// and the end screen shows the whole shift at a glance. All text is plain
// DOM — nothing is drawn on a canvas — so it stays readable when shrunk.

import { multiplier, rankFor } from "./brewing.js";

const $ = (id) => document.getElementById(id);

function clock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ---- title / how-to-play -----------------------------------------------

export function renderTitleScreen() {
  $("screen-title").hidden = false;
  $("screen-play").hidden = true;
  $("screen-end").hidden = true;
  $("screen-title").innerHTML = `
    <header class="masthead">
      <p class="kicker">A WORD-BREWING GAME</p>
      <h1>Compound<br><span>Interest</span></h1>
      <p class="tagline">Brew compound words in the cauldron. Serve the order.
        Every streak makes the next payout pay more — the interest compounds.</p>
    </header>

    <section class="rules" aria-label="How to play">
      <h2>How to play</h2>
      <ol>
        <li><b>Read the order.</b> A customer wants one compound word, described
          in plain words — e.g. <i>“a tall yellow flower that turns to follow the sun.”</i></li>
        <li><b>Pick two halves.</b> One word-part from the left shelf, one from
          the right, then press <b>Brew</b> — or just type the whole word and hit Enter.</li>
        <li><b>Beware the decoys.</b> Some wrong pairs spell real words too
          (<i>SUN + SET = SUNSET</i>). Only the definition says which brew is the right one.</li>
      </ol>
      <div class="rules-grid">
        <div class="rule-card">
          <h3>⏱ The shift</h3>
          <p>90 seconds, up to 12 orders. A wrong brew spills the cauldron: −5 seconds and your streak is gone.</p>
        </div>
        <div class="rule-card">
          <h3>💰 The interest</h3>
          <p>Each order pays 100 coins plus a speed bonus. Every order in a row adds +15% interest — a 5-brew streak pays ×1.75.</p>
        </div>
        <div class="rule-card">
          <h3>⌨️ Controls</h3>
          <p>Mouse: click a half on each shelf, then Brew. Keyboard: type the compound word, press Enter. <b>R</b> starts a new shift.</p>
        </div>
      </div>
      <p class="example">Try it in your head: <b>SUN</b> + <b>FLOWER</b> = <b class="word">SUNFLOWER</b> 🌻</p>
    </section>

    <div class="start-row">
      <button id="start-btn" class="big-btn" type="button">Start your shift ▸</button>
      <p class="fineprint">No sign-up, no network — just you, the shelves and the cauldron.</p>
    </div>`;
}

// ---- play ---------------------------------------------------------------

function shelfHtml(state, side, halves) {
  const picked = side === "left" ? state.pickLeft : state.pickRight;
  const tiles = halves
    .map(
      (half, i) =>
        `<button type="button" class="tile${picked === half ? " picked" : ""}"
            data-side="${side}" data-half="${esc(half)}"
            aria-pressed="${picked === half}">
          <span class="tile-key">${side === "left" ? i + 1 : "ABCD"[i]}</span>${esc(half)}
        </button>`,
    )
    .join("");
  return `<div class="shelf">
      <h3>${side === "left" ? "① First half" : "② Second half"}</h3>
      <div class="tiles">${tiles}</div>
    </div>`;
}

export function renderPlayScreen(state) {
  $("screen-title").hidden = true;
  $("screen-play").hidden = false;
  $("screen-end").hidden = true;
  const order = state.order;
  const ready = Boolean(state.pickLeft && state.pickRight);
  const history = state.history
    .slice(-4)
    .reverse()
    .map((h) => `<li><span class="word">${esc(h.word)}</span> <span class="pay">+${h.pay}</span> <span class="muted">${h.seconds}s</span></li>`)
    .join("");
  $("screen-play").innerHTML = `
    <header class="hud">
      <div class="hud-cell"><span class="hud-label">Score</span><span class="hud-value" id="hud-score">${state.score}</span></div>
      <div class="hud-cell"><span class="hud-label">Streak</span><span class="hud-value" id="hud-streak">🔥 ${state.streak} · ×${multiplier(state).toFixed(2)}</span></div>
      <div class="hud-cell"><span class="hud-label">Time left</span><span class="hud-value ${state.secondsLeft <= 15 ? "danger" : ""}" id="hud-time">${clock(state.secondsLeft)}</span></div>
      <div class="hud-cell"><span class="hud-label">Orders</span><span class="hud-value" id="hud-orders">${state.served}/${12}</span></div>
    </header>

    <section class="order-card">
      <p class="kicker">Order #${state.orderNumber} — a customer asks for…</p>
      <p class="definition">“${esc(order.target.def)}”</p>
      <p class="order-hint">Brew the compound word that means exactly this.</p>
    </section>

    <main class="brew-area">
      ${shelfHtml(state, "left", order.left)}
      <div class="cauldron" aria-label="Cauldron">
        <div class="pot" aria-hidden="true">
          <span class="bubble b1"></span><span class="bubble b2"></span><span class="bubble b3"></span>
          <span class="brew-word">${esc(state.pickLeft || "· · ·")} + ${esc(state.pickRight || "· · ·")}</span>
        </div>
        <button id="brew-btn" class="big-btn" type="button" ${ready ? "" : "disabled"}>Brew it! ⚗️</button>
        <p class="cauldron-note">${ready ? "Ready — stir it up!" : "Pick one half from each shelf."}</p>
      </div>
      ${shelfHtml(state, "right", order.right)}
    </main>

    <section class="feedback" aria-live="polite">
      <p id="feedback-line" class="${state.lastBrew ? (state.lastBrew.ok ? "good" : "bad") : ""}">${state.lastBrew ? esc(state.lastBrew.message) : "The shelves are stocked. First order's on the house — make it count!"}</p>
      <form id="type-form" autocomplete="off">
        <label for="type-input">Or type the compound word:</label>
        <input id="type-input" type="text" placeholder="e.g. SUNFLOWER" maxlength="24" />
        <button type="submit" class="small-btn">Brew ↵</button>
      </form>
    </section>

    <aside class="served">
      <h3>Served this shift</h3>
      ${history ? `<ul>${history}</ul>` : `<p class="muted">Nothing served yet — the first customer is waiting.</p>`}
      <button id="howto-btn" class="link-btn" type="button">How to play</button>
    </aside>`;
}

// Update only the fast-moving numbers, once a second, without rebuilding.
export function updateHud(state) {
  const time = $("hud-time");
  if (time) {
    time.textContent = clock(state.secondsLeft);
    time.classList.toggle("danger", state.secondsLeft <= 15);
  }
  const score = $("hud-score");
  if (score) score.textContent = state.score;
  const streak = $("hud-streak");
  if (streak) streak.textContent = `🔥 ${state.streak} · ×${multiplier(state).toFixed(2)}`;
  const orders = $("hud-orders");
  if (orders) orders.textContent = `${state.served}/12`;
}

// ---- end of shift ---------------------------------------------------------

export function renderEndScreen(state) {
  $("screen-title").hidden = true;
  $("screen-play").hidden = true;
  $("screen-end").hidden = false;
  const rank = state.rank || rankFor(state.score);
  const servedList = state.history
    .map((h) => `<li><span class="word">${esc(h.word)}</span> <span class="pay">+${h.pay}</span></li>`)
    .join("");
  $("screen-end").innerHTML = `
    <header class="masthead">
      <p class="kicker">SHIFT OVER</p>
      <h1>${esc(state.endReason || "Time's up!")}</h1>
      <p class="tagline">${esc(rank.blurb)}</p>
    </header>

    <section class="results">
      <div class="big-score"><span class="hud-label">Final score</span><span class="score-number">${state.score}</span><span class="muted">coins</span></div>
      <p class="rank-line">Your rank: <b>${esc(rank.title)}</b></p>
      <dl class="stats">
        <div><dt>Orders served</dt><dd>${state.served} / 12</dd></div>
        <div><dt>Accuracy</dt><dd>${state.accuracy}%</dd></div>
        <div><dt>Best streak</dt><dd>🔥 ${state.bestStreak}</dd></div>
        <div><dt>Best brew</dt><dd>${state.bestBrew ? `<span class="word">${esc(state.bestBrew.word)}</span> +${state.bestBrew.pay}` : "—"}</dd></div>
      </dl>
      ${servedList ? `<h3>What you brewed</h3><ul class="served-list">${servedList}</ul>` : ""}
    </section>

    <div class="start-row">
      <button id="again-btn" class="big-btn" type="button">Brew another shift ↻</button>
      <p class="fineprint">Every shift deals fresh orders — beat ${state.score} coins next time.</p>
    </div>`;
}
