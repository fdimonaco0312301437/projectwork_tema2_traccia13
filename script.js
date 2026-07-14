// DATI: descrizioni probabilità 
const probDescrizioni = {
  1: "Il danno si verificherebbe solo in circostanze eccezionali. Nessun episodio noto in aziende simili.",
  2: "Il danno è possibile ma raro. Qualche episodio noto nel settore.",
  3: "Il danno è ipotizzabile. Si sono già verificati casi simili in azienda.",
  4: "Il danno è la conseguenza più probabile. Si verifica regolarmente senza misure di controllo."
};

const probEtichette = {
  1: "1 — Improbabile",
  2: "2 — Poco probabile",
  3: "3 — Probabile",
  4: "4 — Molto probabile"
};

// DATI: descrizioni danno 
const danDescrizioni = {
  1: "Infortunio lieve e reversibile. Nessuna assenza prolungata dal lavoro.",
  2: "Infortunio con assenza superiore a 3 giorni, ma completamente reversibile.",
  3: "Infortunio grave con effetti irreversibili parziali. Invalidità permanente parziale.",
  4: "Infortunio mortale o con invalidità permanente totale."
};

const danEtichette = {
  1: "1 — Lieve",
  2: "2 — Moderato",
  3: "3 — Grave",
  4: "4 — Gravissimo"
};

// DATI: livelli di rischio 
function getLivelloRischio(r) {
  if (r <= 2)  return { classe: "risk-low",       livello: "Rischio Basso",       azione: "Mantenere le misure preventive esistenti. Monitoraggio periodico sufficiente." };
  if (r <= 6)  return { classe: "risk-medium",    livello: "Rischio Medio",       azione: "Pianificare interventi correttivi a medio termine. Verificare le misure di protezione adottate." };
  if (r <= 9)  return { classe: "risk-high",      livello: "Rischio Alto",        azione: "Interventi correttivi urgenti necessari. Valutare l'interruzione temporanea dell'attività." };
  if (r <= 16) return { classe: "risk-very-high", livello: "Rischio Molto Alto",  azione: "Pericolo grave e immediato. Sospendere l'attività fino all'adozione di misure efficaci." };
}

// FUNZIONE PRINCIPALE: aggiorna tutto
function aggiorna() {
  const p = parseInt(document.getElementById("prob-slider").value);
  const d = parseInt(document.getElementById("dan-slider").value);
  const r = p * d;

  document.getElementById("prob-label").textContent = probEtichette[p];
  document.getElementById("prob-desc").textContent  = probDescrizioni[p];
  document.getElementById("dan-label").textContent  = danEtichette[d];
  document.getElementById("dan-desc").textContent   = danDescrizioni[d];

  const rischio = getLivelloRischio(r);

  document.getElementById("result-r").textContent      = "R = " + r;
  document.getElementById("result-level").textContent  = rischio.livello;
  document.getElementById("result-action").textContent = rischio.azione;

  const card = document.getElementById("result-card");
  card.className = "card result " + rischio.classe;
  aggiornaMatrice(p, d);

  // Aggiorna la matrice
  aggiornaMatrice(p, d);
}

function aggiornaMatrice(curP, curD) {
  const tbody = document.getElementById("matrice-body");
  tbody.innerHTML = "";

  for (let p = 4; p >= 1; p--) {
    const riga = document.createElement("tr");

    // Etichetta riga
    const th = document.createElement("th");
    th.textContent = "P" + p;
    riga.appendChild(th);

    for (let d = 1; d <= 4; d++) {
      const r = p * d;
      const cella = document.createElement("td");
      const rischio = getLivelloRischio(r);

      cella.textContent = r;
      cella.className   = rischio.classe;

      // Evidenzia la cella corrente
      if (p === curP && d === curD) {
        cella.classList.add("cella-attiva");
      }

      riga.appendChild(cella);
    }

    tbody.appendChild(riga);
  }
}

// QR CODE 
function generaQRCode() {
  const url = window.location.href;

  document.getElementById("qr-url").textContent = url;

  new QRCode(document.getElementById("qrcode"), {
    text: url,
    width: 180,
    height: 180,
    colorDark: "#1a1a2e",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

// RESET 
function resetForm() {
  document.getElementById("prob-slider").value = 1;
  document.getElementById("dan-slider").value  = 1;
  document.getElementById("hazard").value      = "";
  aggiorna();
}

// STAMPA / SALVA PDF 
function stampaPDF() {
  window.print();
}

// EVENT LISTENERS 
document.getElementById("prob-slider").addEventListener("input", aggiorna);
document.getElementById("dan-slider").addEventListener("input", aggiorna);

// MATRICE
function aggiornaMatrice(curP, curD) {
  const tbody = document.getElementById("matrice-body");
  tbody.innerHTML = "";

  for (let p = 4; p >= 1; p--) {
    const riga = document.createElement("tr");

    // etichetta riga (P4, P3, P2, P1)
    const etichetta = document.createElement("th");
    etichetta.textContent = "P" + p;
    riga.appendChild(etichetta);

    for (let d = 1; d <= 4; d++) {
      const r = p * d;
      const cella = document.createElement("td");
      const rischio = getLivelloRischio(r);

      cella.textContent = r;
      cella.className = rischio.classe;

      if (p === curP && d === curD) {
        cella.classList.add("cella-attiva");
      }

      riga.appendChild(cella);
    }

    tbody.appendChild(riga);
  }
}
aggiorna();
generaQRCode();