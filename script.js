const cases = [
  {
    id: "001",
    type: "Penale",
    title: "Il telefono sparito in palestra",
    subtitle: "Un ragazzo è accusato di furto. Le prove sembrano semplici, ma la timeline presenta una crepa.",
    fact: {
      heading: "Ricostruzione del fatto",
      body: "Alle 19:20, nello spogliatoio di una palestra, sparisce uno smartphone da uno zaino lasciato su una panca. La persona offesa sostiene di aver visto l'imputato vicino allo zaino pochi minuti prima. L'imputato ammette di essere entrato nello spogliatoio, ma dichiara di aver cercato le proprie chiavi. Una telecamera del corridoio lo riprende mentre entra ed esce, ma non mostra l'interno dello spogliatoio."
    },
    accusation: "Secondo l'accusa, la presenza dell'imputato nello spogliatoio, la vicinanza temporale alla sparizione e il nervosismo mostrato all'uscita sono indizi gravi. La parte offesa riferisce che nessun altro era vicino allo zaino in quel momento.",
    defense: "La difesa sostiene che non vi sia prova diretta del furto. Il video non mostra l'atto materiale, un secondo iscritto era entrato prima dell'imputato e la testimonianza della persona offesa è imprecisa sugli orari. L'imputato non è stato trovato in possesso del telefono.",
    evidence: [
      {
        title: "Video del corridoio",
        text: "Mostra l'imputato entrare alle 19:17 e uscire alle 19:19. Non riprende lo zaino né il telefono.",
        weight: 58
      },
      {
        title: "Geolocalizzazione telefono",
        text: "Il telefono risulta spento alle 19:26, ma non viene localizzato vicino all'abitazione dell'imputato.",
        weight: 42
      },
      {
        title: "Perquisizione",
        text: "Nessun telefono viene trovato nello zaino, nell'auto o nell'armadietto dell'imputato.",
        weight: 70
      },
      {
        title: "Orari di ingresso",
        text: "Un altro iscritto entra nello spogliatoio alle 19:14 ed esce alle 19:16.",
        weight: 76
      }
    ],
    witnesses: [
      {
        name: "Persona offesa",
        text: "Dice di aver visto l'imputato vicino allo zaino, ma inizialmente indica le 19:10 e poi corregge in 19:18.",
        reliability: 52
      },
      {
        name: "Receptionist",
        text: "Conferma che l'imputato era agitato, ma precisa che stava cercando le chiavi dell'auto.",
        reliability: 64
      },
      {
        name: "Secondo iscritto",
        text: "Ammette di essere entrato prima, ma dichiara di non aver visto il telefono.",
        reliability: 48
      }
    ],
    verdictOptions: [
      {
        id: "condanna",
        title: "Condanna per furto",
        text: "Ritieni che gli indizi siano sufficienti per affermare la responsabilità."
      },
      {
        id: "assoluzione_insufficienza",
        title: "Assoluzione per insufficienza di prove",
        text: "Ritieni che ci siano sospetti, ma non una prova solida oltre ogni ragionevole dubbio."
      },
      {
        id: "rinvio",
        title: "Richiesta di ulteriori accertamenti",
        text: "Ritieni necessario acquisire nuovi elementi prima di decidere."
      }
    ],
    keyIssueOptions: [
      { id: "presenza", title: "La presenza nello spogliatoio" },
      { id: "mancanza_prova_diretta", title: "La mancanza di prova diretta" },
      { id: "nervosismo", title: "Il nervosismo all'uscita" },
      { id: "timeline", title: "La timeline contraddittoria" }
    ],
    correct: {
      verdict: "assoluzione_insufficienza",
      keyIssues: ["mancanza_prova_diretta", "timeline"],
      reasoning: "La decisione più equilibrata è l'assoluzione per insufficienza di prove. La presenza nello spogliatoio e il nervosismo sono indizi, ma non dimostrano il furto. La telecamera non riprende l'atto, la persona offesa è imprecisa sugli orari e vi è un possibile accesso alternativo. In un caso penale, il dubbio ragionevole deve pesare in favore dell'imputato."
    }
  },
  {
    id: "002",
    type: "Civile",
    title: "La caparra dell'appartamento",
    subtitle: "Un conduttore chiede la restituzione della cauzione. Il proprietario trattiene l'intera somma per danni contestati.",
    fact: {
      heading: "Ricostruzione del fatto",
      body: "Alla fine di una locazione, il proprietario trattiene una cauzione di 900 euro sostenendo che l'appartamento sia stato lasciato con pareti sporche, una porta graffiata e due piastrelle scheggiate. Il conduttore contesta la trattenuta integrale e sostiene che parte dei segni fossero già presenti all'ingresso."
    },
    accusation: "Il proprietario sostiene che l'immobile sia stato riconsegnato in condizioni peggiori del normale uso. Produce foto scattate il giorno della riconsegna e un preventivo di ripristino da 1.150 euro.",
    defense: "Il conduttore afferma che il normale deterioramento non può essere addebitato a lui e produce una chat iniziale in cui segnala alcuni difetti già presenti. Contesta inoltre che il preventivo sia generico e non distingua tra normale tinteggiatura e danni effettivi.",
    evidence: [
      {
        title: "Foto di riconsegna",
        text: "Mostrano pareti sporche e una porta graffiata. Le piastrelle sono visibili solo parzialmente.",
        weight: 68
      },
      {
        title: "Chat iniziale",
        text: "Il conduttore aveva segnalato due difetti già presenti, ma non la porta graffiata.",
        weight: 72
      },
      {
        title: "Preventivo lavori",
        text: "Indica 1.150 euro complessivi, senza dettaglio preciso tra usura ordinaria e danni.",
        weight: 45
      },
      {
        title: "Verbale di consegna",
        text: "Non contiene descrizione dettagliata dello stato iniziale dell'immobile.",
        weight: 55
      }
    ],
    witnesses: [
      {
        name: "Vicino di casa",
        text: "Dichiara di aver visto il trasloco e una porta urtata durante l'uscita di un mobile.",
        reliability: 63
      },
      {
        name: "Tecnico del proprietario",
        text: "Conferma il preventivo, ma ammette di non aver visto lo stato iniziale dell'immobile.",
        reliability: 54
      },
      {
        name: "Ex coinquilino",
        text: "Conferma che alcune piastrelle erano già scheggiate all'inizio della locazione.",
        reliability: 66
      }
    ],
    verdictOptions: [
      {
        id: "restituzione_totale",
        title: "Restituzione totale della cauzione",
        text: "Ritieni che il proprietario non abbia provato alcun danno addebitabile."
      },
      {
        id: "trattenuta_parziale",
        title: "Trattenuta parziale e restituzione del residuo",
        text: "Ritieni provati alcuni danni, ma non l'intera somma trattenuta."
      },
      {
        id: "trattenuta_totale",
        title: "Trattenuta totale della cauzione",
        text: "Ritieni provati danni pari o superiori alla cauzione."
      }
    ],
    keyIssueOptions: [
      { id: "usura", title: "Normale usura dell'immobile" },
      { id: "preventivo_generico", title: "Preventivo troppo generico" },
      { id: "danno_porta", title: "Danno alla porta durante il trasloco" },
      { id: "difetti_pre_esistenti", title: "Difetti già presenti all'inizio" }
    ],
    correct: {
      verdict: "trattenuta_parziale",
      keyIssues: ["preventivo_generico", "danno_porta", "difetti_pre_esistenti"],
      reasoning: "La soluzione più equilibrata è una trattenuta parziale. Alcuni elementi indicano un danno alla porta, ma il preventivo è generico e alcune condizioni erano preesistenti o riconducibili a normale usura. Trattenere l'intera cauzione senza una quantificazione precisa non è proporzionato."
    }
  },
  {
    id: "003",
    type: "Responsabilità civile",
    title: "L'incidente al semaforo",
    subtitle: "Due automobilisti si accusano a vicenda. La prova decisiva non è il rumore dell'urto, ma il tempo del giallo.",
    fact: {
      heading: "Ricostruzione del fatto",
      body: "A un incrocio, l'auto A urta lateralmente l'auto B. A sostiene di essere passata con il verde. B sostiene che A abbia accelerato con il rosso. Non ci sono feriti gravi, ma entrambe le vetture riportano danni."
    },
    accusation: "Il conducente B accusa A di aver impegnato l'incrocio oltre il tempo consentito. Un testimone dice di aver sentito A accelerare appena il semaforo cambiava.",
    defense: "Il conducente A sostiene che il semaforo fosse ancora giallo quando ha superato la linea d'arresto e che B sia partito troppo rapidamente dal lato opposto.",
    evidence: [
      {
        title: "Telecamera comunale",
        text: "Non mostra il colore del semaforo, ma registra la posizione dei veicoli al momento dell'urto.",
        weight: 62
      },
      {
        title: "Centralina semaforica",
        text: "Indica che il giallo dura 4 secondi e che il rosso per A era iniziato 1,2 secondi prima dell'urto.",
        weight: 86
      },
      {
        title: "Segni di frenata",
        text: "A presenta una frenata tardiva, B una partenza rapida ma non anomala.",
        weight: 70
      },
      {
        title: "Danni sui veicoli",
        text: "Compatibili con l'ingresso di A nell'incrocio in fase finale o vietata.",
        weight: 74
      }
    ],
    witnesses: [
      {
        name: "Pedone sul marciapiede",
        text: "Dice di aver sentito accelerare, ma ammette di non aver guardato il semaforo.",
        reliability: 46
      },
      {
        name: "Conducente dietro A",
        text: "Sostiene che A abbia provato a passare all'ultimo, ma non sa dire se fosse giallo o rosso.",
        reliability: 58
      },
      {
        name: "Ausiliario del traffico",
        text: "Riferisce che B è partito al verde, ma molto rapidamente.",
        reliability: 69
      }
    ],
    verdictOptions: [
      {
        id: "responsabilita_a",
        title: "Responsabilità prevalente di A",
        text: "Ritieni che A abbia impegnato l'incrocio in modo imprudente o vietato."
      },
      {
        id: "responsabilita_b",
        title: "Responsabilità prevalente di B",
        text: "Ritieni che B sia partito in modo imprudente causando l'urto."
      },
      {
        id: "concorso",
        title: "Concorso di responsabilità",
        text: "Ritieni che entrambi abbiano contribuito all'incidente."
      }
    ],
    keyIssueOptions: [
      { id: "centralina", title: "Dati della centralina semaforica" },
      { id: "testimone_accelerazione", title: "Testimone sull'accelerazione" },
      { id: "partenza_b", title: "Partenza rapida di B" },
      { id: "urto", title: "Dinamica e posizione dell'urto" }
    ],
    correct: {
      verdict: "responsabilita_a",
      keyIssues: ["centralina", "urto"],
      reasoning: "La responsabilità prevalente ricade su A. La centralina non dice da sola dove fosse A quando è iniziato il rosso, ma insieme alla posizione dell'urto e alla frenata tardiva rende più probabile l'impegno imprudente dell'incrocio. La partenza rapida di B non basta, da sola, a spostare la responsabilità principale."
    }
  }
];

