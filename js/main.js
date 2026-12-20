/* Mo-Saik: draws the content from content.js into the pages. */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const safeUrl = u => /^\s*(javascript|data|vbscript):/i.test(u) ? "#" : esc(u);
const { artists, events, photos, contact, sampleNote } = CONTENT;

/* Dates are read as local days, so an event stays "upcoming" until its day is over. */
const day = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt = (d, o) => d.toLocaleDateString("en-GB", o);
const today = iso(new Date());
const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
const upcoming = sorted.filter(e => e.date >= today);
const past = sorted.filter(e => e.date < today).reverse();
const LABEL = { artists: "Artist Discovery", jazzxchess: "JazzXChess" };

/* Menu on small screens */
const menu = $(".menu"), nav = $("#nav");
const toggle = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
menu.onclick = () => toggle(!nav.classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); menu.focus(); } });

/* Templates */
const artistCard = a => `<li class="artist"><img src="${safeUrl(a.photo)}" alt="${esc(a.alt)}" width="600" height="600" loading="lazy">
  <div><h3>${esc(a.name)}</h3><p>${esc(a.discipline)}, ${esc(a.from)}</p><p>${esc(a.bio)}</p>
  <div class="links">${a.links.map(l => `<a href="${safeUrl(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.name)}: ${esc(a.name)}">${esc(l.name)}</a>`).join("")}</div></div></li>`;

const eventRow = (e, isPast, showType) => { const d = day(e.date); return `<li class="event ${esc(e.type)}" id="e-${esc(e.date)}" tabindex="-1">
  <time datetime="${esc(e.date)}T${esc(e.time)}">${fmt(d, { weekday: "short" })}<b>${d.getDate()}</b>${fmt(d, { month: "short" })}${d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : ""}</time>
  <h3>${esc(e.title)}</h3>
  <div class="meta"><p>${showType ? `<strong>${LABEL[e.type]}</strong>, ` : ""}${esc(e.time)}, ${esc(e.place)}</p><p style="margin:0">${esc(e.text)}</p></div>
  ${e.link && !isPast ? `<a class="btn" href="${safeUrl(e.link)}" aria-label="${e.type === "artists" ? "Ask about" : "Reserve a seat"}: ${esc(e.title)}">${e.type === "artists" ? "Ask about this date" : "Reserve a seat"}</a>` : ""}</li>`; };

const eventList = (list, isPast, showType) => list.length ? list.map(e => eventRow(e, isPast, showType)).join("")
  : `<li class="empty">${isPast ? "No past dates yet." : `No dates announced yet. <a href="contact.html">Write to us</a> and we will tell you about the next one.`}</li>`;

/* Event lists: <ul data-events="jazzxchess" data-when="past" data-max="2"> */
$$("[data-events]").forEach(ul => {
  const type = ul.dataset.events, isPast = ul.dataset.when === "past";
  const list = (isPast ? past : upcoming).filter(e => type === "all" || e.type === type);
  ul.innerHTML = eventList(list.slice(0, +ul.dataset.max || 99), isPast, type === "all");
});

/* Artists */
const featured = $("#featured");
if (featured) featured.innerHTML = artists.filter(a => a.featured).map(artistCard).join("");

const filterBar = (el, options, onPick) => {
  el.innerHTML = options.map(([v, t], i) => `<button type="button" data-v="${esc(v)}" aria-pressed="${!i}">${esc(t)}</button>`).join("");
  el.onclick = e => { const b = e.target.closest("button"); if (!b) return;
    $$("button", el).forEach(x => x.setAttribute("aria-pressed", x === b)); onPick(b.dataset.v); };
  onPick(options[0][0]);
};

const gallery = $("#artist-list");
if (gallery) filterBar($("#artist-filter"), [["", "All"], ...[...new Set(artists.map(a => a.discipline))].map(d => [d, d])],
  v => { gallery.innerHTML = artists.filter(a => !v || a.discipline === v).map(artistCard).join(""); });

/* JazzXChess photos */
const pics = $("#photos");
if (pics) pics.innerHTML = photos.map(p => `<figure><img src="${safeUrl(p.src)}" alt="${esc(p.alt)}" width="900" height="700" loading="lazy"></figure>`).join("");

