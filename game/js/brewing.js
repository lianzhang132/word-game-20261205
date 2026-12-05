// Compound Interest — the shift: state, scoring and the brew itself.
//
// The loop: a customer orders a compound word by its definition. The player
// picks one half from the left shelf and one from the right and brews them.
// A correct brew serves the order and pays coins; a wrong brew spills the
// cauldron, breaks the streak and costs five seconds. The twist that makes
// the money grow is the interest: every served order in a row raises the
// payout multiplier by 15%, so a long streak literally compounds.

import { dealOrder, findCompound, isRealCompound, makeRng } from "./wordbank.js";

export const SHIFT_SECONDS = 90; // one shift lasts ninety seconds
export const MAX_ORDERS = 12; // or twelve served orders, whichever comes first
export const ORDER_SECONDS = 12; // a fast answer pays a speed bonus inside this window
export const BASE_PAY = 100; // coins for a served order, before bonus and interest
export const MAX_SPEED_BONUS = 50; // fastest possible speed bonus, in coins
export const WRONG_BREW_PENALTY_SECONDS = 5; // a spill costs five seconds
export const STREAK_STEP = 0.15; // each streak step adds 15% interest

// Rank titles for the end-of-shift screen, by final score.
export const RANKS = [
  { min: 1500, title: "Grand Word Alchemist", blurb: "The cauldron obeys you. Legendary brewing." },
  { min: 1100, title: "Master of the Cauldron", blurb: "A steady hand and a sharp eye for halves." },
  { min: 700, title: "Journeyman Lexichemist", blurb: "Solid brewing — the customers keep coming back." },
  { min: 350, title: "Apprentice Brewer", blurb: "A promising first shift. Keep stirring!" },
  { min: 0, title: "Cauldron Washer", blurb: "Every alchemist starts with a spill or two." },
];

export function rankFor(score) {
  for (const r of RANKS) if (score >= r.min) return r;
  return RANKS[RANKS.length - 1];
}

// A fresh shift. `seed` makes the deal deterministic (screenshots, replays).
export function startShift(seed) {
  const rng = makeRng(seed === undefined ? (Math.random() * 1e9) | 0 : seed);
  const state = {
    phase: "playing", // "playing" | "over"
    seed,
    rng,
    used: new Set(),
    order: null, // the current deal: { target, left, right, word }
    orderStartedAt: 0, // ms timestamp when this order appeared
    orderNumber: 0,
    score: 0,
    served: 0,
    attempts: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    bestBrew: null, // { word, pay } — the richest single brew of the shift
    secondsLeft: SHIFT_SECONDS,
    pickLeft: null, // half the player picked from the left shelf
    pickRight: null, // half the player picked from the right shelf
    lastBrew: null, // feedback about the most recent brew, for the screen
    history: [], // served words, newest last: { word, pay, seconds }
    startedAt: Date.now(),
  };
  dealNextOrder(state);
  return state;
}

export function multiplier(state) {
  return 1 + STREAK_STEP * state.streak;
}

export function dealNextOrder(state) {
  state.order = dealOrder(state.used, state.rng);
  state.used.add(state.order.word);
  state.orderNumber += 1;
  state.orderStartedAt = Date.now();
  state.pickLeft = null;
  state.pickRight = null;
}

// Pick one half from a shelf. Picking the same tile twice clears it.
// Returns true when a pick changed.
export function pickHalf(state, side, half) {
  if (state.phase !== "playing") return false;
  if (side === "left") {
    state.pickLeft = state.pickLeft === half ? null : half;
  } else {
    state.pickRight = state.pickRight === half ? null : half;
  }
  return true;
}

// Brew the two picked halves. Also accepts a typed word directly:
// brewWord(state, "SUNFLOWER") splits it into halves when it is a known
// compound, and reports an unknown word otherwise.
export function brew(state, nowMs) {
  if (state.phase !== "playing") return null;
  const a = state.pickLeft;
  const b = state.pickRight;
  if (!a || !b) return null;
  return brewPair(state, a, b, nowMs);
}

export function brewWord(state, rawWord, nowMs) {
  if (state.phase !== "playing") return null;
  const word = rawWord.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (!word) return null;
  const known = findCompound(word);
  if (!known) {
    return noteFailedBrew(state, word, "not-a-word");
  }
  return brewPair(state, known.a, known.b, nowMs);
}

