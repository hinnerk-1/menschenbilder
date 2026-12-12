// Alltagsszenen als SVG: erkennbarer Gegenstand oder Situation plus Schild.
const T = "#2a2f3a", HAUT = "#e2b48f", HAUT2 = "#b98563", PAPIER = "#fbf7f0";
const schild = (text) => {
  const w = Math.max(120, text.length * 10.5 + 36);
  return `<g transform="translate(20 304)"><rect width="${w}" height="36" rx="8" fill="${PAPIER}" stroke="${T}" stroke-width="2"/><circle cx="12" cy="18" r="3" fill="${T}"/><circle cx="${w - 12}" cy="18" r="3" fill="${T}"/><text x="${w / 2}" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="600" fill="${T}" letter-spacing=".04em">${text}</text></g>`;
};
// einfache Person: Kopf, Rumpf, Beine; f = Farbe Kleidung
const person = (x, y, s = 1, f = "#2f5d9a", haut = HAUT, extra = "") => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-16" y="40" width="12" height="58" rx="6" fill="${T}"/><rect x="4" y="40" width="12" height="58" rx="6" fill="${T}"/>
  <rect x="-24" y="-6" width="48" height="56" rx="18" fill="${f}"/>
  <circle cx="0" cy="-26" r="20" fill="${haut}"/>${extra}</g>`;
const txt = (x, y, t, s = 16, f = T, w = 600) => `<text x="${x}" y="${y}" font-family="Instrument Sans, sans-serif" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="middle">${t}</text>`;
let gradId = "h";
const himmel = (a = "#f3ead9", b = "#e6d6bc") => `<defs><linearGradient id="h-${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="360" fill="url(#h-${gradId})"/>`;
const boden = (y = 270, f = "#cdbb9c") => `<rect y="${y}" width="640" height="${360 - y}" fill="${f}"/>`;

export const SZENEN = {
  darwin: () => himmel("#dfe9f2", "#c8d9e8") + boden(286, "#d4c8b4") +
    `<g stroke="#5b7e9c" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75"><path d="M278 136 h58 q14 0 14 -12 q0 -10 -10 -10"/><path d="M268 158 h76 q16 0 16 12 q0 10 -10 10"/><path d="M286 180 h44"/></g>` +
    txt(320, 112, "Kälte · Schreck", 14, "#3b5870") +
    `<g transform="translate(160 164)"><circle r="84" fill="#eef4f9" stroke="${T}" stroke-width="2.5"/><path d="M-74 34 Q0 -6 74 34 L62 60 Q0 88 -62 60 Z" fill="#6b5240"/>` +
    [-54, -42, -30, -18, -6, 6, 18, 30, 42, 54].map((x) => { const y = 12 + (x * x) / 145; return `<line x1="${x}" y1="${y}" x2="${x * 1.18}" y2="${y - 44}" stroke="#4e3929" stroke-width="4" stroke-linecap="round"/>`; }).join("") +
    `<path d="M-64 -26 Q0 -58 64 -26" stroke="#8fb3d1" stroke-width="3" stroke-dasharray="5 5" fill="none"/></g>` +
    txt(160, 272, "Fell: Härchen halten warm", 15) +
    `<g transform="translate(480 164)"><circle r="84" fill="#eef4f9" stroke="${T}" stroke-width="2.5"/><path d="M-74 34 Q0 -6 74 34 L62 60 Q0 88 -62 60 Z" fill="${HAUT}"/>` +
    [-48, -32, -16, 0, 16, 32, 48].map((x) => { const y = 12 + (x * x) / 145; return `<circle cx="${x}" cy="${y - 1}" r="5" fill="#d39c73"/><line x1="${x}" y1="${y - 4}" x2="${x * 1.12}" y2="${y - 30}" stroke="${T}" stroke-width="2.2" stroke-linecap="round"/>`; }).join("") + `</g>` +
    txt(480, 272, "Arm: Gänsehaut", 15) +
    `<path d="M210 74 Q320 24 430 74" stroke="${T}" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>` + txt(320, 40, "gleicher Reflex", 15) + schild("GÄNSEHAUT"),
  gehlen: () => himmel("#dfe7ef", "#c8d4e0") + boden(270, "#f4f6f8") +
    `<g fill="#fff">${[...Array(30)].map((_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 53) % 250 + 10}" r="3"/>`).join("")}</g>` +
    `<g transform="translate(160 160)"><ellipse cx="0" cy="50" rx="70" ry="50" fill="#f4efe2"/><circle cx="60" cy="10" r="30" fill="#f4efe2"/><circle cx="72" cy="4" r="4" fill="${T}"/><circle cx="88" cy="14" r="5" fill="${T}"/></g>` + txt(160, 255, "Fell", 16) +
    person(430, 150, 1.15, "#b4463c", HAUT, `<rect x="-30" y="-8" width="60" height="62" rx="20" fill="#b4463c"/><rect x="-26" y="-46" width="52" height="22" rx="10" fill="#2f5d9a"/>`) +
    txt(430, 270, "Jacke, Mütze, Haus", 16) + schild("WINTERJACKE"),
  scheler: () => himmel() + boden() +
    `<g transform="translate(180 210)"><ellipse cx="0" cy="20" rx="55" ry="30" fill="#a9825a"/><circle cx="45" cy="-10" r="24" fill="#a9825a"/><ellipse cx="62" cy="-26" rx="8" ry="16" fill="#7a5a3a"/><circle cx="52" cy="-14" r="3" fill="${T}"/><rect x="-40" y="40" width="10" height="26" fill="#a9825a"/><rect x="30" y="40" width="10" height="26" fill="#a9825a"/></g>` +
    `<g transform="translate(300 205)"><rect x="-50" y="0" width="100" height="60" rx="8" fill="#fff" stroke="${T}" stroke-width="2"/><circle cx="-22" cy="30" r="14" fill="#c97a4a"/><circle cx="12" cy="30" r="14" fill="#c97a4a"/></g>` +
    person(470, 150, 1.1, "#6f8136", HAUT, `<path d="M-30 20 h-30" stroke="${HAUT}" stroke-width="10" stroke-linecap="round"/>`) +
    `<g transform="translate(470 50)"><rect x="-70" y="-24" width="140" height="44" rx="20" fill="#fff" stroke="${T}" stroke-width="2"/></g>` + txt(470, 52, "Heute nicht.", 17) + schild("FASTEN"),
  nietzsche: () => himmel("#e8eef4", "#cfd9e4") +
    `<rect x="40" y="120" width="16" height="240" fill="#7a5a3a"/><rect x="584" y="120" width="16" height="240" fill="#7a5a3a"/><path d="M48 130 Q320 160 592 130" stroke="${T}" stroke-width="3" fill="none"/>` +
    person(320, 40, 0.85, "#c08a2e", HAUT, `<path d="M-24 10 h-70 M24 10 h70" stroke="${HAUT}" stroke-width="9" stroke-linecap="round"/><rect x="-110" y="6" width="220" height="5" fill="${T}"/>`) +
    txt(110, 110, "Tier", 16) + txt(530, 110, "Übermensch", 16) + schild("SEILTÄNZER"),
  aristoteles: () => himmel() + boden() +
    `<ellipse cx="320" cy="230" rx="170" ry="40" fill="#b28a5e"/>` +
    person(170, 130, 0.9, "#2f5d9a") + person(270, 110, 0.85, "#b4463c") + person(370, 110, 0.85, "#6f8136") + person(470, 130, 0.9, "#c08a2e") +
    `<g transform="translate(320 40)"><rect x="-110" y="-22" width="220" height="40" rx="18" fill="#fff" stroke="${T}" stroke-width="2"/></g>` + txt(320, 44, "Ist diese Regel fair?", 17) + schild("KLASSENRAT"),
  kant: () => himmel("#efe7da", "#dccdb4") + boden(280) +
    `<rect x="380" y="90" width="200" height="190" fill="#e9dcc4" stroke="${T}" stroke-width="2"/><rect x="380" y="70" width="200" height="34" fill="#2f5d9a"/>` + txt(480, 94, "FUNDBÜRO", 18, "#fff", 700) +
    `<rect x="400" y="200" width="160" height="16" fill="#b28a5e"/>` +
    person(240, 140, 1.15, "#2f5d9a", HAUT, `<path d="M22 20 l70 -10" stroke="${HAUT}" stroke-width="11" stroke-linecap="round"/><rect x="80" y="-6" width="46" height="30" rx="5" fill="#7a3f2a"/>`) +
    schild("FUNDBÜRO"),
  descartes: () => himmel("#d8dde8", "#b9c2d6") + `<rect x="0" y="250" width="640" height="110" fill="#8a7a64"/>` +
    `<rect x="120" y="190" width="380" height="70" rx="14" fill="#efe6d6"/><rect x="100" y="160" width="60" height="100" rx="10" fill="#7a5a3a"/>` +
    `<circle cx="190" cy="185" r="22" fill="${HAUT}"/><rect x="210" y="180" width="250" height="40" rx="18" fill="#9fb7e6"/>` +
    `<g transform="translate(420 90)"><circle r="44" fill="#fff" stroke="${T}" stroke-width="2"/><circle cx="-50" cy="56" r="8" fill="#fff" stroke="${T}" stroke-width="2"/><circle cx="-34" cy="40" r="12" fill="#fff" stroke="${T}" stroke-width="2"/></g>` + txt(420, 88, "Träume", 15) + txt(420, 106, "ich?", 15) +
    schild("BIN DAS ICH?"),
  cassirer: () => himmel() +
    `<g transform="translate(320 170)"><rect x="-90" y="-150" width="180" height="300" rx="26" fill="${T}"/><rect x="-78" y="-128" width="156" height="250" rx="10" fill="#f6efe0"/>` +
    `<rect x="-60" y="-100" width="100" height="40" rx="14" fill="#d9e4f2"/><text x="-10" y="-74" text-anchor="middle" font-size="16" font-family="Instrument Sans" fill="${T}">Wie war's?</text>` +
    `<rect x="-30" y="-40" width="80" height="60" rx="14" fill="#2f5d9a"/><circle cx="10" cy="-10" r="22" fill="#f6c443"/><circle cx="2" cy="-16" r="3" fill="${T}"/><circle cx="18" cy="-16" r="3" fill="${T}"/><path d="M0 -4 q10 10 20 0" stroke="${T}" stroke-width="3" fill="none"/></g>` +
    schild("EMOJI"),
  platon: () => himmel("#e4e9f2", "#c9d3e4") + boden(260, "#b9c2d6") +
    `<rect x="160" y="220" width="320" height="40" rx="10" fill="#efe6d6"/><circle cx="190" cy="212" r="20" fill="${HAUT}"/><rect x="210" y="200" width="240" height="26" rx="12" fill="#c8d3ea"/>` +
    `<g opacity=".55"><circle cx="300" cy="80" r="20" fill="#fff"/><rect x="276" y="98" width="48" height="60" rx="18" fill="#fff"/></g><path d="M300 170 v24" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/>` +
    schild("NAHTODERFAHRUNG"),
  lamettrie: () => himmel() + boden() +
    `<g transform="translate(250 160)"><rect x="-40" y="-20" width="80" height="120" rx="30" fill="#6b4e9b"/><circle cy="-46" r="30" fill="${HAUT}"/><path d="M-12 -52 h8 M6 -52 h8" stroke="${T}" stroke-width="3"/><path d="M-10 -32 q10 -6 20 0" stroke="${T}" stroke-width="3" fill="none"/><path d="M-30 -90 l8 12 M0 -96 v14 M30 -90 l-8 12" stroke="#b4463c" stroke-width="4"/></g>` +
    `<g transform="translate(450 170)"><rect x="-60" y="-50" width="120" height="100" rx="14" fill="#fff" stroke="${T}" stroke-width="2"/>` + `<text y="-10" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="${T}">Schlaf</text><text y="22" text-anchor="middle" font-family="IBM Plex Mono" font-size="26" font-weight="700" fill="#b4463c">3 h 12</text></g>` +
    schild("MÜDE UND GEREIZT"),
  hirn: () => himmel("#f4efe6", "#e4dac8") + boden(280, "#cfc4b2") +
    `<g>${[0, 1, 2].map((r) => `<rect x="80" y="${80 + r * 66}" width="480" height="8" fill="#9a8a72"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${96 + i * 78}" y="${40 + r * 66}" width="56" height="40" rx="6" fill="${["#b4463c", "#2f5d9a", "#c08a2e", "#6f8136", "#2d7f7a", "#6b4e9b"][(i + r) % 6]}"/>`).join("")).join("")}</g>` +
    `<rect x="252" y="38" width="80" height="44" rx="6" fill="none" stroke="#f6c443" stroke-width="5"/>` + txt(292, 30, "Augenhöhe", 13) +
    `<g transform="translate(560 40)"><path d="M0 0 v18 M-8 6 l8 -6 8 6" stroke="${T}" stroke-width="2" fill="none"/></g>` + txt(560, 76, "♪", 22) +
    schild("SUPERMARKT"),
  freud: () => himmel("#dfe9ef", "#c4d6e2") +
    `<rect y="150" width="640" height="210" fill="#4f7fa3"/>` +
    `<path d="M260 150 L300 70 L340 110 L370 60 L400 150 Z" fill="#fff"/><path d="M200 150 L440 150 L520 300 L320 350 L130 300 Z" fill="#9ec3dc" opacity=".8"/>` +
    txt(330, 130, "bewusst", 15) + txt(325, 260, "unbewusst", 18, "#1f3c55") +
    schild("VERSPRECHER · EISBERG"),
  hobbes: () => himmel() + boden() +
    `<g transform="translate(330 200)"><circle cx="0" cy="40" r="60" fill="none" stroke="${T}" stroke-width="8"/><circle cx="160" cy="40" r="60" fill="none" stroke="${T}" stroke-width="8"/><path d="M0 40 L60 -20 H120 L160 40 M60 -20 L80 40 H0 M120 -20 l10 -20" stroke="#b4463c" stroke-width="8" fill="none"/></g>` +
    `<g transform="translate(400 210)"><rect x="-14" y="-6" width="28" height="22" rx="4" fill="#c08a2e"/><path d="M-9 -6 v-10 a9 9 0 0 1 18 0 v10" stroke="${T}" stroke-width="4" fill="none"/></g>` +
    `<rect x="120" y="60" width="16" height="210" fill="#7a7a7a"/>` +
    schild("FAHRRADSCHLOSS"),
  rousseau: () => himmel() + boden() +
    `<g transform="translate(320 160)"><rect x="-80" y="-130" width="160" height="270" rx="24" fill="${T}"/><rect x="-70" y="-112" width="140" height="232" rx="8" fill="#f6efe0"/>` +
    `<rect x="-58" y="-96" width="116" height="80" rx="6" fill="#d9c7a8"/><path d="M-40 40 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 q0 14 -20 26 q-20 -12 -20 -26z" fill="#b4463c"/><text x="20" y="60" font-family="IBM Plex Mono" font-size="18" fill="${T}">12</text>` +
    `<rect x="-58" y="80" width="116" height="10" rx="5" fill="#ccc"/></g>` +
    `<g transform="translate(500 100)"><rect x="-56" y="-22" width="112" height="44" rx="18" fill="#fff" stroke="${T}" stroke-width="2"/></g>` + txt(500, 106, "Sie: 340 ♥", 16) +
    schild("LIKES ZÄHLEN"),
  dahrendorf: () => himmel() + boden() +
    person(160, 130, 1, "#2f5d9a", HAUT, `<rect x="16" y="0" width="30" height="40" rx="4" fill="#c08a2e"/>`) + txt(160, 270, "Schülerin", 15) +
    person(320, 130, 1, "#fff", HAUT, `<rect x="-24" y="10" width="48" height="40" rx="6" fill="${T}"/><ellipse cx="40" cy="0" rx="26" ry="6" fill="#ddd"/>`) + txt(320, 270, "Kellnerin", 15) +
    person(480, 130, 1, "#b4463c", HAUT, `<rect x="20" y="0" width="34" height="30" rx="4" fill="#6b4e9b"/><path d="M37 0 v30 M20 15 h34" stroke="#f6c443" stroke-width="4"/>`) + txt(480, 270, "Enkelin", 15) +
    schild("DREI ROLLEN"),
  marx: () => himmel("#e9e4dc", "#d7cdbd") + boden(280, "#8f8f8f") +
    `<g transform="translate(300 160)"><circle cx="-40" cy="100" r="26" fill="${T}"/><circle cx="70" cy="100" r="26" fill="${T}"/><path d="M-40 100 L0 40 H60 L70 100" stroke="#2d7f7a" stroke-width="7" fill="none"/><rect x="-6" y="-20" width="70" height="56" rx="6" fill="#2d7f7a"/>` + `</g>` +
    person(310, 110, 0.9, "#2d7f7a") +
    `<g transform="translate(500 80)"><rect x="-60" y="-50" width="120" height="100" rx="14" fill="#fff" stroke="${T}" stroke-width="2"/><text y="-14" text-anchor="middle" font-family="IBM Plex Mono" font-size="14" fill="${T}">Nächste Tour</text><text y="20" text-anchor="middle" font-family="IBM Plex Mono" font-size="24" font-weight="700" fill="#b4463c">7 min</text></g>` +
    schild("LIEFERDIENST"),
  buber: () => himmel() + boden() +
    `<rect x="230" y="200" width="180" height="16" rx="8" fill="#b28a5e"/><rect x="314" y="214" width="12" height="60" fill="#7a5a3a"/>` +
    person(190, 140, 1, "#c08a2e") + person(450, 140, 1, "#2d7f7a") +
    `<g transform="translate(330 196)"><rect x="-14" y="-6" width="28" height="12" rx="3" fill="${T}"/></g>` + txt(330, 186, "weggelegt", 13) +
    `<path d="M230 90 Q320 40 410 90" stroke="#c08a2e" stroke-width="4" fill="none"/>` +
    schild("HANDY WEG"),
  pico: () => himmel() + boden() +
    `<g fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round">` +
    `<path d="M320 280 V140"/><path d="M320 150 L180 90"/><path d="M320 150 L460 90"/><path d="M320 200 L200 200"/><path d="M320 200 L450 230"/></g>` +
    `<g font-family="IBM Plex Mono" font-size="15" fill="${T}" text-anchor="middle"><text x="170" y="80">Studium</text><text x="470" y="80">Ausbildung</text><text x="170" y="196">Reise</text><text x="470" y="246">Ehrenamt</text></g>` +
    person(110, 170, 0.8, "#6b4e9b") + schild("BERUFSWAHL"),
  sartre: () => himmel() + boden() +
    person(230, 140, 1.1, "#6b4e9b", HAUT, `<path d="M-14 -18 h10 M6 -18 h10" stroke="${T}" stroke-width="3"/>`) +
    `<g transform="translate(410 90)"><rect x="-110" y="-30" width="220" height="56" rx="22" fill="#fff" stroke="${T}" stroke-width="2"/></g>` + txt(410, 96, "„Ich bin halt so.“", 18) +
    `<path d="M340 160 l120 60 M460 160 l-120 60" stroke="#b4463c" stroke-width="7" stroke-linecap="round"/>` +
    schild("ICH BIN HALT SO"),
  camus: () => himmel("#f3e6cf", "#e6cfa6") +
    `<path d="M0 360 L640 120 V360 Z" fill="#b9a07a"/>` +
    `<g transform="translate(330 205) rotate(-20)"><rect x="-20" y="-40" width="160" height="120" rx="12" fill="#fff" stroke="${T}" stroke-width="2"/><text x="60" y="-4" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="${T}">Vokabeln</text><text x="60" y="26" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="${T}">Tag 37</text></g>` +
    person(230, 190, 0.9, "#6b4e9b") + schild("JEDEN TAG VOKABELN"),
  plessner: () => himmel() + boden() +
    `<rect x="40" y="40" width="200" height="130" rx="6" fill="#fff" stroke="${T}" stroke-width="2"/>` + txt(140, 110, "Referat", 20) +
    person(300, 140, 1.05, "#6b4e9b", "#e9a08a") +
    `<g>${[0, 1, 2, 3].map((i) => `<circle cx="${430 + i * 50}" cy="230" r="18" fill="${HAUT2}"/><rect x="${410 + i * 50}" y="246" width="40" height="40" rx="12" fill="${["#2f5d9a", "#c08a2e", "#6f8136", "#b4463c"][i]}"/>`).join("")}</g>` +
    `<path d="M430 200 Q360 120 310 110" stroke="#9fb7e6" stroke-width="3" stroke-dasharray="6 6" fill="none"/>` +
    schild("BEIM REFERAT ROT"),
  bieri: () => himmel() + boden() +
    `<g transform="translate(430 160)"><rect x="-120" y="-110" width="240" height="220" rx="12" fill="#fff" stroke="${T}" stroke-width="2"/>` +
    `<text x="-100" y="-74" font-family="IBM Plex Mono" font-size="15" fill="${T}">Medizin    Kunst</text><path d="M-104 -60 h208" stroke="${T}"/>` +
    `<text x="-100" y="-30" font-family="Instrument Sans" font-size="15" fill="#6f8136">+ helfen     + frei</text><text x="-100" y="0" font-family="Instrument Sans" font-size="15" fill="#6f8136">+ sicher     + Freude</text><text x="-100" y="30" font-family="Instrument Sans" font-size="15" fill="#b4463c">− lang        − unsicher</text>` +
    `<path d="M-60 60 l14 14 28 -30" stroke="#6b4e9b" stroke-width="6" fill="none"/></g>` +
    person(180, 140, 1.05, "#6b4e9b") + schild("STUDIENWAHL"),
  christlich: () => himmel("#f2ece2", "#e2d6c3") + boden(270, "#d8ccb8") +
    `<rect x="70" y="120" width="140" height="80" rx="10" fill="#fff" stroke="${T}" stroke-width="2"/>` + txt(140, 160, "Art. 1 GG", 18) + txt(140, 184, "Würde", 15, "#6b4e9b") +
    `<rect x="300" y="180" width="140" height="70" rx="12" fill="#2d7f7a"/><circle cx="330" cy="164" r="22" fill="#e8d2c0"/><path d="M314 152 q16 -18 34 0" stroke="#fff" stroke-width="5" fill="none"/>` +
    `<circle cx="310" cy="270" r="20" fill="none" stroke="${T}" stroke-width="5"/><circle cx="430" cy="270" r="20" fill="none" stroke="${T}" stroke-width="5"/>` +
    person(500, 140, 1, "#c08a2e", HAUT, `<path d="M-22 20 l-36 30" stroke="${HAUT}" stroke-width="10" stroke-linecap="round"/>`) +
    schild("PFLEGEHEIM · WÜRDE"),
  buddhistisch: () => himmel("#eef0e6", "#d9dfcc") + boden(280, "#c9cfb4") +
    `<g transform="translate(320 200)"><ellipse cx="0" cy="60" rx="90" ry="22" fill="#2d7f7a" opacity=".5"/><path d="M-70 60 q70 -40 140 0" fill="#2d7f7a"/><rect x="-36" y="-30" width="72" height="80" rx="28" fill="#c08a2e"/><circle cy="-56" r="26" fill="${HAUT}"/><path d="M-10 -58 h8 M4 -58 h8" stroke="${T}" stroke-width="3"/></g>` +
    `<g fill="none" stroke="#2d7f7a" stroke-width="3" opacity=".6"><circle cx="320" cy="140" r="90"/><circle cx="320" cy="140" r="120"/></g>` +
    `<g transform="translate(110 100)"><rect x="-50" y="-30" width="100" height="60" rx="8" fill="#fff" stroke="${T}" stroke-width="2"/><text y="6" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="${T}">Klausur 8:00</text></g>` +
    schild("ATMEN VOR DER PRÜFUNG"),
  transhumanismus: () => himmel("#e6eef2", "#cfdde4") +
    `<g transform="translate(300 180)"><circle r="120" fill="${HAUT}"/><path d="M-40 -110 q-60 60 -30 150" stroke="#b98563" stroke-width="6" fill="none"/>` +
    `<path d="M30 -40 q40 -30 50 10 q10 40 -30 50 q-30 0 -20 -30" fill="#d9a07e" stroke="#b98563" stroke-width="4"/>` +
    `<circle cx="96" cy="-80" r="26" fill="#3ad0e0" stroke="${T}" stroke-width="3"/><path d="M80 -60 q-20 30 -10 60" stroke="${T}" stroke-width="4" fill="none"/></g>` +
    `<path d="M430 90 q30 10 40 40" stroke="#3ad0e0" stroke-width="4" fill="none"/><path d="M446 76 q44 14 58 60" stroke="#3ad0e0" stroke-width="4" fill="none"/>` +
    schild("COCHLEA-IMPLANTAT"),
  augustinus: () => himmel() + boden() +
    `<g transform="translate(220 150)"><rect x="-120" y="-90" width="240" height="180" rx="10" fill="#fff" stroke="${T}" stroke-width="2"/><circle cy="0" r="60" fill="#f6efe0" stroke="${T}" stroke-width="3"/><path d="M0 0 V-46 M0 0 L30 12" stroke="${T}" stroke-width="5" stroke-linecap="round"/></g>` +
    txt(220, 270, "12:55 … 12:56 …", 16) +
    `<g transform="translate(480 150)"><rect x="-90" y="-60" width="180" height="120" rx="12" fill="#2d7f7a"/><text y="-10" text-anchor="middle" font-family="Instrument Sans" font-size="20" font-weight="700" fill="#fff">Ferien</text><text y="24" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#fff">schon vorbei?</text></g>` +
    schild("LETZTE STUNDE"),
  rosa: () => himmel() +
    `<g transform="translate(320 180)"><rect x="-90" y="-160" width="180" height="320" rx="26" fill="${T}"/><rect x="-78" y="-140" width="156" height="270" rx="10" fill="#f6efe0"/>` +
    [0, 1, 2, 3, 4].map((i) => `<rect x="-66" y="${-128 + i * 50}" width="132" height="40" rx="8" fill="${["#b4463c", "#2f5d9a", "#c08a2e", "#2d7f7a", "#6b4e9b"][i]}" opacity=".85"/><circle cx="-48" cy="${-108 + i * 50}" r="8" fill="#fff"/>`).join("") + `</g>` +
    `<g transform="translate(520 90)"><circle r="40" fill="#fff" stroke="${T}" stroke-width="3"/><path d="M0 0 V-28 M0 0 L22 6" stroke="${T}" stroke-width="4"/></g>` + txt(520, 156, "+17 neue", 15, "#b4463c") +
    schild("PUSH-NACHRICHTEN")
};

