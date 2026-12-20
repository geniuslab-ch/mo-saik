/* ÉVÉNEMENTS
   Pour ajouter une date : copiez un bloc { ... }, et changez le texte.
   mission : "jazzxchess" ou "artistes"
   date : toujours année-mois-jour, ex. "2027-03-02"
   Le site trie les dates et déplace les événements passés tout seul.
   exemple : true affiche l’étiquette « Exemple ». Supprimez la ligne pour une vraie date. */
window.EVENEMENTS = [
  {
    titre: "JazzXChess, soirée de mars",
    mission: "jazzxchess",
    date: "2027-03-02",
    heure: "19h",
    lieu: "Nom de la salle, Lausanne",
    prix: "Prix à définir",
    texte: "Un groupe de jazz sur scène, des échiquiers dans la salle.",
    billetterie: "",
    exemple: true
  },
  {
    titre: "Première scène",
    mission: "artistes",
    date: "2027-03-19",
    heure: "20h",
    lieu: "Nom de la salle, Lausanne",
    prix: "Prix à définir",
    texte: "Trois artistes émergents présentent leur travail devant un public pour la première fois.",
    billetterie: "",
    exemple: true
  },
  {
    titre: "JazzXChess, soirée de mai",
    mission: "jazzxchess",
    date: "2027-05-04",
    heure: "19h",
    lieu: "Nom de la salle, Lausanne",
    prix: "Prix à définir",
    texte: "Un groupe de jazz sur scène, des échiquiers dans la salle.",
    billetterie: "",
    exemple: true
  },
  {
    titre: "Accrochage collectif",
    mission: "artistes",
    date: "2027-06-11",
    heure: "18h",
    lieu: "Nom de la galerie, Lausanne",
    prix: "Prix à définir",
    texte: "Une exposition d’un soir avec des artistes visuels, en leur présence.",
    billetterie: "",
    exemple: true
  },
  {
    titre: "JazzXChess, soirée d’essai",
    mission: "jazzxchess",
    date: "2026-12-08",
    heure: "19h",
    lieu: "Nom de la salle, Lausanne",
    prix: "",
    texte: "Exemple de soirée passée.",
    billetterie: "",
    exemple: true
  },
  {
    titre: "Rencontre d’artistes",
    mission: "artistes",
    date: "2026-11-27",
    heure: "18h",
    lieu: "Nom du lieu, Lausanne",
    prix: "",
    texte: "Exemple de rencontre passée.",
    billetterie: "",
    exemple: true
  }
];

/* PHOTOS D'AMBIANCE de la page JazzXChess, ex. { fichier: "soiree-1.jpg", description: "Deux joueurs devant la scène" }
   Déposez les images dans contenu/photos/. Sans photo, des motifs sont dessinés à la place. */
window.PHOTOS_JAZZXCHESS = [];
