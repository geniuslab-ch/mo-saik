/* Draws the dates and contact details from content.js, and runs the form. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const { events, contact, sampleNote } = CONTENT;

/* Dates are local days, so an evening stays "upcoming" until its day is over. */
const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmt = (s, o) => day(s).toLocaleDateString("en-GB", o);
const n = new Date(), today = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
const upcoming = sorted.filter(e => e.date >= today), past = sorted.filter(e => e.date < today).reverse();
const long = e => fmt(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const row = (e, open) => `<li><time datetime="${esc(e.date)}T${esc(e.time)}">${fmt(e.date, { weekday: "long" })}<b>${day(e.date).getDate()}</b>${fmt(e.date, { month: "long", year: "numeric" })}</time>
  <div><h3>${esc(e.title)}</h3><p>${esc(e.time)}, ${esc(e.place)}</p><p>${esc(e.text)}</p></div>
  ${open ? `<a class="btn" href="#contact" data-date="${esc(e.date)}" aria-label="Reserve a seat, ${esc(long(e))}">Reserve a seat</a>` : ""}</li>`;
$("#upcoming").innerHTML = upcoming.map(e => row(e, true)).join("") || `<li><p>No dates announced yet. <a href="#contact">Write to us</a> and we will tell you about the next one.</p></li>`;
$("#past").innerHTML = past.map(e => row(e)).join(""); $(".past").hidden = !past.length;
$("#next").textContent = upcoming[0] ? `Next evening: ${long(upcoming[0])}${sampleNote ? " (to be confirmed)" : ", " + upcoming[0].time}` : "";

$$("[data-email]").forEach(a => { a.href = "mailto:" + contact.email; a.textContent = contact.email; });
$$("[data-place]").forEach(el => el.textContent = contact.place);
$("#social").innerHTML = contact.social.map(s => `<li><a href="${/^https?:/.test(s.url) ? esc(s.url) : "#"}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("");
$("#follow").hidden = !contact.social.length;
$$("[data-sample]").forEach(p => { p.textContent = sampleNote; p.hidden = !sampleNote; });
$("#year").textContent = n.getFullYear();

/* Contact form */
const form = $("#contact-form"), when = $("#f-date"), status = $("#form-status"), KEY = "mosaik-draft";
when.innerHTML = `<option value="">Choose a date or a subject</option>` + upcoming.map(e => `<option value="${esc(e.date)}">Reserve: ${esc(long(e))}</option>`).join("")
  + `<option value="band">I play jazz and would like to perform</option><option value="venue">I have a venue or a chess club</option><option value="other">Something else</option>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-date]"); if (b) when.value = b.dataset.date; });
const fields = $$("#contact-form input:not([name=_gotcha]),#contact-form select,#contact-form textarea");
const store = f => { try { return f(sessionStorage); } catch { return null; } };
const draft = JSON.parse(store(s => s.getItem(KEY)) || "{}");
fields.forEach(f => { if (draft[f.name]) f.value = draft[f.name]; });
const MSG = { name: "Enter your name.", email: "Enter an email address like name@example.ch.", about: "Choose a date or a subject.", message: "Write a message, for example how many seats you need." };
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
  const el = form.elements, subject = "JazzXChess: " + when.selectedOptions[0].text;
  if (!contact.formEndpoint) {
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(el.message.value + "\n\n" + el.name.value + "\n" + el.email.value)}`;
    return say(`Your email app should now open with the message ready to send. If it does not, write to ${contact.email}.`);
  }
  const btn = $("#contact-form button"); btn.disabled = true; btn.textContent = "Sending";
  try {
    const r = await fetch(contact.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!r.ok) throw 0;
    form.reset(); store(s => s.removeItem(KEY)); say("Message sent. We will answer by email.");
  } catch { say(`The message was not sent. Check your connection and try again, or write to ${contact.email}.`); }
  btn.disabled = false; btn.textContent = "Send message";
};
}