export function szene(id) {
  const f = SZENEN[id];
  gradId = id;
  return `<svg viewBox="0 0 640 360" role="img" xmlns="http://www.w3.org/2000/svg">${f ? f() : ""}</svg>`;
}

// Brille: Klassenraum, Lena schaut beim Nachbarn ab, die Lehrerin bemerkt es
export function brillenSzene() {
  const bank = (x) => `<rect x="${x}" y="250" width="210" height="16" rx="4" fill="#b28a5e"/><rect x="${x + 12}" y="266" width="10" height="70" fill="#7a5a3a"/><rect x="${x + 188}" y="266" width="10" height="70" fill="#7a5a3a"/>`;
  return `<svg viewBox="0 0 960 400" role="img" aria-label="Klassenraum: Lena schaut in der Klausur auf das Blatt ihres Nachbarn, die Lehrerin bemerkt es." xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="kr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4ecdd"/><stop offset="1" stop-color="#e8dcc6"/></linearGradient></defs>
  <rect width="960" height="400" fill="url(#kr)"/><rect y="330" width="960" height="70" fill="#cdbb9c"/>
  <rect x="40" y="40" width="300" height="150" rx="6" fill="#2f4a3a"/><rect x="40" y="190" width="300" height="10" fill="#7a5a3a"/>
  <text x="190" y="100" text-anchor="middle" font-family="Instrument Serif, serif" font-size="34" fill="#f4ecdd">Mathe-Klausur</text>
  <text x="190" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" fill="#cfe0d4">90 min · keine Hilfsmittel</text>
  <g transform="translate(820 120) scale(1.2)">
    <rect x="-16" y="40" width="12" height="58" rx="6" fill="${T}"/><rect x="4" y="40" width="12" height="58" rx="6" fill="${T}"/>
    <rect x="-26" y="-6" width="52" height="58" rx="18" fill="#2d7f7a"/><circle cx="0" cy="-26" r="20" fill="${HAUT2}"/>
    <path d="M-26 8 l-34 -18" stroke="${HAUT2}" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g transform="translate(756 40)"><circle r="22" fill="#fff" stroke="${T}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Instrument Sans" font-size="30" font-weight="700" fill="#b4463c">!</text></g>
  ${bank(380)}${bank(600)}
  <g transform="translate(470 190)">
    <rect x="-26" y="-6" width="52" height="62" rx="18" fill="#6b4e9b"/><circle cx="0" cy="-28" r="20" fill="${HAUT}"/>
    <path d="M-20 -40 q20 -16 40 0 v14 h-40z" fill="#5a3a2a"/><circle cx="9" cy="-28" r="3" fill="${T}"/>
    <path d="M26 20 l40 34" stroke="${HAUT}" stroke-width="10" stroke-linecap="round"/>
  </g>
  <text x="470" y="370" text-anchor="middle" font-family="Instrument Sans" font-size="20" font-weight="700" fill="${T}">Lena</text>
  <g transform="translate(690 190)">
    <rect x="-26" y="-6" width="52" height="62" rx="18" fill="#c08a2e"/><circle cx="0" cy="-28" r="20" fill="${HAUT}"/>
    <path d="M-20 -40 q20 -14 40 0 v6 h-40z" fill="#2a2a2a"/>
    <path d="M-20 22 l-20 28" stroke="${HAUT}" stroke-width="10" stroke-linecap="round"/>
  </g>
  <rect x="440" y="236" width="56" height="16" rx="2" fill="#fff" stroke="${T}"/><rect x="648" y="236" width="70" height="16" rx="2" fill="#fff" stroke="${T}"/>
  <path d="M480 160 Q560 150 650 232" stroke="#b4463c" stroke-width="3" stroke-dasharray="8 7" fill="none"/>
  <text x="690" y="370" text-anchor="middle" font-family="Instrument Sans" font-size="20" font-weight="600" fill="${T}">Nachbar</text>
  <path d="M792 108 Q700 80 520 150" stroke="#2d7f7a" stroke-width="3" stroke-dasharray="3 7" fill="none"/>
</svg>`;
}
