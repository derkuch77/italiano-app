// ===================================================================
//  Italiano – Karteikarten-Logik
// ===================================================================
//
// Lernprinzip (vereinfachtes "Karteikasten-System"):
// Jede Karte liegt in einem Fach von 0 bis 4.
//   - "Nicht gewusst"  -> Karte fällt zurück in Fach 0
//   - "Gewusst"        -> Karte rückt ein Fach weiter (max. 4)
// Je niedriger das Fach, desto öfter wird die Karte gezogen.

const STORAGE_KEY = "italiano-fortschritt-v1";

// Wie oft eine Karte im jeweiligen Fach gezogen wird (relativ).
// Fach 0 kommt also 10-mal so oft wie Fach 4.
const WEIGHTS = [10, 6, 3, 2, 1];
const START_BOX = 1;   // neue Karten starten in Fach 1
const RECENT_SIZE = 4; // die letzten 4 Karten nicht direkt wiederholen

// ---------- Fortschritt laden & speichern (localStorage) ----------

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// progress sieht z. B. so aus: { "3": { box: 2, right: 4, wrong: 1 } }
let progress = loadProgress();

function getState(card) {
  if (!progress[card.id]) {
    progress[card.id] = { box: START_BOX, right: 0, wrong: 0 };
  }
  return progress[card.id];
}

// ---------- Nächste Karte auswählen ----------

let recent = [];       // zuletzt gezeigte Karten-IDs
let currentCard = null;

function pickNextCard() {
  // Kandidaten: alle Karten, die nicht gerade erst dran waren
  let candidates = CARDS.filter(c => !recent.includes(c.id));
  if (candidates.length === 0) candidates = CARDS;

  // Zufällig ziehen, aber gewichtet nach Fach
  const total = candidates.reduce((sum, c) => sum + WEIGHTS[getState(c).box], 0);
  let r = Math.random() * total;
  for (const c of candidates) {
    r -= WEIGHTS[getState(c).box];
    if (r <= 0) return c;
  }
  return candidates[candidates.length - 1];
}

// ---------- Anzeige ----------

const el = id => document.getElementById(id);

function showCard() {
  currentCard = pickNextCard();
  recent.push(currentCard.id);
  if (recent.length > RECENT_SIZE) recent.shift();

  el("german").textContent = currentCard.de;
  el("italian").textContent = currentCard.it;
  el("note").textContent = currentCard.note || "";

  // Lösung verstecken, "Lösung zeigen"-Knopf einblenden
  el("solution").classList.add("hidden");
  el("rate-row").classList.add("hidden");
  el("btn-reveal").classList.remove("hidden");

  updateStats();
}

function reveal() {
  el("solution").classList.remove("hidden");
  el("rate-row").classList.remove("hidden");
  el("btn-reveal").classList.add("hidden");
}

function rate(knewIt) {
  const state = getState(currentCard);
  if (knewIt) {
    state.right++;
    state.box = Math.min(state.box + 1, WEIGHTS.length - 1);
  } else {
    state.wrong++;
    state.box = 0;
  }
  saveProgress();
  showCard();
}

function updateStats() {
  // "Sicher" = Karte ist in Fach 3 oder 4
  const learned = CARDS.filter(c => getState(c).box >= 3).length;
  el("stats").textContent = `Sicher: ${learned} / ${CARDS.length}`;
}

// ---------- Sprachausgabe ----------

function speak(rate) {
  if (!("speechSynthesis" in window)) {
    alert("Dein Browser unterstützt leider keine Sprachausgabe.");
    return;
  }
  window.speechSynthesis.cancel(); // laufende Ausgabe stoppen
  const u = new SpeechSynthesisUtterance(currentCard.it);
  u.lang = "it-IT";
  u.rate = rate;
  // Wenn vorhanden, gezielt eine italienische Stimme wählen
  const voice = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("it"));
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

// Manche Browser laden die Stimmen erst verzögert – einmal anstoßen
if ("speechSynthesis" in window) speechSynthesis.getVoices();

// ---------- Knöpfe verbinden ----------

el("btn-reveal").addEventListener("click", reveal);
el("btn-right").addEventListener("click", () => rate(true));
el("btn-wrong").addEventListener("click", () => rate(false));
el("btn-speak").addEventListener("click", () => speak(0.9));
el("btn-speak-slow").addEventListener("click", () => speak(0.6));
el("btn-reset").addEventListener("click", () => {
  if (confirm("Wirklich den gesamten Lernfortschritt löschen?")) {
    progress = {};
    saveProgress();
    recent = [];
    showCard();
  }
});

// Los geht's!
showCard();
