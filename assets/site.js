/* Code commun à toutes les pages. Le contenu se modifie dans le dossier contenu/. */
(() => {
  const RACINE = document.documentElement.dataset.racine || "";
  const infos = window.INFOS || {};
  const tous = (s, d = document) => [...d.querySelectorAll(s)];
  const net = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const exemple = o => o.exemple ? `<span class="exemple">Exemple</span>` : "";

  /* Menu mobile */
  const menu = document.querySelector(".menu"), nav = document.getElementById("nav");
  menu.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("ouvert");
    menu.setAttribute("aria-expanded", ouvert);
    menu.textContent = ouvert ? "Fermer" : "Menu";
  });

  /* Pièces d'échecs, dessinées dans un carré de 48 */
  const PIECES = {
    pion: `<circle cx="24" cy="16" r="8"/><path d="M16 24h16v4h-4c0 5 1 8 5 12v4H15v-4c4-4 5-7 5-12h-4z"/><path d="M11 40h26v4H11z"/>`,
    cavalier: `<path fill-rule="evenodd" d="M15 41h21c1-11 1-16-1-22-2-7-7-11-14-11l-3-4-2 6c-4 3-6 9-9 14l4 5c3 0 6-2 10-3-1 5-7 8-6 15zM19 14.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/><path d="M11 40h28v4H11z"/>`,
    tour: `<path d="M12 7h6v4h3V7h6v4h3V7h6v11l-4 3 2 20H14l2-20-4-3z"/><path d="M10 40h28v4H10z"/>`,
    fou: `<circle cx="24" cy="6" r="3"/><path d="M24 9c3 2 5 4 6.500 6.500l-7 7 2 2 6.800-6.800c.7 2 1 4 .7 6-.3 3-2 5-5 7l3 10.300H17l3-10.300c-3-2-5-4-5-7.700 0-5 4-11 9-14z"/><path d="M11 40h26v4H11z"/>`,
    dame: `<circle cx="8" cy="13" r="3"/><circle cx="18" cy="8" r="3"/><circle cx="30" cy="8" r="3"/><circle cx="40" cy="13" r="3"/><path d="M8 14l8 9 2-14 6 12 6-12 2 14 8-9-5 18 1 9H12l1-9z"/><path d="M10 40h28v4H10z"/>`,
    roi: `<path d="M22 2h4v4h4v4h-4v9h-4v-9h-4V6h4z"/><path d="M24 18c8-5 17 0 15 8-1 5-5 8-6 15H15c-1-7-5-10-6-15-2-8 7-13 15-8z"/><path d="M10 40h28v4H10z"/>`
  };
  window.PIECES_SVG = PIECES;

  /* Motifs : des carreaux dans l'esprit du logo, à la place des photos manquantes.
     Le même nom donne toujours le même motif. */
  const C = { a: "#2B0F33", r: "#F7B6DE", v: "#FF5233", p: "#FFE3D6" };
  const NOTE = `<g transform="translate(-.5 0) scale(.5)"><path d="M65 33l79-11v97a23.500 23.500 0 1 1-18-23V61l-43 6v66a23.500 23.500 0 1 1-18-23z"/></g>`;
  const FORMES = [
    `<path d="M0 0h100v100A100 100 0 0 1 0 0z"/>`,
    `<path d="M0 100V50a50 50 0 0 1 100 0v50z"/>`,
    `<circle cx="50" cy="50" r="50"/>`,
    `<path fill-rule="evenodd" d="M50 0a50 50 0 1 1 0 100A50 50 0 0 1 50 0zm0 32a18 18 0 1 0 0 36 18 18 0 0 0 0-36z"/>`,
    `<path d="M0 0l100 100H0z"/>`,
    `<path d="M0 0h100L50 50zM0 100h100L50 50z"/>`,
    `<path d="M0 0h50v100H0z"/>`,
    `<path d="M0 0a50 50 0 0 0 100 0zM0 50a50 50 0 0 0 100 0z"/>`,
    ``
  ];
  function hasard(graine) {
    let h = 2166136261;
    for (const c of graine) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return n => {
      h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) % n;
    };
  }
  function motif(graine, genre, cols, rangs, titre) {
    const de = hasard(graine), noms = Object.keys(PIECES);
    const duos = genre === "jazz" ? ["av", "va", "pa", "ap", "vp"] : genre === "artistes" ? ["ar", "ra", "pr", "rp", "pa", "ap"] : ["ar", "ra", "pr", "rv", "va", "rp"];
    let s = "", avant = -1;
    for (let y = 0; y < rangs; y++) for (let x = 0; x < cols; x++) {
      let f, fond, trait;
      if (genre === "jazz") {
        /* damier : pièces et notes */
        const sombre = (x + y) % 2;
        fond = sombre ? C.a : (de(4) ? C.p : C.v);
        trait = sombre ? (de(3) ? C.p : C.v) : C.a;
        const t = de(10);
        f = t < 3 ? NOTE : t < 7 ? `<g transform="translate(12 12) scale(1.58)">${PIECES[noms[de(6)]]}</g>` : "";
      } else {
        let i; do i = de(FORMES.length); while (i === avant); avant = i;
        const d = duos[de(duos.length)];
        fond = C[d[0]]; trait = C[d[1]];
        f = `<g transform="rotate(${de(4) * 90} 50 50)">${FORMES[i]}</g>`;
      }
      s += `<g transform="translate(${x * 100} ${y * 100})"><path shape-rendering="crispEdges" fill="${fond}" d="M0 0h100.500v100.500H0z"/><g fill="${trait}">${f}</g></g>`;
    }
    const role = titre ? `role="img" aria-label="${net(titre)}"` : `aria-hidden="true"`;
    return `<svg class="motif" viewBox="0 0 ${cols * 100} ${rangs * 100}" preserveAspectRatio="xMidYMid slice" ${role}>${s}</svg>`;
  }
  tous("[data-motif]").forEach(e => {
    const [cols, rangs] = (e.dataset.taille || "3x3").split("x").map(Number);
    e.outerHTML = motif(e.dataset.motif, e.dataset.genre, cols, rangs);
  });

  /* Filtres */
  function filtres(zone, choix, dessiner) {
    choix.forEach(([valeur, nom], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = nom;
      b.setAttribute("aria-pressed", i === 0);
      b.addEventListener("click", () => {
        tous("button", zone).forEach(x => x.setAttribute("aria-pressed", x === b));
        dessiner(valeur);
      });
      zone.append(b);
    });
  }

  /* Artistes */
  const artistes = window.ARTISTES || [];
  const grille = document.querySelector("[data-artistes]");
  if (grille) {
    const dessiner = d => {
      const liste = artistes.filter(a => !d || a.discipline === d);
      grille.innerHTML = liste.map(a => {
        const liens = Object.entries(a.liens || {}).filter(([, u]) => u || a.exemple)
          .map(([n, u]) => `<li>${u ? `<a href="${net(u)}" target="_blank" rel="noopener">${net(n)}<span class="saut"> (nouvel onglet)</span></a>` : `<span>${net(n)}</span>`}</li>`).join("");
        return `<article class="artiste">
          <div class="image">${a.photo
            ? `<img src="${RACINE}contenu/photos/${net(a.photo)}" alt="${net(a.nom)}" loading="lazy">`
            : motif(a.nom, "artistes", 3, 3)}</div>
          <div class="fiche"><h3>${net(a.nom)}</h3><p class="discipline">${net(a.discipline)} ${exemple(a)}</p>
          <p>${net(a.bio)}</p>${liens ? `<ul class="liens">${liens}</ul>` : ""}</div></article>`;
      }).join("") || `<p class="vide">Pas encore d’artiste dans cette discipline.</p>`;
    };
    dessiner("");
    const presentes = [...new Set(artistes.map(a => a.discipline))];
    filtres(document.querySelector("[data-filtres-artistes]"), [["", "Tous"], ...presentes.map(d => [d, d])], dessiner);
  }

  /* Événements */
  const n = new Date(), deux = x => String(x).padStart(2, "0");
  const aujourdhui = `${n.getFullYear()}-${deux(n.getMonth() + 1)}-${deux(n.getDate())}`;
  const evenements = [...(window.EVENEMENTS || [])].sort((a, b) => a.date < b.date ? -1 : 1);
  const jour = (d, o) => new Intl.DateTimeFormat("fr-CH", o).format(new Date(d + "T12:00:00"));
  const MISSIONS = { jazzxchess: "JazzXChess", artistes: "Découverte d’artistes" };

  function dates(zone, mission) {
    const passes = zone.dataset.evenements === "passes";
    let liste = evenements.filter(e => (e.date < aujourdhui) === passes && (!mission || e.mission === mission));
    if (passes) liste.reverse();
    if (zone.dataset.max) liste = liste.slice(0, zone.dataset.max);
    zone.innerHTML = liste.map(e => `<li class="date ${net(e.mission)}${passes ? " passe" : ""}">
      <time datetime="${net(e.date)}"><b>${jour(e.date, { day: "numeric" })}</b><span>${jour(e.date, { month: "short" })} ${e.date.slice(0, 4)}</span></time>
      <div class="quoi"><h3>${net(e.titre)}</h3><p>${MISSIONS[e.mission] || ""} ${exemple(e)}</p><p>${net(e.texte)}</p></div>
      <div class="ou"><p>${jour(e.date, { weekday: "long" }).replace(/^./, c => c.toUpperCase())}${e.heure ? ", " + net(e.heure) : ""}</p><p>${net(e.lieu)}</p>${e.prix ? `<p>${net(e.prix)}</p>` : ""}
      ${e.billetterie && !passes ? `<p><a href="${net(e.billetterie)}">Prendre un billet</a></p>` : ""}</div></li>`).join("")
      || `<li class="vide">${passes ? "Pas encore d’événement passé." : "Pas de date prévue pour l’instant. Les prochaines seront annoncées ici."}</li>`;
  }
  const zones = tous("[data-evenements]");
  zones.forEach(z => dates(z, z.dataset.mission));
  const filtreAgenda = document.querySelector("[data-filtres-agenda]");
  if (filtreAgenda) filtres(filtreAgenda, [["", "Tout"], ["artistes", MISSIONS.artistes], ["jazzxchess", "JazzXChess"]], m => zones.forEach(z => dates(z, m)));

  const prochaine = document.querySelector("[data-prochaine]");
  if (prochaine) {
    const e = evenements.find(x => x.mission === "jazzxchess" && x.date >= aujourdhui);
    if (e) prochaine.innerHTML = `Prochaine soirée : ${jour(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${e.heure ? ", " + net(e.heure) : ""} ${exemple(e)}`;
  }

  /* Photos d'ambiance JazzXChess */
  const photos = document.querySelector("[data-photos]");
  if (photos) {
    const liste = (window.PHOTOS_JAZZXCHESS || []).slice(0, 5);
    photos.innerHTML = liste.length
      ? liste.map(p => `<img src="${RACINE}contenu/photos/${net(p.fichier)}" alt="${net(p.description)}" loading="lazy">`).join("")
      : [["scene", 4], ["table", 2], ["salle", 2], ["finale", 2], ["duo", 2]].map(([g, t]) => motif("nuit " + g, "jazz", t, t)).join("");
  }

  /* Coordonnées */
  tous("[data-email]").forEach(e => {
    if (infos.email) e.innerHTML = `<a href="mailto:${net(infos.email)}">${net(infos.email)}</a>`;
    else (e.closest("[data-bloc]") || e).hidden = true;
  });
  tous("[data-lieu]").forEach(e => { e.textContent = infos.lieu || ""; });
  const reseaux = [["Instagram", infos.instagram], ["TikTok", infos.tiktok], ["YouTube", infos.youtube], ["Facebook", infos.facebook]].filter(r => r[1]);
  tous("[data-reseaux]").forEach(e => {
    e.innerHTML = reseaux.map(([nom, u]) => `<li><a href="${net(u)}" rel="noopener">${nom}</a></li>`).join("");
    if (!reseaux.length) (e.closest("[data-bloc]") || e).hidden = true;
  });

  /* Formulaire de contact */
  const form = document.getElementById("formulaire");
  if (form) {
    const voulu = new URLSearchParams(location.search).get("sujet");
    if (voulu) { const o = form.sujet.querySelector(`[data-cle="${CSS.escape(voulu)}"]`); if (o) o.selected = true; }
    const retour = document.getElementById("retour");
    if (infos.formulaire) document.getElementById("note-form").hidden = true;
    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      const d = new FormData(form);
      if (!infos.formulaire) {
        const corps = `${d.get("message")}\n\n${d.get("nom")}\n${d.get("email")}`;
        location.href = `mailto:${infos.email}?subject=${encodeURIComponent(d.get("sujet"))}&body=${encodeURIComponent(corps)}`;
        retour.textContent = `Votre messagerie s’ouvre. Si rien ne se passe, écrivez à ${infos.email}.`;
        return;
      }
      const b = form.querySelector(".bouton");
      b.disabled = true;
      try {
        const r = await fetch(infos.formulaire, { method: "POST", body: d, headers: { Accept: "application/json" } });
        if (!r.ok) throw 0;
        form.reset();
        retour.textContent = "Message envoyé.";
      } catch {
        retour.textContent = `Le message n’est pas parti. Réessayez, ou écrivez à ${infos.email}.`;
      }
      b.disabled = false;
    });
  }
})();
