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
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    saved = {};
  }
  // Einträge von Karten, die es nicht mehr gibt, aufräumen
  const validIds = new Set(CARDS.map(c => String(c.id)));
  for (const id of Object.keys(saved)) {
    if (!validIds.has(id)) delete saved[id];
  }
  return saved;
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// progress sieht z. B. so aus: { "103": { box: 2, right: 4, wrong: 1 } }
let progress = loadProgress();

function getState(card) {
  if (!progress[card.id]) {
    progress[card.id] = { box: START_BOX, right: 0, wrong: 0 };
  }
  return progress[card.id];
}

// Lernstand einer Karte in Worten (für Liste und Farben)
function getStatus(card) {
  const s = getState(card);
  if (s.right + s.wrong === 0) return { key: "st-new",    text: "Neu" };
  if (s.box === 0)             return { key: "st-weak",   text: "Wiederholen" };
  if (s.box >= 3)              return { key: "st-strong", text: "Sicher" };
  return                              { key: "st-medium", text: "In Arbeit" };
}

// ---------- Grammatik-Auswahl ----------

// Die Grammatik-Themen in der Reihenfolge der Knöpfe.
// Die Namen müssen genau zu "gr" in cards.js passen.
const GRAMMAR = ["Presente", "Passato prossimo", "Imperfetto", "Futuro",
                 "Condizionale", "Congiuntivo", "Pronomen"];
const GRAMMAR_KEY = "italiano-grammatik-v1";

// Welche Themen ausgewählt sind. Leer = alle Themen.
// Man kann mehrere gleichzeitig auswählen (z. B. Imperfetto + Passato prossimo).
let selectedGrammar = new Set(loadGrammar());

function loadGrammar() {
  try {
    const saved = JSON.parse(localStorage.getItem(GRAMMAR_KEY)) || [];
    return saved.filter(g => GRAMMAR.includes(g));
  } catch (e) {
    return [];
  }
}

function saveGrammar() {
  localStorage.setItem(GRAMMAR_KEY, JSON.stringify([...selectedGrammar]));
}

// Alle Karten, die zur aktuellen Grammatik-Auswahl passen
function activeCards() {
  if (selectedGrammar.size === 0) return CARDS;
  return CARDS.filter(c => selectedGrammar.has(c.gr));
}

// Text wie "Imperfetto + Futuro" oder "Alle Themen"
function selectionText() {
  return selectedGrammar.size === 0
    ? "Alle Themen"
    : GRAMMAR.filter(g => selectedGrammar.has(g)).join(" + ");
}

function toggleGrammar(g) {
  if (g === "all") {
    selectedGrammar.clear();
  } else if (selectedGrammar.has(g)) {
    selectedGrammar.delete(g);
  } else {
    selectedGrammar.add(g);
  }
  // Alle Themen einzeln angetippt = dasselbe wie "Alle"
  if (selectedGrammar.size === GRAMMAR.length) selectedGrammar.clear();
  saveGrammar();
  renderChips();
  recent = [];
  showCard(); // sofort eine Karte aus der neuen Auswahl zeigen
}

function renderChips() {
  const box = el("grammar-chips");
  box.innerHTML = "";
  const entries = [["all", "Alle", CARDS.length]]
    .concat(GRAMMAR.map(g => [g, g, CARDS.filter(c => c.gr === g).length]));
  for (const [key, text, n] of entries) {
    const chip = make("button", "chip", text);
    chip.appendChild(make("span", "count", String(n)));
    const isActive = key === "all" ? selectedGrammar.size === 0 : selectedGrammar.has(key);
    if (isActive) chip.classList.add("active");
    chip.addEventListener("click", () => toggleGrammar(key));
    box.appendChild(chip);
  }
}

// ---------- Nächste Karte auswählen ----------

let recent = [];       // zuletzt gezeigte Karten-IDs
let currentCard = null;

function pickNextCard() {
  // Kandidaten: Karten der gewählten Grammatik, die nicht gerade erst dran waren
  const pool = activeCards();
  let candidates = pool.filter(c => !recent.includes(c.id));
  if (candidates.length === 0) candidates = pool;

  // Zufällig ziehen, aber gewichtet nach Fach
  const total = candidates.reduce((sum, c) => sum + WEIGHTS[getState(c).box], 0);
  let r = Math.random() * total;
  for (const c of candidates) {
    r -= WEIGHTS[getState(c).box];
    if (r <= 0) return c;
  }
  return candidates[candidates.length - 1];
}

// ---------- Anzeige: Lernen ----------

const el = id => document.getElementById(id);

function showCard() {
  currentCard = pickNextCard();
  recent.push(currentCard.id);
  if (recent.length > RECENT_SIZE) recent.shift();

  el("card-tag").textContent = currentCard.gr;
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
  // (gezählt wird nur in der aktuellen Grammatik-Auswahl)
  const pool = activeCards();
  const learned = pool.filter(c => getStatus(c).key === "st-strong").length;
  el("stats").textContent = `Sicher: ${learned} / ${pool.length}`;
}

