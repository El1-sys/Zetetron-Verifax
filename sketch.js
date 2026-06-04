function setup() {
  // 1. Force l'affichage du HTML par-dessus le système p5.js
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style('z-index', '-1'); // Envoie le système de dessin en arrière-plan
  clear(); // Rend le fond p5.js totalement transparent

  // 2. Création et injection du style CSS
  const monStyleCustom = createElement('style', `
    body {
      font-family: 'Courier New', Courier, monospace !important;
      background-color: #0f172a !important;
      color: #f8fafc !important;
      padding: 20px !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      min-height: 90vh !important;
    }
    .container {
      background: #1e293b !important;
      border: 2px solid #38bdf8 !important;
      border-radius: 8px !important;
      padding: 30px !important;
      width: 100% !important;
      max-width: 600px !important;
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.2) !important;
      position: relative !important;
      z-index: 999 !important;
    }
    h1 {
      text-align: center !important;
      color: #38bdf8 !important;
      margin-top: 0 !important;
      text-transform: uppercase !important;
      font-size: 1.4rem !important;
      letter-spacing: 2px !important;
    }
    .subtitle {
      text-align: center !important;
      font-size: 0.8rem !important;
      color: #94a3b8 !important;
      margin-bottom: 25px;
    }
    .input-group {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      margin-bottom: 20px !important;
    }
    input[type="text"] {
      background: #0f172a !important;
      border: 1px solid #475569 !important;
      color: #f8fafc !important;
      padding: 12px !important;
      border-radius: 4px !important;
      font-family: inherit !important;
      font-size: 1rem !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    button {
      background: #38bdf8 !important;
      color: #0f172a !important;
      border: none !important;
      padding: 12px !important;
      font-weight: bold !important;
      font-family: inherit !important;
      cursor: pointer !important;
      border-radius: 4px !important;
      text-transform: uppercase !important;
      width: 100% !important;
    }
    button:hover { background: #7dd3fc !important; }
    #loading { display: none; text-align: center; margin: 20px 0; color: #eab308; }
    #results { display: none; margin-top: 30px; border-top: 1px dashed #475569; padding-top: 20px; }
    .metric-container { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px; }
    .metric-card { background: #0f172a; padding: 15px; border-radius: 4px; border-left: 4px solid #38bdf8; }
    .metric-title { font-size: 0.75rem; color: #94a3b8; text-transform: uppercase; }
    .metric-value { font-size: 1.3rem; font-weight: bold; margin-top: 5px; }
    .verdict { text-align: center; padding: 15px; border-radius: 4px; font-weight: bold; font-size: 1.1rem; margin-bottom: 20px; text-transform: uppercase; }
    .logs { background: #000; color: #00ff00; padding: 15px; border-radius: 4px; font-size: 0.75rem; max-height: 150px; overflow-y: auto; white-space: pre-line; margin-bottom: 20px; }
    
    .btn-donate {
      display: block !important;
      text-align: center !important;
      background: #22c55e !important;
      color: #0f172a !important;
      text-decoration: none !important;
      padding: 14px !important;
      font-weight: bold !important;
      border-radius: 4px !important;
      text-transform: uppercase !important;
      font-size: 0.95rem !important;
      box-shadow: 0 4px 10px rgba(34, 197, 94, 0.3) !important;
      margin-top: 20px !important;
    }
    .btn-donate:hover {
      background: #4ade80 !important;
      box-shadow: 0 4px 15px rgba(34, 197, 94, 0.5) !important;
    }
  `);

  // 3. Création de la structure HTML du Zététron-Vérifax
  const container = createDiv(`
    <h1>Zététron-Vérifax v4.2</h1>
    <div class="subtitle">Analyseur de Saturation Cognitive et Distorsion Sémantique</div>

    <div class="input-group">
        <label for="titleInput">Entrez le titre de l'article à scanner :</label>
        <input type="text" id="titleInput" placeholder="Ex: Choc : La Lune serait en réalité un fromage géant...">
        <button id="scanBtn">Lancer l'Analyse Spectrographique</button>
    </div>

    <div id="loading">
        [ANALYSE EN COURS] <span id="loading-text">Initialisation du protocole méthodologique...</span>
    </div>

    <div id="results">
        <div id="verdictBox" class="verdict"></div>

        <div class="metric-container">
            <div class="metric-card">
                <div class="metric-title">Indice de Foutaise (If)</div>
                <div class="metric-value" id="bsiValue">0%</div>
            </div>
            <div class="metric-card">
                <div class="metric-title">Alerte Sophisme / False Flag</div>
                <div class="metric-value" id="ffValue">0%</div>
            </div>
            <div class="metric-card">
                <div class="metric-title">Rupture du Rasoir d'Ockham</div>
                <div class="metric-value" id="dprValue">0 uO</div>
            </div>
            <div class="metric-card">
                <div class="metric-title">Biais de Confirmation Induit</div>
                <div class="metric-value" id="cbValue">0.0</div>
            </div>
        </div>

        <h3 style="font-size: 0.9rem; color: #38bdf8; margin-bottom: 5px;">Rapport d'Analyse Épistémologique :</h3>
        <div class="logs" id="logBox"></div>

        <a href="https://larrouturouemmanuel.blogspot.com/p/blog-page_12.html" target="_blank" class="btn-donate">
            ⚡ Soutenir la Recherche Zététique (Donation) ⚡
        </a>
    </div>
  `);
  container.addClass('container');

  document.getElementById('scanBtn').addEventListener('click', analyserTitre);
}

