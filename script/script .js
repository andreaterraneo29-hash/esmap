const areaOutput = document.getElementById("output");

function scrivi(testo) {
  areaOutput.textContent += testo + "\n";
}

function leggiNumero(mess) {
  let val;
  do {
    val = prompt(mess);
    if (isNaN(val) || val === "" || val === null) {
      alert("Errore: inserisci un numero valido");
    }
  } while (isNaN(val) || val === "" || val === null);
  return Number(val);
}

const calendario = new Map();

let totTurni = leggiNumero("Quanti turni vuoi inserire?");
alert("Numero turni inseriti: " + totTurni);

for (let t = 0; t < totTurni; t++) {
  let fascia = prompt(`Inserisci orario del turno ${t + 1}`);
  alert("Turno inserito: " + fascia);

  let totStudenti = leggiNumero(`Quanti studenti per il turno ${fascia}?`);
  alert("Numero studenti inseriti: " + totStudenti);

  let elenco = [];

  for (let s = 0; s < totStudenti; s++) {
    let id = prompt(`Inserisci codice studente ${s + 1}`);
    alert("Studente inserito: " + id);
    elenco.push(id);
  }

  calendario.set(fascia, elenco);
}

scrivi("ELENCO TURNI:");
for (const [fascia, elenco] of calendario) {
  scrivi(`Turno ${fascia}: ${elenco.join(", ")}`);
}

scrivi("\nNumero totale turni: " + calendario.size);

let totale = 0;
for (const elenco of calendario.values()) {
  totale += elenco.length;
}
scrivi("Numero totale studenti: " + totale);

let cercaStudente = prompt("Inserisci codice studente da cercare");
alert("Studente cercato: " + cercaStudente);

let esiste = false;

for (const [fascia, elenco] of calendario) {
  if (elenco.includes(cercaStudente)) {
    scrivi(`Studente ${cercaStudente} trovato nel turno ${fascia}`);
    esiste = true;
  }
}

if (!esiste) {
  scrivi(`Studente ${cercaStudente} non presente in nessun turno`);
}

let nuovoId = prompt("Inserisci codice studente da aggiungere");
alert("Studente da aggiungere: " + nuovoId);

let fasciaTarget = prompt("Inserisci turno di destinazione");
alert("Turno di destinazione: " + fasciaTarget);

let duplicato = false;
for (const elenco of calendario.values()) {
  if (elenco.includes(nuovoId)) {
    duplicato = true;
  }
}

if (duplicato) {
  scrivi("Errore: studente già presente in un altro turno");
} else if (calendario.has(fasciaTarget)) {
  calendario.get(fasciaTarget).push(nuovoId);
  scrivi(`Studente ${nuovoId} aggiunto al turno ${fasciaTarget}`);
}

let eliminaId = prompt("Inserisci codice studente da rimuovere");
alert("Studente da rimuovere: " + eliminaId);

let fasciaRimozione = prompt("Inserisci turno da cui rimuoverlo");
alert("Turno di rimozione: " + fasciaRimozione);

if (calendario.has(fasciaRimozione)) {
  let elenco = calendario.get(fasciaRimozione);
  let pos = elenco.indexOf(eliminaId);

  if (pos !== -1) {
    elenco.splice(pos, 1);
    scrivi(`Studente ${eliminaId} rimosso dal turno ${fasciaRimozione}`);
  } else {
    scrivi("Studente non trovato nel turno indicato");
  }
}

scrivi("\nSITUAZIONE AGGIORNATA:");
for (const [fascia, elenco] of calendario) {
  scrivi(`Turno ${fascia}: ${elenco.join(", ")}`);
}

let turnoMax = "";
let maxVal = 0;

for (const [fascia, elenco] of calendario) {
  if (elenco.length > maxVal) {
    maxVal = elenco.length;
    turnoMax = fascia;
  }
}

scrivi(`\nTurno con il maggior numero di studenti:\n${turnoMax} (${maxVal} studenti)`);

let minimo = leggiNumero("Inserisci N (numero minimo di studenti)");
alert("Valore di N inserito: " + minimo);

scrivi(`\nTurni con almeno ${minimo} studenti:`);
for (const [fascia, elenco] of calendario) {
  if (elenco.length >= minimo) {
    scrivi(fascia);
  }
}