const stepNames = ["Fatto", "Accusa", "Difesa", "Prove", "Testimoni", "Sentenza"];

let caseIndex = 0;
let step = 0;
let selectedVerdict = null;
let selectedIssues = [];
let motivation = "";

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const contentCard = document.getElementById("contentCard");
const caseTitle = document.getElementById("caseTitle");
const caseSubtitle = document.getElementById("caseSubtitle");
const caseNumber = document.getElementById("caseNumber");
const caseType = document.getElementById("caseType");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function currentCase() {
  return cases[caseIndex];
}

function showScreen(screen) {
  [startScreen, gameScreen, resultScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function updateHeader() {
  const c = currentCase();
  caseNumber.textContent = `Caso #${c.id}`;
  caseType.textContent = c.type;
  caseTitle.textContent = c.title;
  caseSubtitle.textContent = c.subtitle;

  document.querySelectorAll(".tab").forEach((tab, index) => {
    tab.classList.toggle("active", index === step);
  });

  prevBtn.disabled = step === 0;
  nextBtn.textContent = step === stepNames.length - 1 ? "Emetti sentenza" : "Avanti";
}

function renderFact(c) {
  contentCard.innerHTML = `
    <div class="document">
      <h4>${escapeHtml(c.fact.heading)}</h4>
      <p>${escapeHtml(c.fact.body)}</p>
    </div>

    <div class="callout">
      <strong>Compito del giudice:</strong>
      non devi decidere “a sensazione”. Devi capire quali fatti sono provati,
      quali sono solo sospetti e quali elementi pesano davvero sulla decisione finale.
    </div>
  `;
}

function renderAccusation(c) {
  contentCard.innerHTML = `
    <h3>Tesi dell'accusa</h3>
    <p>${escapeHtml(c.accusation)}</p>

    <div class="callout">
      <strong>Domanda guida:</strong>
      l'accusa ha costruito una catena logica completa oppure si basa su un salto deduttivo?
    </div>
  `;
}

function renderDefense(c) {
  contentCard.innerHTML = `
    <h3>Tesi della difesa</h3>
    <p>${escapeHtml(c.defense)}</p>

    <div class="callout">
      <strong>Domanda guida:</strong>
      la difesa introduce un dubbio concreto oppure prova solo a confondere il quadro?
    </div>
  `;
}

function renderEvidence(c) {
  contentCard.innerHTML = `
    <h3>Prove documentali e materiali</h3>
    <div class="grid-list">
      ${c.evidence.map(item => `
        <div class="evidence-card">
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.text)}</p>
          <div class="reliability" title="Forza probatoria">
            <span style="width:${item.weight}%"></span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderWitnesses(c) {
  contentCard.innerHTML = `
    <h3>Testimonianze</h3>
    <div class="grid-list">
      ${c.witnesses.map(item => `
        <div class="witness-card">
          <h4>${escapeHtml(item.name)}</h4>
          <p>${escapeHtml(item.text)}</p>
          <div class="reliability" title="Attendibilità">
            <span style="width:${item.reliability}%"></span>
          </div>
        </div>
      `).join("")}
    </div>

    <div class="callout">
      <strong>Nota:</strong>
      una testimonianza non vale solo per ciò che dice, ma anche per precisione,
      coerenza, interesse personale e compatibilità con le prove oggettive.
    </div>
  `;
}

function renderJudgment(c) {
  contentCard.innerHTML = `
    <h3>Emetti la sentenza</h3>

    <p>Scegli il provvedimento finale:</p>
    <div id="verdictChoices">
      ${c.verdictOptions.map(option => `
        <button class="choice-card verdict-choice ${selectedVerdict === option.id ? "selected" : ""}" data-id="${option.id}">
          ${escapeHtml(option.title)}
          <small>${escapeHtml(option.text)}</small>
        </button>
      `).join("")}
    </div>

    <p>Quali elementi ritieni decisivi? Puoi selezionarne più di uno.</p>
    <div id="issueChoices">
      ${c.keyIssueOptions.map(option => `
        <button class="choice-card issue-choice ${selectedIssues.includes(option.id) ? "selected" : ""}" data-id="${option.id}">
          ${escapeHtml(option.title)}
        </button>
      `).join("")}
    </div>

    <p>Scrivi una breve motivazione:</p>
    <textarea id="motivationBox" placeholder="Esempio: ritengo decisiva la mancanza di prova diretta, perché...">${escapeHtml(motivation)}</textarea>
  `;

  document.querySelectorAll(".verdict-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedVerdict = btn.dataset.id;
      renderJudgment(c);
    });
  });

  document.querySelectorAll(".issue-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (selectedIssues.includes(id)) {
        selectedIssues = selectedIssues.filter(x => x !== id);
      } else {
        selectedIssues.push(id);
      }
      renderJudgment(c);
    });
  });

  document.getElementById("motivationBox").addEventListener("input", (event) => {
    motivation = event.target.value;
  });
}