// 4. Logique de calcul et technobardage
function analyserTitre() {
  const titre = document.getElementById('titleInput').value.trim();
  if (!titre) {
    alert("Veuillez entrer un titre à analyser, chercheur de vérité.");
    return;
  }

  document.getElementById('results').style.display = 'none';
  document.getElementById('loading').style.display = 'block';

  const etapes = [
    "Démarrage du protocole de doute méthodique...",
    "Déconstruction sémantique et recherche de biais cognitifs...",
    "Calcul de la tension de la courbure de la preuve...",
    "Échantillonnage de la dissonance cognitive ambiante...",
    "Extraction de la charge hyperbolique du flux..."
  ];

  let i = 0;
  const interval = setInterval(() => {
    if (i < etapes.length) {
      document.getElementById('loading-text').innerText = etapes[i];
      i++;
    } else {
      clearInterval(interval);
      document.getElementById('loading').style.display = 'none';
      genererResultats(titre);
    }
  }, 550);
}

function genererResultats(titre) {
  const bsi = Math.floor(Math.random() * (100 - 45) + 45); 
  const ff = Math.floor(Math.random() * 100);
  const dpr = (Math.random() * 12.5).toFixed(2);
  const cb = (Math.random() * 10).toFixed(1);

  document.getElementById('bsiValue').innerText = bsi + "%";
  document.getElementById('ffValue').innerText = ff + "%";
  document.getElementById('dprValue').innerText = dpr + " uO (unités Ockham)";
  document.getElementById('cbValue').innerText = cb + " / 10";

  const verdictBox = document.getElementById('verdictBox');
  if (bsi > 80) {
    verdictBox.innerText = "CRITIQUE : Foutaise Épistémologique Absolue";
    verdictBox.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
    verdictBox.style.color = '#ef4444';
  } else if (bsi > 65) {
    verdictBox.innerText = "ATTENTION : Corrélation Illusoire / Intox Probable";
    verdictBox.style.backgroundColor = 'rgba(234, 179, 8, 0.2)';
    verdictBox.style.color = '#eab308';
  } else {
    verdictBox.innerText = "PRUDENCE : Validité non sourcée / Rhétorique enjolivée";
    verdictBox.style.backgroundColor = 'rgba(34, 197, 94, 0.2)';
    verdictBox.style.color = '#22c55e';
  }

  const technobabbleLogs = [
    `[INFO] Analyse de la proposition : "${titre}"`,
    `[METHODOLOGIE] Charge de la preuve manquante. Aberration logique détectée.`,
    `[RASOIR_OCKHAM] Surcharge d'hypothèses inutiles. Indice de rasage défaillant.`,
    `[SYNTAXE] Le spectromètre d'oxymores indique une anomalie de ${Math.floor(Math.random()*50)+10}Hz.`,
    `[PROBABILITÉ] Implication du hasard ou de complots de niveau 4 estimée à : ${ff}%.`,
    `[ZÉTÉTIQUE] Niveau de rigueur équivalent à une discussion de comptoir à 3h du matin.`,
    `[CONCLUSION] Recommandation : Activer immédiatement le doute méthodique et faire un don.`
  ];

  document.getElementById('logBox').innerText = technobabbleLogs.join('\n');
  document.getElementById('results').style.display = 'block';
}