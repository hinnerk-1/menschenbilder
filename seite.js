import { DIMENSIONEN, ACHSEN, BILDER, BRILLE } from "./daten.js";
import { szene, brillenSzene } from "./szenen.js";

const $ = (id) => document.getElementById(id);
const nachId = Object.fromEntries(BILDER.map((b) => [b.id, b]));
const dimVon = Object.fromEntries(DIMENSIONEN.map((d) => [d.id, d]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

let buehne = null;
let A = nachId.gehlen, B = null, vergleich = false, wartetAufB = false;
let dim = A.dim;
let modus = "figur";
const achsen = ["freiheit", "kultur", "sozial"];
const FARBE_B = "#23262e";

const kurz = (b) => ({ pico: "Pico", hirn: "Hirnforschung", christlich: "Bibel", buddhistisch: "Buddhismus", transhumanismus: "Transhumanismus" }[b.id] || b.person.split(" ").slice(-1)[0]);
const name = (b) => b.titel.replace(/^Der Mensch (als |im |in der |ohne )?/, "").replace(/^Die /, "").replace(/^./, (c) => c.toUpperCase());

/* ---------- Adresse: #gehlen oder #gehlen+sartre ---------- */
function ausAdresse() {
  const [a, b] = location.hash.slice(1).split("+");
  if (nachId[a]) { A = nachId[a]; dim = A.dim; }
  B = nachId[b] || null; vergleich = !!B;
}
function inAdresse() { history.replaceState(null, "", "#" + A.id + (vergleich && B ? "+" + B.id : "")); }

/* ---------- Auswahl über dem Modell: Dimensionen ---------- */
function baueDims() {
  $("dims").innerHTML = DIMENSIONEN.map((d) => `<button type="button" data-dim="${d.id}" style="--d:${d.farbe}" aria-pressed="false"><i></i>${d.name}</button>`).join("");
  $("dim-menue").innerHTML = DIMENSIONEN.map((d) => `<option value="${d.id}">${d.name}</option>`).join("");
  $("dims").addEventListener("click", (e) => { const b = e.target.closest("[data-dim]"); if (b) setzeDim(b.dataset.dim); });
  $("dim-menue").addEventListener("change", (e) => setzeDim(e.target.value));
}
function setzeDim(d) {
  dim = d;
  // Ohne Vergleich wechselt die Figur gleich zur ersten Theorie der Dimension
  if (!vergleich) { A = BILDER.find((b) => b.dim === d); }
  allesZeigen();
}

/* ---------- Auswahl unter dem Modell: Theorien der Dimension ---------- */
function baueChips() {
  $("dims").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.dim === dim)));
  $("dim-menue").value = dim;
  $("chips").innerHTML = BILDER.filter((b) => b.dim === dim).map((b) => {
    const rolle = b === A ? "A" : (vergleich && b === B ? "B" : "");
    return `<button type="button" data-id="${b.id}" aria-pressed="${!!rolle}" ${rolle ? `data-rolle="${rolle}"` : ""}>${kurz(b)}${rolle && vergleich ? `<span class="rolle">${rolle}</span>` : ""}</button>`;
  }).join("");
}
$("chips").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) waehle(b.dataset.id); });

function waehle(id) {
  const p = nachId[id];
  if (vergleich) {
    if (wartetAufB || p !== A) { if (p !== A) B = p; wartetAufB = false; }
  } else A = p;
  dim = p.dim;
  allesZeigen();
}

/* ---------- Vergleich ---------- */
$("vergleich").addEventListener("click", () => {
  vergleich = !vergleich;
  if (vergleich) { B = null; wartetAufB = true; } else { B = null; wartetAufB = false; }
  allesZeigen();
});