function renderStep() {
  const c = currentCase();
  updateHeader();

  if (step === 0) renderFact(c);
  if (step === 1) renderAccusation(c);
  if (step === 2) renderDefense(c);
  if (step === 3) renderEvidence(c);
  if (step === 4) renderWitnesses(c);
  if (step === 5) renderJudgment(c);
}

function calculateScore(c) {
  let score = 0;
  let feedback = [];

  if (selectedVerdict === c.correct.verdict) {
    score += 52;
    feedback.push("Hai scelto il verdetto giuridicamente più coerente con gli elementi disponibili.");
  } else if (selectedVerdict) {
    score += 20;
    feedback.push("Il verdetto scelto è discutibile: non pesa correttamente il rapporto tra sospetti, prove e proporzione della decisione.");
  } else {
    feedback.push("Non hai selezionato un verdetto finale.");
  }

  const correctIssues = c.correct.keyIssues;
  const selectedCorrectIssues = selectedIssues.filter(issue => correctIssues.includes(issue));
  const wrongIssues = selectedIssues.filter(issue => !correctIssues.includes(issue));

  score += selectedCorrectIssues.length * 12;
  score -= wrongIssues.length * 6;

  if (selectedCorrectIssues.length > 0) {
    feedback.push(`Hai individuato ${selectedCorrectIssues.length} elemento/i davvero decisivi.`);
  }

  if (wrongIssues.length > 0) {
    feedback.push("Hai dato peso anche ad almeno un elemento secondario o potenzialmente fuorviante.");
  }

  const cleanMotivation = motivation.trim();
  if (cleanMotivation.length >= 120) {
    score += 16;
    feedback.push("La motivazione è sufficientemente articolata: un buon giudice deve spiegare il percorso logico della decisione.");
  } else if (cleanMotivation.length >= 45) {
    score += 9;
    feedback.push("La motivazione c'è, ma poteva essere più precisa e collegata alle prove.");
  } else {
    feedback.push("La motivazione è troppo breve: nel gioco conta anche spiegare perché decidi.");
  }

  score = Math.max(0, Math.min(100, score));

  return { score, feedback };
}

