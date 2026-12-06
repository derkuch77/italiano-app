// Die Karteikarten. Jede Karte hat:
//   id    – eine eindeutige Nummer (nie ändern, daran hängt dein Fortschritt)
//   topic – Themenbereich (wird in "Alle Karten" angezeigt)
//   de    – der deutsche Satz
//   it    – die italienische Lösung (wird auch vorgelesen)
//   note  – optionaler Hinweis (z. B. weibliche Form, Grammatik)
// Neue Karten kannst du einfach unten anhängen – mit einer neuen id.

const CARDS = [
  // ---------- Restaurant ----------
  { id: 101, topic: "Restaurant", de: "Könnten Sie uns einen Tisch am Fenster geben?", it: "Potrebbe darci un tavolo vicino alla finestra?", note: "Condizionale (höfliche Bitte)" },
  { id: 102, topic: "Restaurant", de: "Wir hätten gern noch eine Flasche stilles Wasser.", it: "Vorremmo ancora una bottiglia d'acqua naturale.", note: "Mit Kohlensäure: frizzante" },
  { id: 103, topic: "Restaurant", de: "Das Brot? Ich bringe es Ihnen sofort.", it: "Il pane? Glielo porto subito.", note: "glielo = gli/le + lo (Ihnen + es)" },
  { id: 104, topic: "Restaurant", de: "Das Abendessen war ausgezeichnet, Kompliment an den Koch!", it: "La cena è stata ottima, complimenti al cuoco!" },
  { id: 105, topic: "Restaurant", de: "Als ich klein war, aßen wir jeden Sonntag bei meiner Großmutter.", it: "Quando ero piccolo, mangiavamo ogni domenica da mia nonna.", note: "Als Frau: piccola · Imperfetto (Gewohnheit)" },
  { id: 106, topic: "Restaurant", de: "Können wir getrennt bezahlen?", it: "Possiamo pagare separatamente?", note: "Jeder zahlt den gleichen Anteil: pagare alla romana" },

  // ---------- Reise ----------
  { id: 107, topic: "Reise", de: "Der Zug hatte eine Stunde Verspätung, deshalb habe ich den Anschluss verpasst.", it: "Il treno aveva un'ora di ritardo, quindi ho perso la coincidenza." },
  { id: 108, topic: "Reise", de: "Wenn ich mehr Zeit hätte, würde ich auch Sizilien besuchen.", it: "Se avessi più tempo, visiterei anche la Sicilia.", note: "Congiuntivo imperfetto + Condizionale" },
  { id: 109, topic: "Reise", de: "Nächsten Sommer werden wir mit dem Auto durch die Toskana fahren.", it: "L'estate prossima gireremo la Toscana in macchina.", note: "Futuro" },
  { id: 110, topic: "Reise", de: "Hast du den Reisepass? – Ja, ich habe ihn.", it: "Hai il passaporto? – Sì, ce l'ho." },
  { id: 111, topic: "Reise", de: "Wir haben das Hotel online gebucht, aber das Zimmer war kleiner als auf den Fotos.", it: "Abbiamo prenotato l'albergo online, ma la camera era più piccola che nelle foto." },
  { id: 112, topic: "Reise", de: "Könnten Sie mir sagen, wo ich die Fahrkarte entwerten muss?", it: "Potrebbe dirmi dove devo convalidare il biglietto?" },
  { id: 113, topic: "Reise", de: "Ich werde dich anrufen, sobald ich angekommen bin.", it: "Ti chiamerò appena sarò arrivato.", note: "Als Frau: arrivata · Futuro anteriore" },
  { id: 114, topic: "Reise", de: "Wir sind bis zum Sonnenuntergang am Strand geblieben.", it: "Siamo rimasti in spiaggia fino al tramonto." },
  { id: 115, topic: "Reise", de: "Wo hast du die Schlüssel hingelegt? – Ich habe sie auf den Tisch gelegt.", it: "Dove hai messo le chiavi? – Le ho messe sul tavolo.", note: "messe: Partizip passt sich an „le“ an" },

  // ---------- Pronomen ----------
  { id: 116, topic: "Pronomen", de: "Ich sage es ihm morgen.", it: "Glielo dico domani." },
  { id: 117, topic: "Pronomen", de: "Hast du noch Kleingeld? – Nein, ich habe keins mehr.", it: "Hai ancora degli spiccioli? – No, non ne ho più." },
  { id: 118, topic: "Pronomen", de: "Kannst du mir das Buch leihen? Ich gebe es dir nächste Woche zurück.", it: "Puoi prestarmi il libro? Te lo restituisco la settimana prossima." },
  { id: 119, topic: "Pronomen", de: "Ich habe es geschafft!", it: "Ce l'ho fatta!", note: "farcela = es schaffen" },
  { id: 120, topic: "Pronomen", de: "Ich denke oft daran.", it: "Ci penso spesso." },
  { id: 121, topic: "Pronomen", de: "Hast du ihr die Fotos geschickt? – Ja, ich habe sie ihr gestern geschickt.", it: "Le hai mandato le foto? – Sì, gliele ho mandate ieri." },
  { id: 122, topic: "Pronomen", de: "Wie viele Geschwister hast du? – Ich habe zwei.", it: "Quanti fratelli hai? – Ne ho due." },
  { id: 123, topic: "Pronomen", de: "Mach dir keine Sorgen, ich kümmere mich darum.", it: "Non ti preoccupare, ci penso io." },

  // ---------- Smalltalk ----------
  { id: 124, topic: "Smalltalk", de: "Seit wann lernst du Italienisch?", it: "Da quanto tempo studi l'italiano?" },
  { id: 125, topic: "Smalltalk", de: "Was hast du am Wochenende gemacht? – Nichts Besonderes, ich habe mich ausgeruht.", it: "Cosa hai fatto nel fine settimana? – Niente di speciale, mi sono riposato.", note: "Als Frau: riposata" },
  { id: 126, topic: "Smalltalk", de: "Früher habe ich in Mailand gewohnt, aber jetzt lebe ich auf dem Land.", it: "Prima abitavo a Milano, ma adesso vivo in campagna.", note: "Imperfetto (früherer Zustand)" },
  { id: 127, topic: "Smalltalk", de: "Was hast du gerade gemacht, als ich dich angerufen habe?", it: "Cosa stavi facendo quando ti ho chiamato?", note: "Imperfetto + Passato prossimo" },
  { id: 128, topic: "Smalltalk", de: "Wir kennen uns seit zehn Jahren.", it: "Ci conosciamo da dieci anni." },
  { id: 129, topic: "Smalltalk", de: "Ich würde gern besser Italienisch sprechen.", it: "Mi piacerebbe parlare meglio l'italiano." },
  { id: 130, topic: "Smalltalk", de: "Morgen wird es wahrscheinlich regnen.", it: "Domani probabilmente pioverà." },
  { id: 131, topic: "Smalltalk", de: "Es hat mich sehr gefreut, dich kennenzulernen.", it: "Mi ha fatto molto piacere conoscerti." },
  { id: 132, topic: "Smalltalk", de: "Wenn das Wetter schön ist, machen wir morgen eine Wanderung.", it: "Se farà bel tempo, domani faremo un'escursione.", note: "Im Italienischen oft beide Teile im Futuro" },

  // ---------- Meinung äußern ----------
  { id: 133, topic: "Meinung", de: "Meiner Meinung nach ist das Leben in der Stadt zu teuer.", it: "Secondo me la vita in città è troppo cara." },
  { id: 134, topic: "Meinung", de: "Ich bin nicht einverstanden, ich sehe das anders.", it: "Non sono d'accordo, la vedo diversamente." },
  { id: 135, topic: "Meinung", de: "Ich glaube, dass du recht hast.", it: "Credo che tu abbia ragione.", note: "Nach „credo che“ folgt der Congiuntivo" },
  { id: 136, topic: "Meinung", de: "An deiner Stelle würde ich das Angebot annehmen.", it: "Al tuo posto accetterei l'offerta." },
  { id: 137, topic: "Meinung", de: "Der Film hat mir gefallen, aber das Ende war ein bisschen enttäuschend.", it: "Il film mi è piaciuto, ma il finale era un po' deludente." },
  { id: 138, topic: "Meinung", de: "Ehrlich gesagt hatte ich mehr erwartet.", it: "Sinceramente mi aspettavo di più." },
  { id: 139, topic: "Meinung", de: "Es kommt darauf an, wie viel es kostet.", it: "Dipende da quanto costa." },
  { id: 140, topic: "Meinung", de: "Könntest du mir einen Rat geben? Ich weiß nicht, was ich machen soll.", it: "Potresti darmi un consiglio? Non so cosa fare." },
];
