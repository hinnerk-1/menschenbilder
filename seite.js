import { DIMENSIONEN, ACHSEN, BILDER, BRILLE, UEBUNG } from "./daten.js";
import { szene } from "./szenen.js";

const $ = (id) => document.getElementById(id);
const nachId = Object.fromEntries(BILDER.map((b) => [b.id, b]));
const dimVon = Object.fromEntries(DIMENSIONEN.map((d) => [d.id, d]));

let buehne = null;
let aktiv = nachId[location.hash.slice(1)] || nachId.gehlen;
let modus = "figur";
const achsen = ["freiheit", "kultur", "sozial"];

/* ---------- Auswahl: Dimensionen und Menschenbilder ---------- */
function baueDims() {
  $("dims").innerHTML = DIMENSIONEN.map((d) => `<button type="button" data-dim="${d.id}" style="--d:${d.farbe}" aria-pressed="false"><i></i>${d.name}</button>`).join("");
  $("dim-menue").innerHTML = DIMENSIONEN.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
  $("dims").addEventListener("click", (e) => { const b = e.target.closest("[data-dim]"); if (b) waehleDim(b.dataset.dim); });
  $("dim-menue").addEventListener("change", (e) => waehleDim(e.target.value));
}
function waehleDim(dim) {
  const erstes = BILDER.find((b) => b.dim === dim);
  waehle(erstes.id);
}
function baueChips() {
  const d = dimVon[aktiv.dim];
  document.documentElement.style.setProperty("--dim", d.farbe);
  $("dims").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.dim === aktiv.dim)));
  $("dim-menue").value = aktiv.dim;
  $("dim-frage").textContent = d.frage;
  $("chips").innerHTML = BILDER.filter((b) => b.dim === aktiv.dim).map((b) =>
    `<button type="button" data-id="${b.id}" aria-pressed="${b.id === aktiv.id}">${kurz(b)}${b.abi ? '<span class="abi" title="verbindlich im Abitur 2028">Abi 28</span>' : ""}</button>`).join("");
}
const kurz = (b) => ({ pico: "Pico", hirn: "Hirnforschung", christlich: "Bibel", buddhistisch: "Buddhismus", transhumanismus: "Transhumanismus" }[b.id] || b.person.split(" ").slice(-1)[0].replace("(Buddha)", "Buddha"));

$("chips").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) waehle(b.dataset.id); });

function waehle(id) {
  aktiv = nachId[id];
  history.replaceState(null, "", "#" + id);
  baueChips();
  zeigeKarte();
  zeigeGenauer();
  buehne?.zeige(aktiv);
  const e = $("etikett");
  e.textContent = aktiv.titel.replace(/^Der Mensch (als |im |in der |ohne )?/, "").replace(/^Die /, "");
  e.textContent = e.textContent.charAt(0).toUpperCase() + e.textContent.slice(1);
  e.hidden = !buehne;
}

function zeigeKarte() {
  const b = aktiv;
  $("k-kicker").innerHTML = `${b.person} · ${b.zeit}${b.abi ? ' <span class="abi">Abitur 2028</span>' : ""}`;
  $("k-titel").textContent = b.titel;
  $("k-these").textContent = b.these;
  $("k-bild").innerHTML = szene(b.id);
  $("k-alltag").textContent = b.alltag[0] + ".";
  $("k-satz").textContent = b.alltag[1];
}

function zeigeGenauer() {
  const b = aktiv;
  $("g-titel").textContent = b.titel;
  $("g-begriffe").innerHTML = b.begriffe.map(([w, e]) => `<dt>${w}</dt><dd>${e}</dd>`).join("");
  $("g-zitat").textContent = b.zitat[0].startsWith("„") ? b.zitat[0] : `„${b.zitat[0]}“`;
  $("g-quelle").textContent = `${b.person}, ${b.zitat[1]}`;
  $("g-folgt").textContent = b.folgt;
  $("g-kritik").textContent = b.kritik;
  $("g-achsen").innerHTML = ACHSEN.map((a) => {
    const v = b.achsen[a.id];
    const links = v < 0 ? 50 + v * 25 : 50, breite = Math.abs(v) * 25;
    return `<div class="achse"><span class="a-name">${a.name}</span><span class="a-min">${a.minus}</span><span class="a-bahn" role="img" aria-label="${a.name}: ${v > 0 ? "+" : ""}${v} von −2 (${a.minus}) bis +2 (${a.plus})"><i style="left:${links}%;width:${breite}%"></i><b style="left:${50 + v * 25}%"></b></span><span class="a-max">${a.plus}</span></div>`;
  }).join("");
}