/* ---------- Info unter der Auswahl: These, Bild, Einordnung ---------- */
function textBlock(b, rolle) {
  const d = dimVon[b.dim];
  return `<div class="info-text" style="--d:${d.farbe}">
    <p class="kicker">${rolle ? `<span class="rolle-marke rolle-${rolle}">${rolle}</span>` : ""}${d.name} · ${b.person} · ${b.zeit}</p>
    <h2>${b.titel}</h2><p class="these">${b.these}</p></div>`;
}
function bildBlock(b) {
  return `<figure class="szene" style="--d:${dimVon[b.dim].farbe}"><div class="szene-bild" aria-hidden="true">${szene(b.id)}</div><figcaption><strong>${b.alltag[0]}.</strong> ${b.alltag[1]}</figcaption></figure>`;
}
function achsenBlock() {
  const zeilen = ACHSEN.map((a) => {
    const va = A.achsen[a.id], vb = vergleich && B ? B.achsen[a.id] : null;
    const pin = (v, r) => `<b class="pin pin-${r}" style="left:${50 + v * 25}%" title="${r}: ${v > 0 ? "+" : ""}${v}">${vergleich ? r : ""}</b>`;
    const label = `${a.name}: ${A ? kurz(A) + " " + va : ""}${vb !== null ? ", " + kurz(B) + " " + vb : ""} (von −2 ${a.minus} bis +2 ${a.plus})`;
    return `<div class="achse"><span class="a-min">${a.minus}</span><span class="a-bahn" role="img" aria-label="${label}">${[-2, -1, 0, 1, 2].map((s) => `<i style="left:${50 + s * 25}%"></i>`).join("")}${vb !== null ? pin(vb, "B") : ""}${pin(va, "A")}</span><span class="a-max">${a.plus}</span></div>`;
  }).join("");
  return `<div class="einordnung"><p class="kicker">Einordnung${vergleich && B ? ` · <span class="rolle-marke rolle-A">A</span> ${kurz(A)} <span class="rolle-marke rolle-B">B</span> ${kurz(B)}` : ""}</p>${zeilen}<p class="hinweis">Didaktische Einordnung von −2 bis +2 – zum Diskutieren, keine Messung.</p></div>`;
}
function zeigeInfo() {
  const info = $("info");
  info.classList.toggle("ist-vergleich", vergleich);
  document.documentElement.style.setProperty("--dim", dimVon[A.dim].farbe);
  if (vergleich) {
    const bTeil = B ? `<div class="info-spalte">${textBlock(B, "B")}${bildBlock(B)}</div>` : `<div class="info-spalte leer"><p>Wähle unter dem Modell das zweite Menschenbild <b>B</b>.</p></div>`;
    info.innerHTML = `<div class="info-spalte">${textBlock(A, "A")}${bildBlock(A)}</div>${bTeil}${achsenBlock()}`;
  } else {
    info.innerHTML = `${textBlock(A)}${bildBlock(A)}${achsenBlock()}`;
  }
}