// ---------- Anzeige: Alle Karten ----------

// Hilfsfunktion: ein HTML-Element mit Klasse und Text erzeugen
function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Welcher Filter gerade aktiv ist: "all" = alle Karten,
// sonst z. B. "st-weak" = nur Karten zum Wiederholen
let activeFilter = "all";

function setFilter(key) {
  activeFilter = key;
  renderList();
}

function renderList() {
  // Filter-Knöpfe oben: Anzahl pro Lernstand, antippbar
  const groups = [
    { key: "all",       text: "Alle" },
    { key: "st-weak",   text: "Wiederholen" },
    { key: "st-medium", text: "In Arbeit" },
    { key: "st-strong", text: "Sicher" },
    { key: "st-new",    text: "Neu" },
  ];
  // Die Liste zeigt nur Karten der gewählten Grammatik
  const pool = activeCards();
  el("list-hint").textContent =
    `Grammatik: ${selectionText()} · ${pool.length} Karten (auf der Lernseite änderbar)`;

  const summary = el("summary");
  summary.innerHTML = "";
  for (const g of groups) {
    const n = g.key === "all"
      ? pool.length
      : pool.filter(c => getStatus(c).key === g.key).length;
    const btn = make("button", "badge filter-btn " + g.key, `${g.text}: ${n}`);
    if (g.key === activeFilter) btn.classList.add("active");
    // Nochmal auf den aktiven Filter tippen = wieder alle anzeigen
    btn.addEventListener("click", () =>
      setFilter(g.key === activeFilter ? "all" : g.key));
    summary.appendChild(btn);
  }

  // Die Liste selbst
  const list = el("card-list");
  list.innerHTML = "";
  const visible = pool.filter(c =>
    activeFilter === "all" || getStatus(c).key === activeFilter);
  if (visible.length === 0) {
    list.appendChild(make("li", "empty-msg", "Keine Karten in dieser Gruppe."));
  }
  for (const card of visible) {
    const state = getState(card);
    const status = getStatus(card);

    const li = make("li", "list-item " + status.key);

    // Oben: Thema + Lernstand
    const top = make("div", "list-top");
    top.appendChild(make("span", "topic", `${card.gr} · ${card.topic || ""}`));
    top.appendChild(make("span", "badge " + status.key, status.text));
    li.appendChild(top);

    // Die Sätze
    li.appendChild(make("p", "list-de", card.de));
    li.appendChild(make("p", "list-it", card.it));
    if (card.note) li.appendChild(make("p", "list-note", card.note));

    // Unten: Fach-Punkte, Zähler, Vorlese-Knopf
    const bottom = make("div", "list-bottom");
    // Fach 0 = 1 Punkt ... Fach 4 = 5 Punkte; neue Karten = keine Punkte
    const filled = status.key === "st-new" ? 0 : state.box + 1;
    const info = make("div");
    info.appendChild(make("span", "dots", "●".repeat(filled) + "○".repeat(5 - filled)));
    info.appendChild(make("span", "counts", `   ✓ ${state.right}   ✗ ${state.wrong}`));
    bottom.appendChild(info);

    const speakBtn = make("button", "btn-speak-small", "🔊");
    speakBtn.setAttribute("aria-label", "Vorlesen");
    speakBtn.addEventListener("click", () => speak(card.it, 0.9));
    bottom.appendChild(speakBtn);
    li.appendChild(bottom);

    list.appendChild(li);
  }
}

// ---------- Zwischen den Ansichten wechseln ----------

let showingList = false;

function toggleView() {
  showingList = !showingList;
  el("learn-view").classList.toggle("hidden", showingList);
  el("list-view").classList.toggle("hidden", !showingList);
  el("btn-toggle-view").textContent = showingList ? "🎓 Lernen" : "📋 Alle Karten";
  if (showingList) renderList();
  window.scrollTo(0, 0);
}

// ---------- Sprachausgabe ----------

function speak(text, rate) {
  if (!("speechSynthesis" in window)) {
    alert("Dein Browser unterstützt leider keine Sprachausgabe.");
    return;
  }
  window.speechSynthesis.cancel(); // laufende Ausgabe stoppen
  const u = new SpeechSynthesisUtterance(text);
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
el("btn-speak").addEventListener("click", () => speak(currentCard.it, 0.9));
el("btn-speak-slow").addEventListener("click", () => speak(currentCard.it, 0.6));
el("btn-toggle-view").addEventListener("click", toggleView);
el("btn-back").addEventListener("click", toggleView);
el("btn-reset").addEventListener("click", () => {
  if (confirm("Wirklich den gesamten Lernfortschritt löschen?")) {
    progress = {};
    saveProgress();
    recent = [];
    showCard();
    if (showingList) renderList();
  }
});

// Los geht's!
renderChips();
showCard();
