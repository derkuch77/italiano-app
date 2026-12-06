# Italiano-App – Arbeitsregeln

## Über mich
- Ich bin Programmier-Anfänger und arbeite nur auf einem Android-Tablet.
- Ich habe kein Terminal: Gib mir keine Befehle zum Eintippen, sondern
  Schritte über die GitHub-Webseite oder den Browser.
- Erkläre jede Änderung kurz auf Deutsch, in einfachen Worten.

## Technik
- Nur HTML, CSS und JavaScript, kein Server, keine API.
- Keine externen Bibliotheken oder Skripte von fremden Servern.
- Design für Tablet und Touch optimiert, große Schaltflächen.
- Lernstand wird nur lokal im Browser gespeichert (localStorage).

## Aufbau
- `index.html` – Aufbau der Seite (Lernansicht und „Alle Karten“)
- `style.css` – Design „Riviera“; Farben als Variablen oben in der Datei
- `cards.js` – alle Sätze (Liste `CARDS`)
- `app.js` – Logik: Karteikasten mit 5 Fächern, Grammatik-Auswahl, Filter, Sprachausgabe

## Arbeitsweise
- Bei größeren Änderungen (neue Funktion, neues Design, mehr als ein paar
  Sätze ändern) erst einen Plan zeigen und auf mein OK warten.
- Arbeite immer im Branch `claude/lern-app`, lege nicht eigenständig einen neuen an.
- Kleine, verständliche Commits mit deutscher Beschreibung.
- Vor jedem Hochladen in einem Browser in Tablet-Größe testen.
- Bei jeder Änderung an CSS- oder JS-Dateien die Versionsnummer `?v=…`
  in `index.html` um eins erhöhen, sonst zeigt der Browser alte Dateien.

## Lernstände schützen
- Bestehende Lernstände dürfen bei Updates nicht verloren gehen.
- Die `id` einer Karte nie ändern und nie wiederverwenden; neue Karten
  bekommen neue Nummern.
- Die Speicher-Namen `italiano-fortschritt-v1` und `italiano-grammatik-v1`
  nicht ändern.

## Inhalte
- Sätze auf Niveau A2+/B1, aktive Übersetzung Deutsch → Italienisch.
- Italienisch muss korrekt und natürlich klingen, so wie im Alltag gesprochen.
- Jede Karte hat ein Grammatik-Thema (`gr`). Es muss genau einem Namen aus
  `GRAMMAR` in `app.js` entsprechen: Presente, Passato prossimo, Imperfetto,
  Futuro, Condizionale, Congiuntivo, Pronomen.
- Wo sich die Form für Frauen unterscheidet, einen Hinweis in `note` ergänzen.

## Sicherheit
- Das Repo ist öffentlich: keine persönlichen Daten, Passwörter oder Schlüssel.