/* ---------- Steckbrief: gleiche Zeilen für A und B ---------- */
function zeigeSteckbrief() {
  const spalten = vergleich && B ? [A, B] : [A];
  const zwei = spalten.length > 1;
  $("g-titel").textContent = zwei ? `${kurz(A)} und ${kurz(B)} im Vergleich` : A.titel;
  const zeile = (titel, f) => `<div class="sb-zeile"><p class="sb-name">${titel}</p>${spalten.map((b, i) => `<div class="sb-zelle" style="--d:${dimVon[b.dim].farbe}">${zwei ? `<span class="rolle-marke rolle-${i ? "B" : "A"} nur-handy">${i ? "B" : "A"}</span>` : ""}${f(b)}</div>`).join("")}</div>`;
  const kopf = zwei ? `<div class="sb-kopf"><span></span>${spalten.map((b, i) => `<div style="--d:${dimVon[b.dim].farbe}"><span class="rolle-marke rolle-${i ? "B" : "A"}">${i ? "B" : "A"}</span><b>${kurz(b)}</b></div>`).join("")}</div>` : "";
  const hatZitat = spalten.some((b) => !b.zitat[2]);
  const hatWerk = spalten.some((b) => !!b.zitat[2]);
  const zitatTitel = hatZitat && hatWerk ? "Original / Werk" : (hatWerk ? "Schlüsselbegriff / Werk" : "Im Original");
  const zitatZelle = (b) => {
    const art = b.zitat[2];
    const hatAutor = b.person.split(/,\s*/).some((teil) => b.zitat[1].includes(teil));
    const quelle = hatAutor ? b.zitat[1] : `${b.person}, ${b.zitat[1]}`;
    const marke = hatZitat && hatWerk ? `<p class="kicker">${art === "werk" ? "Werk" : art === "begriff" ? "Schlüsselbegriff" : "Zitat"}</p>` : "";
    const inhalt = art === "werk" ? `<p class="sb-formel"><em>${b.zitat[0]}</em></p>`
      : art === "begriff" ? `<p class="sb-formel">${b.zitat[0]}</p>`
      : `<blockquote>${b.zitat[0].startsWith("„") ? b.zitat[0] : `„${b.zitat[0]}“`}</blockquote>`;
    return `${marke}${inhalt}<p class="quelle">${quelle}</p>`;
  };
  $("steckbrief").className = "steckbrief" + (zwei ? " zwei" : "");
  $("steckbrief").innerHTML = kopf +
    zeile("Schlüsselbegriffe", (b) => `<dl>${b.begriffe.map(([w, e]) => `<dt>${w}</dt><dd>${e}</dd>`).join("")}</dl>`) +
    zeile(zitatTitel, zitatZelle) +
    zeile("Was folgt daraus?", (b) => `<p>${b.folgt}</p>`) +
    zeile("Kritik", (b) => `<p>${b.kritik}</p>`);
}

/* ---------- Alles aktualisieren ---------- */
function allesZeigen() {
  inAdresse();
  baueChips();
  zeigeInfo();
  zeigeSteckbrief();
  $("vergleich").setAttribute("aria-pressed", String(vergleich));
  $("vergleich-hinweis").hidden = !(vergleich && !B);
  const e = $("etikett"), eb = $("etikett-b");
  e.textContent = (vergleich ? "A · " : "") + name(A);
  e.style.setProperty("--d", dimVon[A.dim].farbe);
  if (B) { eb.textContent = "B · " + name(B); eb.style.setProperty("--d", dimVon[B.dim].farbe); }
  if (buehne) {
    buehne.zeige(A, vergleich ? B : null);
    if (!vergleich || B) { buehne.zuruecksetzen(); $("winkel").value = 20; buehne.winkel(20 * Math.PI / 180); }
  } else { e.hidden = true; eb.hidden = true; }
}

/* ---------- Ansicht ---------- */
document.querySelectorAll("[data-modus]").forEach((b) => b.addEventListener("click", () => setzeModus(b.dataset.modus)));
function setzeModus(m) {
  modus = m;
  document.querySelectorAll("[data-modus]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modus === m)));
  $("regler").hidden = m !== "figur";
  $("leiste-karte").hidden = m !== "karte";
  $("modell").classList.toggle("ist-karte", m === "karte");
  document.body.classList.toggle("ist-karte-ansicht", m === "karte");
  buehne?.setzeModus(m, achsen);
}
function baueAchswahl() {
  ["x", "y", "z"].forEach((k, i) => {
    const s = $("achse-" + k);
    s.innerHTML = ACHSEN.map((a) => `<option value="${a.id}">${a.name}</option>`).join("");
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
  $("br-situation").textContent = BRILLE.situation;
  $("br-bild").innerHTML = brillenSzene();
  $("br-wahl").innerHTML = BRILLE.sichten.map((s, i) => {
    const b = nachId[s.id];
    return `<button type="button" data-i="${i}" style="--d:${dimVon[b.dim].farbe}" aria-pressed="${i === 0}">${kurz(b)}</button>`;
  }).join("");
  const zeige = (i) => {
    const s = BRILLE.sichten[i], b = nachId[s.id];
    $("br-wahl").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.i === i)));
    $("br-titel-sicht").textContent = `${kurz(b)}: ${s.titel}`;
    $("br-erkl").textContent = s.erklaerung;
    $("br-folge").textContent = s.folge;
    $("brille").style.setProperty("--b", dimVon[b.dim].farbe);
  };
  $("br-wahl").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) zeige(+b.dataset.i); });
  zeige(0);
}