/* Calendar page */
const month = $("#month");
if (month) {
  let type = "", first = day((upcoming[0] || { date: today }).date); first.setDate(1);
  const shown = l => l.filter(e => !type || e.type === type);
  const drawMonth = () => {
    const y = first.getFullYear(), m = first.getMonth(), lead = (first.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
    let rows = "";
    for (let i = 0; i < lead + n; i += 7) {
      rows += "<tr>";
      for (let c = 0; c < 7; c++) {
        const d = i + c - lead + 1, key = iso(new Date(y, m, d)), e = shown(events).find(x => x.date === key), inMonth = d > 0 && d <= n;
        const t = key === today ? " today" : "";
        rows += `<td class="${(i / 7 + c) % 2 ? "alt" : ""}">${!inMonth ? "<span></span>" : e
          ? `<button type="button" class="${esc(e.type)}${t}" data-go="${key}" aria-label="${fmt(day(key), { day: "numeric", month: "long" })}: ${esc(e.title)}">${d}</button>`
          : `<span class="${t}">${d}</span>`}</td>`;
      }
      rows += "</tr>";
    }
    $("#month-name").textContent = fmt(first, { month: "long", year: "numeric" });
    $("tbody", month).innerHTML = rows;
  };
  const step = n => () => { first = new Date(first.getFullYear(), first.getMonth() + n, 1); drawMonth(); };
  $("#prev").onclick = step(-1); $("#next").onclick = step(1);
  month.onclick = e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    const row = document.getElementById("e-" + b.dataset.go); if (!row) return;
    $$(".flash").forEach(x => x.classList.remove("flash")); row.classList.add("flash");
    row.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    row.focus({ preventScroll: true });
  };
  filterBar($("#event-filter"), [["", "All"], ["artists", LABEL.artists], ["jazzxchess", LABEL.jazzxchess]], v => {
    type = v; drawMonth();
    $("#upcoming").innerHTML = eventList(shown(upcoming), false, true);
    $("#past").innerHTML = eventList(shown(past), true, true);
  });
}

/* Contact details and sample note */
$$("[data-email]").forEach(a => { a.href = "mailto:" + contact.email; a.textContent = contact.email; });
$$("[data-place]").forEach(el => el.textContent = contact.place);
$$("[data-social]").forEach(ul => ul.innerHTML = contact.social.map(s => `<li><a href="${safeUrl(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join(""));
$$("[data-sample]").forEach(p => { p.textContent = sampleNote; p.hidden = !sampleNote; });
$$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

/* Contact form */
const form = $("#contact-form");
if (form) {
  const KEY = "mosaik-draft", status = $("#form-status"), fields = $$("input:not([name=_gotcha]),select,textarea", form);
  const store = f => { try { return f(sessionStorage); } catch { return null; } };
  const MSG = { name: "Enter your name.", email: "Enter an email address like name@example.ch.", topic: "Choose a subject.", message: "Write a message." };

  /* Keep an unfinished message if the page reloads; contact.html#artist preselects a subject. */
  const draft = JSON.parse(store(s => s.getItem(KEY)) || "{}");
  fields.forEach(f => { if (draft[f.name]) f.value = draft[f.name]; });
  const pick = () => { const v = location.hash.slice(1); if ([...form.topic.options].some(o => v && o.value === v)) { form.topic.value = v; form.scrollIntoView(); } };
  pick(); addEventListener("hashchange", pick);

  const check = f => {
    const bad = !f.checkValidity() || !f.value.trim(), box = $(`#${f.id}-error`);
    box.textContent = bad ? MSG[f.name] : ""; box.hidden = !bad; f.setAttribute("aria-invalid", bad); return bad;
  };
  form.oninput = e => {
    if (e.target.getAttribute("aria-invalid") === "true") check(e.target);
    store(s => s.setItem(KEY, JSON.stringify(Object.fromEntries(fields.map(f => [f.name, f.value])))));
  };
  const say = t => { status.textContent = t; status.hidden = false; };
  form.onsubmit = async e => {
    e.preventDefault();
    const bad = fields.filter(check); if (bad.length) return bad[0].focus();
    const subject = form.topic.selectedOptions[0].text;
    if (!contact.formEndpoint) {
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Mo-Saik: " + subject)}&body=${encodeURIComponent(form.message.value + "\n\n" + form.elements.name.value + "\n" + form.email.value)}`;
      return say(`Your email app should now open with the message ready to send. If it does not, write to ${contact.email}.`);
    }
    const btn = $("button", form); btn.disabled = true; btn.textContent = "Sending";
    try {
      const r = await fetch(contact.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw 0;
      form.reset(); store(s => s.removeItem(KEY)); say("Message sent. We will answer by email.");
    } catch { say(`The message was not sent. Check your connection and try again, or write to ${contact.email}.`); }
    btn.disabled = false; btn.textContent = "Send message";
  };
}
}