/* ---------- Ansicht: Figur oder Landkarte ---------- */
document.querySelectorAll("[data-modus]").forEach((b) => b.addEventListener("click", () => setzeModus(b.dataset.modus)));
function setzeModus(m) {
  modus = m;
  document.querySelectorAll("[data-modus]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modus === m)));
  $("leiste-figur").hidden = m !== "figur";
  $("leiste-karte").hidden = m !== "karte";
  buehne?.setzeModus(m, achsen);
}
function baueAchswahl() {
  ["x", "y", "z"].forEach((k, i) => {
    const s = $("achse-" + k);
    s.innerHTML = ACHSEN.map((a) => `<option value="${a.id}">${a.name}: ${a.minus} – ${a.plus}</option>`).join("");
    s.value = achsen[i];
    s.addEventListener("change", () => {
      const alt = achsen[i], j = achsen.indexOf(s.value);
      if (j >= 0 && j !== i) { achsen[j] = alt; $("achse-" + ["x", "y", "z"][j]).value = alt; }
      achsen[i] = s.value;
      buehne?.ordne(achsen);
    });
  });
}

$("winkel").addEventListener("input", (e) => buehne?.winkel(+e.target.value * Math.PI / 180));
$("pause").addEventListener("click", () => {
  if (!buehne) return;
  const p = !buehne.pausiert; buehne.pause(p);
  $("pause").setAttribute("aria-pressed", String(p));
  $("pause").setAttribute("aria-label", p ? "Bewegung fortsetzen" : "Bewegung anhalten");
});
$("hin").addEventListener("click", () => buehne?.zoom(1.15));
$("weg").addEventListener("click", () => buehne?.zoom(1 / 1.15));

/* ---------- Brille ---------- */
function baueBrille() {
  $("b-situation").textContent = BRILLE.situation;
  $("b-wahl").innerHTML = BRILLE.sichten.map((s, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${kurz(nachId[s.id])}</button>`).join("");
  const zeige = (i) => {
    const s = BRILLE.sichten[i];
    $("b-wahl").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    $("b-erkl").textContent = s.erklaerung;
    $("b-folge").textContent = s.folge;
    $("brille").style.setProperty("--bd", dimVon[nachId[s.id].dim].farbe);
  };
  $("b-wahl").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) zeige(+b.dataset.i); });
  zeige(0);
}

/* ---------- Übung ---------- */
const reihe = [...UEBUNG].sort(() => Math.random() - 0.5);
let ui = 0, versucht = false, beantwortet = 0, sofort = 0;
function zeigeAufgabe() {
  const a = reihe[ui];
  versucht = false;
  $("u-stand").textContent = `${ui + 1} von ${reihe.length}`;
  $("u-satz").textContent = `„${a.satz}“`;
  const andere = BILDER.filter((b) => b.id !== a.richtig).sort(() => Math.random() - 0.5).slice(0, 3).map((b) => b.id);
  const opt = [a.richtig, ...andere].sort(() => Math.random() - 0.5);
  $("u-optionen").innerHTML = opt.map((id) => `<button type="button" data-id="${id}">${nachId[id].titel}<small>${nachId[id].person}</small></button>`).join("");
  $("u-rueck").textContent = "";
  $("u-rueck").className = "u-rueck";
  $("u-weiter").hidden = true;
}
$("u-optionen").addEventListener("click", (e) => {
  const b = e.target.closest("[data-id]");
  if (!b || b.disabled) return;
  const a = reihe[ui], r = b.dataset.id === a.richtig, z = nachId[a.richtig];
  if (!versucht) { beantwortet++; if (r) sofort++; versucht = true; }
  $("u-punkte").textContent = `${sofort} / ${beantwortet}`;
  if (r) {
    b.classList.add("ok");
    $("u-optionen").querySelectorAll("button").forEach((x) => (x.disabled = true));
    $("u-rueck").innerHTML = `<strong>Richtig.</strong> ${z.folgt} <a href="#${z.id}" data-zeige="${z.id}">Zur Figur</a>`;
    $("u-rueck").className = "u-rueck richtig";
    $("u-weiter").hidden = false;
    $("u-weiter").textContent = ui + 1 < reihe.length ? "Weiter" : "Noch einmal";
    $("u-weiter").focus({ preventScroll: true });
  } else {
    b.classList.add("nein"); b.disabled = true;
    $("u-rueck").innerHTML = `<strong>Nicht ganz.</strong> ${nachId[b.dataset.id].titel}: ${nachId[b.dataset.id].these.split(". ")[0]}.`;
    $("u-rueck").className = "u-rueck falsch";
  }
});
$("u-rueck").addEventListener("click", (e) => {
  const a = e.target.closest("[data-zeige]"); if (!a) return;
  e.preventDefault(); waehle(a.dataset.zeige); setzeModus("figur");
  document.querySelector(".held").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
$("u-weiter").addEventListener("click", () => {
  ui = (ui + 1) % reihe.length;
  if (ui === 0) { beantwortet = 0; sofort = 0; $("u-punkte").textContent = "0 / 0"; }
  zeigeAufgabe();
});

/* ---------- Start ---------- */
baueDims();
baueAchswahl();
baueBrille();
zeigeAufgabe();
try {
  const { baueBuehne } = await import("./buehne.js");
  buehne = baueBuehne($("modell"), { etikett: $("etikett"), onPick: (id) => waehle(id) });
} catch (e) { buehne = null; }
if (buehne) {
  buehne.baueKarte(BILDER, Object.fromEntries(ACHSEN.map((a) => [a.id, [a.minus, a.plus]])));
  buehne.winkel(20 * Math.PI / 180);
  if (buehne.pausiert) { $("pause").setAttribute("aria-pressed", "true"); $("pause").setAttribute("aria-label", "Bewegung fortsetzen"); }
} else {
  document.body.classList.add("ohne3d");
  $("kein3d").hidden = false;
}
waehle(aktiv.id);
addEventListener("hashchange", () => { const b = nachId[location.hash.slice(1)]; if (b && b !== aktiv) waehle(b.id); });

// Safari: kein Doppeltipp-Zoom
{ let t0 = 0; document.addEventListener("touchend", (e) => { if (e.touches.length) return; const n = performance.now(), el = e.target; if (n - t0 < 380 && !el.closest("input,textarea,select,canvas")) { e.preventDefault(); el.click && el.click(); } t0 = n; }, { passive: false }); }
