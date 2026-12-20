/* ============================================================
   MO-SAIK: EDIT YOUR DATES AND CONTACT DETAILS HERE
   Keep the quotes and the commas.
   ============================================================ */
const CONTENT = {

  contact: {
    email: "contact@mo-saik.ch",            // check that this mailbox exists
    place: "Lausanne, Switzerland",
    // Create a form at formspree.io (or similar) and paste its address here.
    // While empty, the form opens the visitor's email app.
    formEndpoint: "",
    // Example: { name: "Instagram", url: "https://www.instagram.com/your-account" }
    social: []
  },

  /* Evenings. date: year-month-day. Past evenings move to their own list by themselves. */
  events: [
    { date: "2027-01-28", time: "19:00", title: "January evening",  place: "Venue to be confirmed, Lausanne", text: "Piano trio on stage, twelve boards on the floor." },
    { date: "2027-02-25", time: "19:00", title: "February evening", place: "Venue to be confirmed, Lausanne", text: "Double bass and voice, with a beginners' table." },
    { date: "2027-03-25", time: "19:00", title: "March evening",    place: "Venue to be confirmed, Lausanne", text: "Quartet on stage and a friendly rapid tournament." }
  ],

  /* Shown next to the dates and the programme. Set to "" when they are real. */
  sampleNote: "Sample dates and times, to be confirmed."
};
