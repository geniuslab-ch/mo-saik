(() => {
  const $ = id => document.getElementById(id);

  /* Infos pratiques (voir infos.js) */
  const infos = window.INFOS || {};
  const lignes = [["Date", infos.date], ["Lieu", infos.lieu], ["Entrée", infos.prix]].filter(l => l[1]);
  for (const [nom, valeur] of lignes) {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = nom; dd.textContent = valeur;
    $("infos").append(dt, dd);
  }
  $("infos").hidden = !lignes.length;
  $("attente").hidden = Boolean(infos.date && infos.lieu);
  if (infos.billetterie) { $("billets").href = infos.billetterie; $("billets").hidden = false; }
  if (infos.email) {
    $("email").href = "mailto:" + infos.email;
    $("email").textContent = "Écrire à " + infos.email;
    $("participer").hidden = false;
  }

  /* Échiquier */
  const PIECES = {
    tour: ["Tour", "contrebasse"], pion: ["Pion", "cymbale"], cavalier: ["Cavalier", "balais"],
    fou: ["Fou", "piano"], dame: ["Dame", "saxophone"], roi: ["Roi", "vibraphone"]
  };
  const DEPART = {
    a1: "tour", c2: "tour", e3: "tour", g4: "tour",
    a8: "pion", c8: "pion", d8: "pion", e8: "pion", g8: "pion", h8: "pion",
    c7: "cavalier", g7: "cavalier", d4: "fou", h3: "fou",
    b5: "dame", d6: "dame", e5: "dame", f7: "roi", h6: "roi"
  };
  const COLONNES = "abcdefgh";
  const dessin = p => `<svg aria-hidden="true"><use href="#p-${p}"/></svg>`;
  const position = { ...DEPART };
  const cases = {};
  let choix = "dame";

  function afficher(nom) {
    const p = position[nom], c = cases[nom];
    c.innerHTML = p ? dessin(p) : "";
    c.setAttribute("aria-label", p ? `${nom}, ${PIECES[p].join(", ")}` : `${nom}, vide`);
  }

  for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) {
    const nom = COLONNES[f] + r, c = document.createElement("button");
    c.type = "button";
    c.className = "case" + ((f + r) % 2 ? " sombre" : "");
    c.tabIndex = nom === "a8" ? 0 : -1;
    c.dataset.nom = nom;
    cases[nom] = c;
    afficher(nom);
    $("plateau").append(c);
  }

  $("plateau").addEventListener("click", e => {
    const c = e.target.closest(".case");
    if (!c) return;
    const nom = c.dataset.nom;
    if (position[nom]) delete position[nom];
    else {
      position[nom] = choix;
      if (!minuterie) { reveiller(); sonner(nom, ctx.currentTime + .03, 2); }
    }
    afficher(nom);
    focaliser(nom);
  });
  function focaliser(nom) {
    for (const n in cases) cases[n].tabIndex = n === nom ? 0 : -1;
    cases[nom].focus({ preventScroll: true });
  }
  $("plateau").addEventListener("keydown", e => {
    const pas = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    const nom = e.target.dataset.nom;
    if (!pas || !nom) return;
    e.preventDefault();
    const vers = COLONNES[COLONNES.indexOf(nom[0]) + pas[0]] + (Number(nom[1]) + pas[1]);
    if (cases[vers]) focaliser(vers);
  });

  for (const p in PIECES) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "piece"; b.dataset.piece = p;
    b.setAttribute("role", "radio");
    b.innerHTML = `${dessin(p)}<span>${PIECES[p][1]}</span>`;
    b.setAttribute("aria-label", PIECES[p].join(", "));
    b.addEventListener("click", () => choisir(p));
    $("pieces").append(b);
  }
  function choisir(p) {
    choix = p;
    for (const b of $("pieces").children) {
      const actif = b.dataset.piece === p;
      b.setAttribute("aria-checked", actif);
      b.tabIndex = actif ? 0 : -1;
    }
  }
  $("pieces").addEventListener("keydown", e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const noms = Object.keys(PIECES), i = (noms.indexOf(choix) + d + noms.length) % noms.length;
    choisir(noms[i]);
    $("pieces").children[i].focus();
  });
  choisir(choix);
  $("vider").addEventListener("click", () => {
    for (const n of Object.keys(position)) { delete position[n]; afficher(n); }
  });

  /* Son : la rangée donne la note, dans l'accord de la mesure en cours.
     Grille de quatre mesures : Dm7, G7, Cmaj7, A7. */
  const GRILLE = [
    [2, 5, 9, 12, 14, 16, 17, 21],
    [-5, -1, 2, 5, 7, 9, 11, 14],
    [0, 4, 7, 11, 12, 14, 16, 19],
    [-3, 1, 4, 7, 9, 11, 13, 16]
  ];
  const NOIRE = 60 / 126;
  let ctx, sortie, bruit, minuterie = null, pas = 0, prochain = 0;

  function reveiller() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      sortie = ctx.createGain(); sortie.gain.value = .55;
      const comp = ctx.createDynamicsCompressor();
      sortie.connect(comp).connect(ctx.destination);
      bruit = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = bruit.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ctx.resume();
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function enveloppe(t, attaque, niveau, duree) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(niveau, t + attaque);
    g.gain.exponentialRampToValueAtTime(.0001, t + duree);
    g.connect(sortie);
    return g;
  }
  function filtre(type, freq, vers, q = .7) {
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    f.connect(vers);
    return f;
  }
  function osc(type, midi, t, duree, vers) {
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = hz(midi);
    o.connect(vers); o.start(t); o.stop(t + duree);
    return o;
  }
  function souffle(t, duree, vers) {
    const s = ctx.createBufferSource();
    s.buffer = bruit; s.connect(vers); s.start(t, Math.random() * .4, duree);
  }
  function sonner(nom, t, mesure) {
    const p = position[nom], r = nom[1] - 1, accord = GRILLE[mesure], n = accord[r];
    if (p === "tour") {
      const g = enveloppe(t, .008, .9, .5);
      osc("triangle", 36 + n, t, .5, filtre("lowpass", 700, g));
      osc("sine", 36 + n, t, .5, g);
    } else if (p === "pion") {
      souffle(t, .35, filtre("highpass", 7500, enveloppe(t, .002, .13, .35)));
    } else if (p === "cavalier") {
      souffle(t, .22, filtre("bandpass", 2400, enveloppe(t, .02, .3, .22)));
    } else if (p === "fou") {
      for (const m of [n, accord[(r + 2) % 8], accord[(r + 3) % 8]]) {
        const g = enveloppe(t, .005, .15, .55);
        osc("triangle", 60 + m, t, .55, g);
        osc("sine", 72 + m, t, .2, g);
      }
    } else if (p === "dame") {
      const o = osc("sawtooth", 60 + n, t, .42, filtre("lowpass", 1500, enveloppe(t, .035, .24, .42), 3));
      o.frequency.setValueAtTime(hz(60 + n) * .96, t);
      o.frequency.linearRampToValueAtTime(hz(60 + n), t + .06);
    } else if (p === "roi") {
      const g = enveloppe(t, .003, .24, 1.1);
      osc("sine", 72 + n, t, 1.1, g);
      osc("sine", 96 + n, t, .12, enveloppe(t, .002, .06, .12));
    }
  }
  function avancer() {
    while (prochain < ctx.currentTime + .12) {
      const f = pas % 8, mesure = Math.floor(pas / 8) % 4, touchees = [];
      for (let r = 1; r <= 8; r++) {
        const nom = COLONNES[f] + r;
        if (position[nom]) { sonner(nom, prochain, mesure); touchees.push(nom); }
      }
      const duree = NOIRE * (f % 2 ? 1 / 3 : 2 / 3);
      setTimeout(() => {
        if (!minuterie) return;
        touchees.forEach(n => cases[n].classList.add("sonne"));
        setTimeout(() => touchees.forEach(n => cases[n].classList.remove("sonne")), duree * 900);
      }, Math.max(0, (prochain - ctx.currentTime) * 1000));
      prochain += duree;
      pas++;
    }
  }
  function arreter() {
    clearInterval(minuterie); minuterie = null;
    $("jouer").textContent = "Écouter l’échiquier";
  }
  $("jouer").addEventListener("click", () => {
    if (minuterie) return arreter();
    reveiller();
    pas = 0; prochain = ctx.currentTime + .08;
    minuterie = setInterval(avancer, 30);
    $("jouer").textContent = "Arrêter";
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && minuterie) arreter(); });
})();