function brewPair(state, a, b, nowMs) {
  const word = a + b;
  state.attempts += 1;
  const seconds = Math.max(0, (nowMs - state.orderStartedAt) / 1000);

  if (word === state.order.word) {
    // Served! Pay = (base + speed bonus) x interest multiplier.
    const speedBonus = Math.round(
      MAX_SPEED_BONUS * Math.max(0, 1 - seconds / ORDER_SECONDS),
    );
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const pay = Math.round((BASE_PAY + speedBonus) * multiplier(state));
    state.score += pay;
    state.served += 1;
    state.correct += 1;
    if (!state.bestBrew || pay > state.bestBrew.pay) {
      state.bestBrew = { word, pay };
    }
    state.history.push({ word, pay, seconds: Math.round(seconds * 10) / 10 });
    state.lastBrew = {
      ok: true,
      word,
      pay,
      seconds: Math.round(seconds * 10) / 10,
      streak: state.streak,
      message: `Served! ${word} in ${Math.round(seconds * 10) / 10}s — +${pay} coins`,
    };
    if (state.served >= MAX_ORDERS) {
      endShift(state, "All twelve orders served — the shop is sold out!");
    } else {
      dealNextOrder(state);
    }
    return state.lastBrew;
  }
  return noteFailedBrew(state, word, "wrong-pair");
}

function noteFailedBrew(state, word, kind) {
  const wasStreak = state.streak;
  state.streak = 0;
  state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_BREW_PENALTY_SECONDS);
  let message;
  if (kind === "not-a-word") {
    message = `"${word}" is not a compound in the pantry — try the shelves!`;
  } else if (isRealCompound(state.pickLeft, state.pickRight)) {
    message = `${word} is a real word — but not the one ordered! The cauldron spills. −${WRONG_BREW_PENALTY_SECONDS}s, streak lost.`;
  } else {
    message = `${word} fizzles and pops — those halves don't brew. −${WRONG_BREW_PENALTY_SECONDS}s, streak lost.`;
  }
  state.lastBrew = {
    ok: false,
    word,
    pay: 0,
    seconds: 0,
    streak: 0,
    message,
    lostStreak: wasStreak,
  };
  state.pickLeft = null;
  state.pickRight = null;
  if (state.secondsLeft <= 0) endShift(state, "The cauldron boiled dry — time ran out!");
  return state.lastBrew;
}

// Advance the shift clock by `dtSeconds` (called once a second by the UI).
// Returns true when the shift just ended.
export function tick(state, dtSeconds) {
  if (state.phase !== "playing") return false;
  state.secondsLeft = Math.max(0, state.secondsLeft - dtSeconds);
  if (state.secondsLeft <= 0) {
    endShift(state, "Time's up — the shift is over!");
    return true;
  }
  return false;
}

export function endShift(state, reason) {
  state.phase = "over";
  state.endReason = reason;
  state.rank = rankFor(state.score);
  state.accuracy =
    state.attempts === 0 ? 100 : Math.round((100 * state.correct) / state.attempts);
}

// A canned mid-shift state for screenshots: order four, a healthy score, a
// three-brew streak, one half already picked, two brews in the history.
export function demoPlayState(seed) {
  const state = startShift(seed);
  state.score = 640;
  state.served = 3;
  state.orderNumber = 4;
  state.streak = 3;
  state.bestStreak = 3;
  state.secondsLeft = 47;
  state.history = [
    { word: "SUNFLOWER", pay: 188, seconds: 4.2 },
    { word: "RAINBOW", pay: 142, seconds: 6.8 },
    { word: "MOONLIGHT", pay: 165, seconds: 5.1 },
  ];
  state.bestBrew = { word: "SUNFLOWER", pay: 188 };
  state.correct = 3;
  state.attempts = 4;
  // Pick both correct halves of the dealt order, so the shot shows a
  // cauldron full and ready to brew — the player a click from serving.
  state.pickLeft = state.order.target.a;
  state.pickRight = state.order.target.b;
  state.lastBrew = {
    ok: true,
    word: "MOONLIGHT",
    pay: 165,
    seconds: 5.1,
    streak: 3,
    message: "Served! MOONLIGHT in 5.1s — +165 coins",
  };
  return state;
}

// A canned end-of-shift state for screenshots.
export function demoEndState(seed) {
  const state = demoPlayState(seed);
  state.score = 1247;
  state.served = 9;
  state.correct = 9;
  state.attempts = 11;
  state.bestStreak = 5;
  state.bestBrew = { word: "THUNDERSTORM", pay: 231 };
  state.history = [
    { word: "SUNFLOWER", pay: 188, seconds: 4.2 },
    { word: "RAINBOW", pay: 142, seconds: 6.8 },
    { word: "MOONLIGHT", pay: 165, seconds: 5.1 },
    { word: "THUNDERSTORM", pay: 231, seconds: 3.4 },
    { word: "SNOWMAN", pay: 121, seconds: 7.9 },
  ];
  endShift(state, "Time's up — the shift is over!");
  return state;
}