function showResult() {
  const c = currentCase();
  const { score, feedback } = calculateScore(c);

  const selectedVerdictLabel = c.verdictOptions.find(v => v.id === selectedVerdict)?.title || "Nessun verdetto selezionato";
  const selectedIssueLabels = selectedIssues
    .map(id => c.keyIssueOptions.find(issue => issue.id === id)?.title)
    .filter(Boolean);

  document.getElementById("resultHeading").textContent =
    score >= 85 ? "Sentenza eccellente" :
    score >= 70 ? "Buona decisione" :
    score >= 50 ? "Decisione parziale" :
    "Decisione debole";

  document.getElementById("scoreValue").textContent = score;
  document.getElementById("scoreRing").style.background =
    `radial-gradient(circle at center, #151720 58%, transparent 59%),
     conic-gradient(var(--gold-light) ${score * 3.6}deg, rgba(255,255,255,0.12) 0deg)`;

  document.getElementById("scoreLabel").textContent =
    score >= 85 ? "Hai valutato prove, dubbi e proporzione con ottimo equilibrio." :
    score >= 70 ? "Hai ragionato bene, ma qualche passaggio poteva essere più preciso." :
    score >= 50 ? "Hai colto parte del caso, ma hai trascurato elementi importanti." :
    "Hai deciso più per impressione che per prova.";

  document.getElementById("officialReasoning").textContent = c.correct.reasoning;

  document.getElementById("playerSummary").innerHTML = `
    <span class="summary-pill">${escapeHtml(selectedVerdictLabel)}</span>
    ${selectedIssueLabels.map(label => `<span class="summary-pill">${escapeHtml(label)}</span>`).join("")}
    <p>${motivation.trim() ? escapeHtml(motivation.trim()) : "Nessuna motivazione scritta."}</p>
  `;

  document.getElementById("feedbackList").innerHTML = feedback.map(item => `<li>${escapeHtml(item)}</li>`).join("");

  showScreen(resultScreen);
}

