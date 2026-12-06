// Die Karteikarten. Jede Karte hat:
//   id   – eine eindeutige Nummer (nie ändern, daran hängt dein Fortschritt)
//   de   – der deutsche Satz
//   it   – die italienische Lösung (wird auch vorgelesen)
//   note – optionaler Hinweis (z. B. weibliche Form)
// Neue Karten kannst du einfach unten anhängen – mit einer neuen id.

const CARDS = [
  { id: 1,  de: "Wie viel kostet das?", it: "Quanto costa?" },
  { id: 2,  de: "Ich hätte gern einen Kaffee, bitte.", it: "Vorrei un caffè, per favore." },
  { id: 3,  de: "Wo ist der Bahnhof?", it: "Dov'è la stazione?" },
  { id: 4,  de: "Können Sie das bitte wiederholen?", it: "Può ripetere, per favore?" },
  { id: 5,  de: "Ich verstehe nicht.", it: "Non capisco." },
  { id: 6,  de: "Ich möchte einen Tisch für zwei Personen reservieren.", it: "Vorrei prenotare un tavolo per due persone." },
  { id: 7,  de: "Die Rechnung, bitte.", it: "Il conto, per favore." },
  { id: 8,  de: "Um wie viel Uhr fährt der Zug ab?", it: "A che ora parte il treno?" },
  { id: 9,  de: "Ich habe mich verlaufen.", it: "Mi sono perso.", note: "Als Frau: Mi sono persa." },
  { id: 10, de: "Wie komme ich zum Strand?", it: "Come arrivo alla spiaggia?" },
  { id: 11, de: "Gestern bin ich ins Kino gegangen.", it: "Ieri sono andato al cinema.", note: "Als Frau: sono andata" },
  { id: 12, de: "Was machst du am Wochenende?", it: "Cosa fai nel fine settimana?" },
  { id: 13, de: "Ich wohne seit drei Jahren in München.", it: "Abito a Monaco da tre anni." },
  { id: 14, de: "Hast du Lust, heute Abend essen zu gehen?", it: "Hai voglia di andare a cena stasera?" },
  { id: 15, de: "Es tut mir leid, ich bin spät dran.", it: "Mi dispiace, sono in ritardo." },
  { id: 16, de: "Ich bin allergisch gegen Nüsse.", it: "Sono allergico alle noci.", note: "Als Frau: allergica" },
  { id: 17, de: "Kann ich mit Karte bezahlen?", it: "Posso pagare con la carta?" },
  { id: 18, de: "Wie ist das Wetter heute?", it: "Che tempo fa oggi?" },
  { id: 19, de: "Es regnet seit heute Morgen.", it: "Piove da stamattina." },
  { id: 20, de: "Ich habe Kopfschmerzen.", it: "Ho mal di testa." },
  { id: 21, de: "Wo ist die nächste Apotheke?", it: "Dov'è la farmacia più vicina?" },
  { id: 22, de: "Ich suche ein Zimmer für drei Nächte.", it: "Cerco una camera per tre notti." },
  { id: 23, de: "Ist das Frühstück inbegriffen?", it: "La colazione è inclusa?" },
  { id: 24, de: "Ich hätte gern eine Fahrkarte nach Rom.", it: "Vorrei un biglietto per Roma." },
  { id: 25, de: "Wir sehen uns morgen.", it: "Ci vediamo domani." },
  { id: 26, de: "Was empfehlen Sie mir?", it: "Cosa mi consiglia?" },
  { id: 27, de: "Könnten Sie mir helfen?", it: "Potrebbe aiutarmi?" },
  { id: 28, de: "Letztes Jahr habe ich Italien besucht.", it: "L'anno scorso ho visitato l'Italia." },
  { id: 29, de: "Ich muss jetzt gehen.", it: "Devo andare adesso." },
  { id: 30, de: "Wann öffnet das Geschäft?", it: "A che ora apre il negozio?" },
  { id: 31, de: "Ich habe keine Zeit.", it: "Non ho tempo." },
  { id: 32, de: "Wo kann ich ein Taxi nehmen?", it: "Dove posso prendere un taxi?" },
];