/* ---------- Definition als Dialog ---------- */
function baueDefinition() {
  const teile = [...document.querySelectorAll(".def-teil")];
  let i = 0;
  $("def-schritte").innerHTML = teile.map((t, k) => `<button type="button" data-k="${k}" aria-current="${k === 0 ? "step" : "false"}"><span>${k + 1}</span>${t.dataset.name}</button>`).join("");
  const zeige = (k) => {
    i = Math.max(0, Math.min(teile.length - 1, k));
    teile.forEach((t, n) => (t.hidden = n !== i));
    $("def-schritte").querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-current", n === i ? "step" : "false"));
    $("def-stand").textContent = `${i + 1} / ${teile.length}`;
    $("def-zurueck").disabled = i === 0;
    $("def-weiter").textContent = i === teile.length - 1 ? "Fertig" : "Weiter";
  };
  $("def-schritte").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) zeige(+b.dataset.k); });
  $("def-zurueck").addEventListener("click", () => zeige(i - 1));
  $("def-weiter").addEventListener("click", () => (i === teile.length - 1 ? $("def").close() : zeige(i + 1)));
  $("def-auf").addEventListener("click", () => { zeige(0); $("def").showModal(); });
  $("def-zu").addEventListener("click", () => $("def").close());
  $("def").addEventListener("click", (e) => { if (e.target === $("def")) $("def").close(); });
  zeige(0);
}

/* ---------- Start ---------- */
ausAdresse();
baueDims();
baueAchswahl();
baueBrille();
baueDefinition();
try {
  const { baueBuehne } = await import("./buehne.js");
  buehne = baueBuehne($("modell"), {
    etikett: $("etikett"), etikettB: $("etikett-b"), etikettHover: $("etikett-hover"),
    kurz, titelKurz: name, onPick: (id) => waehle(id),
    onWinkel: (w) => { let g = Math.round(w * 180 / Math.PI); g = ((g + 540) % 360) - 180; $("winkel").value = g; }
  });
} catch (e) { buehne = null; }
if (buehne) {
  buehne.baueKarte(BILDER, Object.fromEntries(ACHSEN.map((a) => [a.id, [a.minus, a.plus]])));
  if (buehne.pausiert) { $("pause").setAttribute("aria-pressed", "true"); $("pause").setAttribute("aria-label", "Bewegung fortsetzen"); }
} else {
  document.body.classList.add("ohne3d");
  $("kein3d").hidden = false;
}
allesZeigen();
addEventListener("hashchange", () => { const alt = location.hash; ausAdresse(); if (location.hash === alt) allesZeigen(); });

// Safari: kein Doppeltipp-Zoom (nur bei echtem Tippen < 10 px Bewegung)
{
  let t0 = 0, x0 = 0, y0 = 0;
  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (e.touches.length || !e.changedTouches.length) return;
    const ct = e.changedTouches[0];
    if (Math.hypot(ct.clientX - x0, ct.clientY - y0) >= 10) { t0 = 0; return; }
    const n = performance.now();
    const el = e.target instanceof Element ? e.target : e.target?.parentElement;
    if (el && n - t0 < 380 && !el.closest("input,textarea,select,canvas")) {
      e.preventDefault();
      (el.closest("button,a,summary,label,[role=button]") || el).click?.();
    }
    t0 = n;
  }, { passive: false });
}