function resetCase() {
  step = 0;
  selectedVerdict = null;
  selectedIssues = [];
  motivation = "";
  renderStep();
  showScreen(gameScreen);
}

function nextCase() {
  caseIndex = (caseIndex + 1) % cases.length;
  resetCase();
}

function copyResult() {
  const c = currentCase();
  const score = document.getElementById("scoreValue").textContent;
  const heading = document.getElementById("resultHeading").textContent;

  const text = `VERDETTO - Caso #${c.id}
${heading}
Punteggio: ${score}/100
Caso: ${c.title}
Ho emesso la mia sentenza. Tu come avresti giudicato?`;

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("copyBtn");
    btn.textContent = "Risultato copiato";
    setTimeout(() => btn.textContent = "Copia risultato", 1200);
  });
}

document.getElementById("startBtn").addEventListener("click", () => {
  resetCase();
});

prevBtn.addEventListener("click", () => {
  if (step > 0) {
    if (step === 5) {
      const box = document.getElementById("motivationBox");
      if (box) motivation = box.value;
    }
    step--;
    renderStep();
  }
});

nextBtn.addEventListener("click", () => {
  if (step === 5) {
    const box = document.getElementById("motivationBox");
    if (box) motivation = box.value;

    if (!selectedVerdict) {
      alert("Prima scegli un verdetto.");
      return;
    }

    showResult();
    return;
  }

  step++;
  renderStep();
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    if (step === 5) {
      const box = document.getElementById("motivationBox");
      if (box) motivation = box.value;
    }
    step = Number(tab.dataset.step);
    renderStep();
  });
});

document.getElementById("copyBtn").addEventListener("click", copyResult);
document.getElementById("newCaseBtn").addEventListener("click", nextCase);
document.getElementById("restartBtn").addEventListener("click", resetCase);

renderStep();
