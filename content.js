/* ============================================================
   MO-SAIK: EDIT YOUR CONTENT HERE
   This is the only file you need for artists, dates, photos
   and contact details. Keep the quotes and the commas.
   Everything below marked "sample" is a placeholder.
   ============================================================ */

const CONTENT = {

  /* ---------- Contact details (shown in the footer and on Contact) ---------- */
  contact: {
    email: "contact@mo-saik.ch",            // check that this mailbox exists
    place: "Lausanne, Switzerland",
    // Where the contact form is sent. Create a form at formspree.io (or similar)
    // and paste its address here. While empty, the form opens the visitor's email app.
    formEndpoint: "",
    social: [
      { name: "Instagram", url: "https://www.instagram.com/" },   // sample
      { name: "YouTube",   url: "https://www.youtube.com/" }      // sample
    ]
  },

  /* ---------- Artists ----------
     featured: true  -> also shown on the home page (2 looks best)
     photo: square image, about 900 x 900 px, saved in images/artists/       */
  artists: [
    {
      name: "Lune Carrel", discipline: "Music", from: "Lausanne", featured: true,
      photo: "images/artists/lune-carrel.svg", alt: "Portrait of Lune Carrel",
      bio: "Singer and songwriter working between soul and French rap. She records at home and is preparing her first EP.",
      links: [{ name: "Listen", url: "https://soundcloud.com/" }, { name: "Instagram", url: "https://www.instagram.com/" }]
    },
    {
      name: "Idris Vaney", discipline: "Visual arts", from: "Vevey", featured: true,
      photo: "images/artists/idris-vaney.svg", alt: "Portrait of Idris Vaney",
      bio: "Painter of large, flat-coloured street scenes. He works on reclaimed shop signs and wooden shutters.",
      links: [{ name: "Portfolio", url: "https://www.behance.net/" }]
    },
    {
      name: "Maë Okoro", discipline: "Performance", from: "Geneva", featured: false,
      photo: "images/artists/mae-okoro.svg", alt: "Portrait of Maë Okoro",
      bio: "Dancer and choreographer. Her solos start from everyday gestures: waiting, carrying, queueing.",
      links: [{ name: "Watch", url: "https://vimeo.com/" }, { name: "Instagram", url: "https://www.instagram.com/" }]
    },
    {
      name: "Duo Talweg", discipline: "Music", from: "Sion", featured: false,
      photo: "images/artists/duo-talweg.svg", alt: "Portrait of the two members of Duo Talweg",
      bio: "Two producers who build slow electronic pieces from field recordings made in the Rhône valley.",
      links: [{ name: "Listen", url: "https://bandcamp.com/" }]
    },
    {
      name: "Nils Sato", discipline: "Visual arts", from: "Fribourg", featured: false,
      photo: "images/artists/nils-sato.svg", alt: "Portrait of Nils Sato with a camera",
      bio: "Photographer following the last train home, with a film camera and no flash.",
      links: [{ name: "Portfolio", url: "https://www.behance.net/" }]
    },
    {
      name: "Ondine Roch", discipline: "Performance", from: "Neuchâtel", featured: false,
      photo: "images/artists/ondine-roch.svg", alt: "Portrait of Ondine Roch",
      bio: "Spoken-word poet. She performs with a loop pedal and a single microphone.",
      links: [{ name: "Watch", url: "https://www.youtube.com/" }]
    }
  ],

  /* ---------- Events ----------
     type: "artists" (light maple) or "jazzxchess" (dark walnut)
     date: year-month-day. Past events move to "Past dates" by themselves.
     link: optional booking page. Leave "" for no button.                     */
  events: [
    { type: "jazzxchess", date: "2027-01-28", time: "19:00", title: "JazzXChess, January",
      place: "Venue to be confirmed, Lausanne", text: "Piano trio on stage, twelve boards on the floor.", link: "contact.html#jazzxchess" },
    { type: "artists", date: "2027-02-12", time: "20:00", title: "Open stage for new voices",
      place: "Venue to be confirmed, Lausanne", text: "Five artists, fifteen minutes each.", link: "contact.html#artist" },
    { type: "jazzxchess", date: "2027-02-25", time: "19:00", title: "JazzXChess, February",
      place: "Venue to be confirmed, Lausanne", text: "Double bass and voice, with a beginners' table.", link: "contact.html#jazzxchess" },
    { type: "artists", date: "2027-03-13", time: "17:00", title: "First look: painting and photography",
      place: "Venue to be confirmed, Lausanne", text: "A one-evening exhibition with the artists in the room.", link: "contact.html#artist" },
    { type: "jazzxchess", date: "2027-03-25", time: "19:00", title: "JazzXChess, March",
      place: "Venue to be confirmed, Lausanne", text: "Quartet on stage and a friendly rapid tournament.", link: "contact.html#jazzxchess" },
    { type: "jazzxchess", date: "2026-12-10", time: "19:00", title: "JazzXChess, trial evening",
      place: "Lausanne", text: "Guitar and clarinet, eight boards.", link: "" },
    { type: "artists", date: "2026-11-27", time: "19:30", title: "Listening session",
      place: "Lausanne", text: "Three unreleased projects played to a small room.", link: "" }
  ],

  /* ---------- JazzXChess photos (landscape, about 1200 x 930 px) ---------- */
  photos: [
    { src: "images/jazzxchess/table.svg",  alt: "A chessboard under a warm lamp" },
    { src: "images/jazzxchess/bass.svg",   alt: "A double bass" },
    { src: "images/jazzxchess/piano.svg",  alt: "Chess pieces standing on a piano" },
    { src: "images/jazzxchess/record.svg", alt: "A record playing" }
  ],

  /* Small line shown next to placeholder content. Set to "" when your content is real. */
  sampleNote: "Sample content: names, dates, times and pictures are placeholders."
};
