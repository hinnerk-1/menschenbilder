// Inhalte: Dimensionen, Menschenbilder, Achsen, Brille, Übung.
// Belege und Prüfstatus der Zitate: RECHERCHE.md

export const DIMENSIONEN = [
  { id: "natur", name: "Natur & Tier", frage: "Was unterscheidet uns von Tieren?", farbe: "#6f8136" },
  { id: "vernunft", name: "Vernunft & Sprache", frage: "Was kann nur der Mensch denken und sagen?", farbe: "#2f5d9a" },
  { id: "leib", name: "Leib & Seele", frage: "Sind wir mehr als unser Körper?", farbe: "#b4463c" },
  { id: "gemeinschaft", name: "Gemeinschaft", frage: "Wie prägen uns die anderen?", farbe: "#c08a2e" },
  { id: "freiheit", name: "Freiheit & Selbst", frage: "Können wir uns selbst bestimmen?", farbe: "#6b4e9b" },
  { id: "sinn", name: "Glaube & Zeit", frage: "Wozu leben wir – und wie lange?", farbe: "#2d7f7a" }
];

export const ACHSEN = [
  { id: "freiheit", name: "Freiheit", minus: "festgelegt", plus: "frei" },
  { id: "kultur", name: "Natur – Kultur", minus: "von Natur festgelegt", plus: "durch Kultur gemacht" },
  { id: "sozial", name: "Gemeinschaft", minus: "Einzelwesen", plus: "Gemeinschaftswesen" },
  { id: "moral", name: "Von Natur …", minus: "eigennützig", plus: "gutartig" },
  { id: "geist", name: "Geist – Körper", minus: "nur Körper", plus: "eigener Geist" },
  { id: "sonder", name: "Sonderstellung", minus: "Tier unter Tieren", plus: "ganz anders als Tiere" }
];

// achsen: −2 … +2, didaktische Einordnung (RECHERCHE.md, Abschnitt 5)
export const BILDER = [
  /* ---------- Natur & Tier ---------- */
  {
    id: "darwin", dim: "natur", haltung: "stehen", person: "Charles Darwin", zeit: "1871",
    titel: "Der Mensch als Teil der Evolution",
    these: "Der Mensch ist aus tierischen Vorfahren entstanden, so wie alle Lebewesen. Zwischen Mensch und Tier gibt es keinen Sprung, sondern viele kleine Unterschiede. Auch Denken und Mitgefühl haben Vorstufen bei Tieren.",
    begriffe: [["Selektion", "Wer besser an seine Umwelt angepasst ist, hat mehr Nachkommen. So verändern sich Arten über sehr lange Zeit."], ["graduelle Differenz", "Der Unterschied zum Tier ist eine Frage des Mehr oder Weniger, keine Frage der Art."]],
    zitat: ["… the indelible stamp of his lowly origin.", "The Descent of Man, 1871, Schlusssatz"],
    kritik: "Aus der Evolution folgt keine Moral: Wer meint, der Stärkere habe deshalb Recht, begeht einen naturalistischen Fehlschluss (Sozialdarwinismus).",
    folgt: "Wir sollten den Menschen mit den Methoden der Biologie erforschen wie jedes andere Lebewesen.",
    alltag: ["Gänsehaut", "Bei Kälte stellen sich unsere Härchen auf, wie beim Fell eines Affen. Ein Überbleibsel unserer Vorfahren."],
    achsen: { moral: 0, freiheit: -1, sozial: 1, kultur: -2, geist: -2, sonder: -2 }
  },
  {
    id: "gehlen", dim: "natur", haltung: "stehen", person: "Arnold Gehlen", zeit: "1940", abi: true,
    titel: "Der Mensch als Mängelwesen",
    these: "Verglichen mit Tieren fehlt dem Menschen fast alles: Fell, Krallen, sichere Instinkte. Er überlebt nur, weil er handelt und sich Kultur schafft – Werkzeug, Kleidung, Sprache. Institutionen wie Familie, Schule oder Recht ersetzen die fehlenden Instinkte und entlasten ihn.",
    begriffe: [["Mängelwesen", "Biologisch schlecht ausgestattet: ohne Spezialorgane, ohne festen Lebensraum, lange hilflos als Kind."], ["Entlastung", "Feste Regeln und Gewohnheiten nehmen uns ab, alles jeden Tag neu entscheiden zu müssen."], ["Institution", "Eine dauerhafte, geregelte Einrichtung, z. B. Ehe, Schule, Staat."]],
    zitat: ["„Mängelwesen“ – Grundbegriff seiner Anthropologie", "Der Mensch. Seine Natur und seine Stellung in der Welt, 1940"],
    kritik: "Der Mensch ist durchaus spezialisiert – auf sein Gehirn, seine Hände, das ausdauernde Laufen. Und wer Institutionen so stark macht, lässt dem Einzelnen wenig Raum für Kritik an ihnen.",
    folgt: "Ohne stabile Einrichtungen und Regeln wäre der Mensch überfordert. Kultur ist für ihn lebensnotwendig.",
    alltag: ["Winterjacke", "Ein Eisbär hat sein Fell. Wir brauchen Jacke, Heizung und Haus, um den Winter zu überleben."],
    achsen: { moral: 0, freiheit: 0, sozial: 1, kultur: 2, geist: -1, sonder: 2 }
  },
  {
    id: "scheler", dim: "natur", haltung: "offen", person: "Max Scheler", zeit: "1928", abi: true,
    titel: "Der Mensch als weltoffenes Geistwesen",
    these: "Mit den Tieren teilt der Mensch Drang, Instinkt, Gedächtnis und praktische Intelligenz. Wesensverschieden macht ihn erst der Geist: Er ist nicht an eine Umwelt gebunden, sondern kann Abstand nehmen, Dinge sachlich betrachten und auch Nein sagen. Das nennt Scheler Weltoffenheit.",
    begriffe: [["Weltoffenheit", "Ein Tier lebt in seiner Umwelt und sieht nur, was für es wichtig ist. Der Mensch kann alles zum Gegenstand machen und darüber nachdenken."], ["anthropologische Differenz", "Der Unterschied, der den Menschen vom Tier trennt – hier: der Geist."], ["Geist", "Bei Scheler kein Gegenstand im Gehirn, sondern die Fähigkeit, sich von Trieben und Umwelt zu lösen."]],
    zitat: ["Der Mensch ist das X, das sich in unbegrenztem Maße „weltoffen“ verhalten kann.", "Die Stellung des Menschen im Kosmos, 1928"],
    kritik: "Woher kommt dieser Geist, wenn er nicht aus dem Leben stammt? Gehlen hält ihn für überflüssig. Und Tiere sind flexibler, als Scheler annahm.",
    folgt: "Der Mensch ist nicht nur Natur: Er kann seine Triebe zurückstellen und nach Werten handeln.",
    alltag: ["Fasten", "Ein hungriger Hund frisst. Ein Mensch kann trotz Hunger bewusst verzichten – aus Überzeugung."],
    achsen: { moral: 0, freiheit: 1, sozial: 0, kultur: 1, geist: 2, sonder: 2 }
  },
  {
    id: "nietzsche", dim: "natur", haltung: "balance", person: "Friedrich Nietzsche", zeit: "1883",
    titel: "Der Mensch als Übergang",
    these: "Der Mensch ist kein fertiges Wesen, sondern ein Seil zwischen Tier und Übermensch. Er ist ganz Leib, auch seine Vernunft gehört dazu. Statt fremden Werten zu folgen, soll er sich selbst überwinden und eigene Werte schaffen.",
    begriffe: [["Übermensch", "Kein Superheld, sondern ein Ziel: ein Mensch, der sich selbst Werte gibt."], ["das nicht festgestellte Tier", "Der Mensch hat keine feste Natur, die ihm sagt, wie er leben soll."]],
    zitat: ["Der Mensch ist ein Seil, geknüpft zwischen Thier und Übermensch …", "Also sprach Zarathustra, Vorrede 4, 1883"],
    kritik: "Wer bestimmt, was „Selbstüberwindung“ ist? Der Gedanke wurde später missbraucht, um Menschen abzuwerten, die als schwach galten.",
    folgt: "Niemand nimmt dir ab, deinem Leben selbst einen Sinn und Wert zu geben.",
    alltag: ["Seiltänzer", "Ein Schritt nach dem anderen über den Abgrund: Zurück geht es nicht, Stehenbleiben auch nicht."],
    achsen: { moral: 0, freiheit: 1, sozial: -2, kultur: 0, geist: -1, sonder: 0 }
  },

  /* ---------- Vernunft & Sprache ---------- */
  {
    id: "aristoteles", dim: "vernunft", haltung: "sprechen", person: "Aristoteles", zeit: "4. Jh. v. Chr.",
    titel: "Der Mensch als vernünftiges Gemeinschaftswesen",
    these: "Nur der Mensch hat den Logos, also Sprache und Vernunft. Damit kann er mit anderen beraten, was nützlich, gerecht und ungerecht ist. Deshalb lebt er von Natur aus in einer Gemeinschaft und entfaltet sich erst dort ganz.",
    begriffe: [["zoon politikon", "Gemeinschaftswesen: Der Mensch braucht die Polis, die politische Gemeinschaft."], ["zoon logon echon", "Lebewesen, das Sprache und Vernunft hat."]],
    zitat: ["Der Mensch ist von Natur ein staatenbildendes Lebewesen.", "Politik I 2, 1253a"],
    kritik: "Zur Polis gehörten nur freie Männer – Frauen und Sklaven nicht. Und auch Tiere kommunizieren und leben in Gruppen.",
    folgt: "Ein gutes Leben gelingt nur gemeinsam. Wer mitredet und mitentscheidet, verwirklicht sein Menschsein.",
    alltag: ["Klassenrat", "Gemeinsam beraten, welche Regel fair ist – genau das hielt Aristoteles für typisch menschlich."],
    achsen: { moral: 1, freiheit: 1, sozial: 2, kultur: 0, geist: 1, sonder: 2 }
  },
  {
    id: "kant", dim: "vernunft", haltung: "aufrecht", person: "Immanuel Kant", zeit: "1785",
    titel: "Der Mensch als Vernunftwesen mit Würde",
    these: "Als Naturwesen unterliegt der Mensch Ursachen wie alles andere. Als Vernunftwesen kann er sich aber selbst ein Gesetz geben und danach handeln. Darum hat er keinen Preis, sondern Würde, und darf nie bloß als Mittel benutzt werden.",
    begriffe: [["Autonomie", "Selbstgesetzgebung: aus eigener Einsicht das Richtige tun, nicht aus Zwang oder Lust."], ["Würde", "Ein Wert, der sich nicht verrechnen oder ersetzen lässt."]],
    zitat: ["Im Reiche der Zwecke hat alles entweder einen Preis, oder eine Würde.", "Grundlegung zur Metaphysik der Sitten, 1785"],
    kritik: "Was ist mit Menschen, die (noch) nicht vernünftig urteilen können, etwa Babys? Und Gefühle spielen bei Kant kaum eine Rolle.",
    folgt: "Jeder Mensch ist ein Zweck an sich. Daraus folgt der erste Satz des Grundgesetzes.",
    alltag: ["Fundbüro", "Niemand sieht zu, und trotzdem gibst du die Geldbörse ab. Du folgst einem Gesetz in dir."],
    achsen: { moral: 0, freiheit: 2, sozial: 1, kultur: 1, geist: 1, sonder: 2 }
  },
  {
    id: "descartes", dim: "vernunft", haltung: "denker", person: "René Descartes", zeit: "1637",
    titel: "Der Mensch als denkendes Ding",
    these: "An allem kann ich zweifeln, nur nicht daran, dass ich gerade zweifle, also denke. Ich bin vor allem ein denkendes Ding. Der Körper dagegen ist Materie und funktioniert wie eine Maschine. Geist und Körper sind zwei verschiedene Substanzen.",
    begriffe: [["Substanzdualismus", "Es gibt zwei grundverschiedene Arten von Wirklichkeit: Denkendes (res cogitans) und Ausgedehntes (res extensa)."], ["cogito", "„Ich denke, also bin ich.“ Der sichere Ausgangspunkt allen Wissens."]],
    zitat: ["Je pense, donc je suis.", "Discours de la méthode, 1637, Teil IV"],
    kritik: "Wie soll etwas Unkörperliches den Körper bewegen? (Elisabeth von der Pfalz). Gilbert Ryle spottete über das „Gespenst in der Maschine“.",
    folgt: "Das eigentliche Ich ist der Geist. Tiere ohne Geist hielt Descartes für Automaten.",
    alltag: ["Bin das ich?", "Im Traum wirkt alles echt. Sicher ist nur: Ich denke gerade darüber nach."],
    achsen: { moral: 0, freiheit: 1, sozial: -1, kultur: 0, geist: 2, sonder: 2 }
  },
  {
    id: "cassirer", dim: "vernunft", haltung: "offen", person: "Ernst Cassirer", zeit: "1944",
    titel: "Der Mensch als Symbolwesen",
    these: "Der Mensch lebt nicht nur in der physischen Welt, sondern in einer Welt aus Zeichen: Sprache, Mythos, Kunst, Religion und Wissenschaft. Zwischen Reiz und Antwort schiebt er Symbole. Statt animal rationale nennt Cassirer ihn animal symbolicum.",
    begriffe: [["Symbol", "Ein Zeichen, das für etwas anderes steht und Bedeutung trägt – ein Wort, eine Zahl, ein Bild."], ["animal symbolicum", "Das Lebewesen, das sich die Welt über Symbole erschließt."]],
    zitat: ["animal symbolicum", "An Essay on Man, 1944"],
    kritik: "Auch Tiere nutzen Zeichen (Warnrufe, Bienentanz). Der Unterschied liegt vielleicht eher in der Grammatik als im Zeichen selbst.",
    folgt: "Wer den Menschen verstehen will, muss seine Sprachen, Bilder und Geschichten verstehen.",
    alltag: ["Emoji", "Ein gelbes Gesicht auf dem Display – und alle wissen, wie du dich fühlst."],
    achsen: { moral: 0, freiheit: 1, sozial: 1, kultur: 2, geist: 1, sonder: 2 }
  },

  /* ---------- Leib & Seele ---------- */
  {
    id: "platon", dim: "leib", haltung: "liegen", person: "Platon", zeit: "4. Jh. v. Chr.",
    titel: "Die Seele im Körper",
    these: "Die Seele ist unsterblich und das Eigentliche am Menschen. Der Körper ist nur ihr vorübergehendes Gefäß, manchmal sogar ein Gefängnis. Der Tod ist die Trennung der Seele vom Körper.",
    begriffe: [["Seele", "Bei Platon das Unsterbliche, das denkt und erkennt."], ["Leib-Seele-Dualismus", "Körper und Seele sind zwei verschiedene Dinge."]],
    zitat: ["Der Tod ist die Trennung der Seele vom Leib.", "Phaidon 64c, sinngemäß"],
    kritik: "Für eine Seele ohne Körper gibt es keinen Beleg. Und wer den Körper abwertet, nimmt Gesundheit, Sinnlichkeit und Gefühle nicht ernst.",
    folgt: "Wichtiger als der Körper ist es, für die Seele zu sorgen – durch Erkenntnis und Tugend.",
    alltag: ["Nahtoderfahrung", "Manche berichten, sie hätten sich von oben gesehen. Für viele ein Hinweis auf eine Seele."],
    achsen: { moral: 0, freiheit: 1, sozial: 0, kultur: 0, geist: 2, sonder: 2 }
  },
  {
    id: "lamettrie", dim: "leib", haltung: "stehen", person: "Julien Offray de La Mettrie", zeit: "1747",
    titel: "Der Mensch als Maschine",
    these: "Der Mensch ist eine sehr komplizierte Maschine. Was wir Seele nennen, ist eine Tätigkeit des Körpers, vor allem des Gehirns. Wird der Körper krank, leidet auch das Denken – das zeigt, dass beides eins ist.",
    begriffe: [["Materialismus", "Alles, was es gibt, ist Materie. Auch das Denken."], ["Monismus", "Es gibt nur eine Substanz, nicht zwei."]],
    zitat: ["L’Homme machine", "Titel seiner Schrift, 1747"],
    kritik: "Warum fühlt sich etwas überhaupt irgendwie an? Das Erleben von innen bleibt in der Maschine unerklärt.",
    folgt: "Wer den Menschen verstehen will, muss seinen Körper erforschen – wie ein Uhrmacher sein Uhrwerk.",
    alltag: ["Müde und gereizt", "Wer nicht geschlafen hat, denkt schlechter und ist schneller wütend. Körper und Geist hängen zusammen."],
    achsen: { moral: 0, freiheit: -2, sozial: 0, kultur: -2, geist: -2, sonder: -1 }
  },
  {
    id: "hirn", dim: "leib", haltung: "stehen", person: "Wolf Singer, Gerhard Roth", zeit: "seit 2000",
    titel: "Der Mensch als Gehirn",
    these: "Hinter jeder Entscheidung stehen Vorgänge im Gehirn, die nach Naturgesetzen ablaufen. In Experimenten zeigt sich Hirnaktivität schon, bevor wir uns bewusst entscheiden. Der freie Wille ist deshalb vielleicht nur ein Gefühl, das sich nachträglich einstellt.",
    begriffe: [["Determinismus", "Alles, was geschieht, ist durch vorherige Ursachen festgelegt."], ["Bereitschaftspotenzial", "Messbare Hirnaktivität vor einer Bewegung (Libet-Experiment, 1983)."]],
    zitat: ["Verschaltungen legen uns fest: Wir sollten aufhören, von Freiheit zu sprechen.", "Singer, FAZ 2004 (Titel)"],
    kritik: "Im Experiment ging es nur um ein beliebiges Fingerheben, nicht um echte Entscheidungen. Neuere Studien deuten das Signal anders. Gründe sind keine Ursachen wie Nervenströme (Bieri).",
    folgt: "Strafe wäre dann keine Vergeltung für Schuld, sondern nur Schutz der Gesellschaft und Therapie.",
    alltag: ["Supermarkt", "Musik, Duft und Platz im Regal beeinflussen, was du kaufst – oft, ohne dass du es merkst."],
    achsen: { moral: 0, freiheit: -2, sozial: 0, kultur: -2, geist: -2, sonder: -1 }
  },
  {
    id: "freud", dim: "leib", haltung: "stehen", person: "Sigmund Freud", zeit: "1923",
    titel: "Der Mensch als triebbestimmtes Wesen",
    these: "Das meiste in unserer Seele ist unbewusst – wie ein Eisberg, von dem nur die Spitze aus dem Wasser ragt. Das Es will Triebe befriedigen, das Über-Ich hält Verbote dagegen, das Ich muss zwischen beiden und der Wirklichkeit vermitteln.",
    begriffe: [["Es – Ich – Über-Ich", "Instanzenmodell: Triebe, vermittelndes Selbst, verinnerlichte Normen (Gewissen)."], ["Abwehrmechanismus", "Unbewusster Schutz vor unangenehmen Gefühlen, z. B. Verdrängung oder Ausreden (Rationalisierung)."]],
    zitat: ["Wo Es war, soll Ich werden.", "Neue Folge der Vorlesungen, 1933"],
    kritik: "Viele Annahmen lassen sich nicht überprüfen oder widerlegen (Popper). Adler sah statt Sexualtrieb das Streben nach Geltung im Vordergrund.",
    folgt: "Wir sind nicht ganz Herr im eigenen Haus. Wer sich besser versteht, kann bewusster handeln.",
    alltag: ["Versprecher", "„Ich eröffne die Sitzung“ – und es kommt „schließe“ heraus. Für Freud verrät das einen geheimen Wunsch."],
    achsen: { moral: -1, freiheit: -1, sozial: 0, kultur: -1, geist: -1, sonder: 0 }
  },

  /* ---------- Gemeinschaft ---------- */
  {
    id: "hobbes", dim: "gemeinschaft", haltung: "abwehr", person: "Thomas Hobbes", zeit: "1651",
    titel: "Der Mensch als Konkurrent",
    these: "Ohne Staat würde jeder nur an sich denken, misstrauen und um Macht kämpfen: ein Krieg aller gegen alle. Aus Angst und Vernunft schließen die Menschen einen Vertrag und übertragen die Macht einem starken Herrscher, dem Leviathan.",
    begriffe: [["Naturzustand", "Gedankenexperiment: Wie lebten Menschen ohne Staat und Gesetz?"], ["Gesellschaftsvertrag", "Menschen geben freiwillig Freiheit ab, um Sicherheit zu bekommen."]],
    zitat: ["homo homini lupus – der Mensch ist dem Menschen ein Wolf.", "De Cive, 1642, Widmung"],
    kritik: "Hobbes schrieb im Bürgerkrieg und übertrug dessen Chaos auf „die Natur“. Menschen kooperieren auch ohne Staat. Sein Bild rechtfertigt eine sehr mächtige Regierung.",
    folgt: "Ohne Polizei und Gesetze gibt es keine Sicherheit. Ordnung geht vor Freiheit.",
    alltag: ["Fahrradschloss", "Du schließt dein Rad ab, auch wenn du den anderen nichts Böses unterstellst."],
    achsen: { moral: -2, freiheit: -1, sozial: -1, kultur: -1, geist: -2, sonder: 1 }
  },
  {
    id: "rousseau", dim: "gemeinschaft", haltung: "sitzen", person: "Jean-Jacques Rousseau", zeit: "1755",
    titel: "Der Mensch als ursprünglich friedliches Wesen",
    these: "Im Naturzustand lebt der Mensch friedlich, genügsam und mit Mitleid für andere. Erst Eigentum und Vergleich mit anderen machen ihn eitel, neidisch und ungleich. Typisch menschlich ist die Fähigkeit, sich zu vervollkommnen – oder zu verderben.",
    begriffe: [["perfectibilité", "Die Fähigkeit, sich zu entwickeln und zu verändern, im Guten wie im Schlechten."], ["amour-propre", "Eigenliebe, die aus dem Vergleich mit anderen entsteht."]],
    zitat: ["Tout est bien sortant des mains de l’Auteur des choses …", "Émile, 1762, erster Satz"],
    kritik: "Den friedlichen Naturzustand hat es so nie gegeben. Auch Jäger und Sammler kannten Gewalt.",
    folgt: "Nicht der Mensch ist schlecht, sondern die Verhältnisse. Also müssen wir die Gesellschaft gerechter machen.",
    alltag: ["Likes zählen", "Erst der Vergleich mit anderen macht unzufrieden – Rousseau nannte das amour-propre."],
    achsen: { moral: 1, freiheit: 1, sozial: -1, kultur: 1, geist: 1, sonder: 1 }
  },
  {
    id: "dahrendorf", dim: "gemeinschaft", haltung: "stehen", person: "Ralf Dahrendorf", zeit: "1958",
    titel: "Der Mensch als Rollenträger",
    these: "In der Gesellschaft ist jeder Mensch Träger vieler Rollen: Schülerin, Tochter, Kellnerin, Torwartin. An jede Rolle knüpfen andere Erwartungen, und wer sie verletzt, wird bestraft. Diese „ärgerliche Tatsache der Gesellschaft“ kann niemand abschütteln.",
    begriffe: [["homo sociologicus", "Der Mensch, wie die Soziologie ihn sieht: als Bündel sozialer Rollen."], ["Muss-, Soll-, Kann-Erwartung", "Abgestuft verbindliche Erwartungen – von Gesetz über Sitte bis Gewohnheit."], ["Rollenkonflikt", "Zwei Rollen verlangen Unvereinbares zur selben Zeit."]],
    zitat: ["die ärgerliche Tatsache der Gesellschaft", "Homo Sociologicus, 1958"],
    kritik: "Geht der Mensch ganz in Rollen auf? Dahrendorf selbst sagt nein: Es bleibt ein freier Rest, der Rollen gestalten oder ablehnen kann.",
    folgt: "Wer verstehen will, warum jemand handelt, muss fragen, welche Rolle er gerade spielt.",
    alltag: ["Drei Rollen an einem Abend", "Lernen für die Klausur, kellnern im Café, dann noch zum Geburtstag der Oma."],
    achsen: { moral: 0, freiheit: -1, sozial: 2, kultur: 1, geist: 0, sonder: 0 }
  },
  {
    id: "marx", dim: "gemeinschaft", haltung: "stehen", person: "Karl Marx", zeit: "1844",
    titel: "Der Mensch als arbeitendes Gattungswesen",
    these: "Der Mensch verwirklicht sich, indem er arbeitet und die Natur gestaltet. Was er ist, hängt von den gesellschaftlichen Verhältnissen ab, in denen er lebt. Im Kapitalismus wird die Arbeit ihm fremd: Das Produkt gehört ihm nicht, die Tätigkeit macht keinen Sinn.",
    begriffe: [["Gattungswesen", "Der Mensch als Teil der Menschheit, der durch freie, bewusste Arbeit sein Wesen zeigt."], ["Entfremdung", "Man erkennt sich in seiner Arbeit, im Produkt und in den Mitmenschen nicht mehr wieder."]],
    zitat: ["… das ensemble der gesellschaftlichen Verhältnisse.", "6. These über Feuerbach, 1845"],
    kritik: "Der Mensch wird stark auf Wirtschaft und Arbeit reduziert. Die Staaten, die sich auf Marx beriefen, unterdrückten die Freiheit.",
    folgt: "Wer den Menschen ändern will, muss die Verhältnisse ändern, unter denen er arbeitet und lebt.",
    alltag: ["Lieferdienst", "Im Takt der App Essen ausfahren, das man selbst nie isst – Marx würde von Entfremdung sprechen."],
    achsen: { moral: 1, freiheit: 0, sozial: 2, kultur: 2, geist: -2, sonder: 1 }
  },
  {
    id: "buber", dim: "gemeinschaft", haltung: "sprechen", person: "Martin Buber", zeit: "1923",
    titel: "Der Mensch als Wesen der Begegnung",
    these: "Der Mensch wird erst im Gegenüber zum Ich. Es gibt zwei Haltungen: Ich–Es, wenn ich etwas benutze oder beobachte, und Ich–Du, wenn ich einem anderen ganz begegne. Das wirkliche Leben ist Begegnung.",
    begriffe: [["Ich–Du", "Echte, gegenseitige Begegnung ohne Zweck."], ["Ich–Es", "Den anderen als Gegenstand sehen, den man kennt oder benutzt."]],
    zitat: ["Der Mensch wird am Du zum Ich.", "Ich und Du, 1923"],
    kritik: "Die Ich–Du-Begegnung ist schwer zu beschreiben und kaum zu prüfen. Und sie lässt sich nicht erzwingen.",
    folgt: "Behandle Menschen nicht als Mittel oder Daten – sprich mit ihnen.",
    alltag: ["Handy weg", "Wer beim Gespräch aufs Display schaut, sieht ein Es. Wer zuhört, begegnet einem Du."],
    achsen: { moral: 1, freiheit: 1, sozial: 2, kultur: 1, geist: 1, sonder: 1 }
  },

  /* ---------- Freiheit & Selbst ---------- */
  {
    id: "pico", dim: "freiheit", haltung: "offen", person: "Giovanni Pico della Mirandola", zeit: "1486",
    titel: "Der Mensch als sein eigener Bildhauer",
    these: "Gott hat allen Wesen einen festen Platz gegeben, nur dem Menschen nicht. Er kann selbst wählen, ob er zum Tier herabsinkt oder zum Göttlichen aufsteigt. Gerade darin liegt seine Würde.",
    begriffe: [["dignitas hominis", "Die Würde des Menschen – bei Pico seine Freiheit, sich selbst zu formen."], ["Selbstbestimmung", "Man ist nicht festgelegt, sondern gestaltet sich."]],
    zitat: ["Weder himmlisch noch irdisch, weder sterblich noch unsterblich haben wir dich geschaffen.", "Rede über die Würde des Menschen, 1486"],
    kritik: "Pico überschätzt die Freiheit: Herkunft, Geld und Körper setzen Grenzen. Und seine Begründung setzt Gott voraus.",
    folgt: "Niemand ist festgelegt. Jeder kann sein Leben selbst gestalten – und ist dafür verantwortlich.",
    alltag: ["Berufswahl", "Nach dem Abitur stehen viele Wege offen. Pico hätte gesagt: Du bist dein eigener Bildhauer."],
    achsen: { moral: 0, freiheit: 2, sozial: -1, kultur: 2, geist: 1, sonder: 2 }
  },
  {
    id: "sartre", dim: "freiheit", haltung: "gehen", person: "Jean-Paul Sartre", zeit: "1946", abi: true,
    titel: "Der Mensch als Entwurf",
    these: "Es gibt keine vorgegebene menschliche Natur. Der Mensch existiert zuerst und bestimmt erst durch sein Handeln, wer er ist. Er ist zur Freiheit verurteilt und trägt die volle Verantwortung – auch dafür, welches Bild vom Menschen er durch seine Wahl entwirft.",
    begriffe: [["Existenz vor Essenz", "Erst bin ich da (Existenz), dann mache ich mich zu etwas (Wesen, Essenz). Bei einem Messer ist es umgekehrt: Sein Zweck steht vorher fest."], ["Entwurf", "Der Mensch wirft sich auf die Zukunft hin, er plant und wählt sich."], ["Unaufrichtigkeit", "Sich hinter Ausreden verstecken: „Ich bin halt so.“"]],
    zitat: ["Der Mensch ist nichts anderes als das, wozu er sich macht.", "Der Existentialismus ist ein Humanismus, 1946"],
    kritik: "Sartre unterschätzt, wie sehr Körper, Herkunft und Gesellschaft uns prägen (Gehlen, Hirnforschung, Beauvoir: die Situation).",
    folgt: "Es gibt keine Ausrede. Wer handelt, entscheidet über sich selbst und darüber, wie Menschen sein sollen.",
    alltag: ["„Ich bin halt so“", "Für Sartre eine Ausrede: Du bist nicht so, du machst dich so – jeden Tag neu."],
    achsen: { moral: 0, freiheit: 2, sozial: -1, kultur: 2, geist: 1, sonder: 2 }
  },
  {
    id: "camus", dim: "freiheit", haltung: "schieben", person: "Albert Camus", zeit: "1942",
    titel: "Der Mensch im Absurden",
    these: "Der Mensch fragt nach Sinn, aber die Welt schweigt. Aus diesem Widerspruch entsteht das Absurde. Camus’ Antwort ist weder Flucht noch Verzweiflung, sondern Auflehnung: Wie Sisyphos seinen Stein rollt, kann der Mensch das sinnlose Tun bejahen.",
    begriffe: [["das Absurde", "Der Zusammenstoß zwischen unserer Suche nach Sinn und einer Welt, die keinen liefert."], ["Revolte", "Trotzig weiterleben und handeln, obwohl kein höherer Sinn garantiert ist."]],
    zitat: ["Wir müssen uns Sisyphos als einen glücklichen Menschen vorstellen.", "Der Mythos des Sisyphos, 1942"],
    kritik: "Woher nimmt die Revolte ihre Kraft, wenn alles sinnlos ist? Religiöse Menschen sehen in der Welt durchaus einen Sinn.",
    folgt: "Sinn wird nicht gefunden, sondern im Tun gelebt.",
    alltag: ["Jeden Tag Vokabeln", "Am nächsten Morgen ist die Hälfte vergessen – und man fängt wieder an."],
    achsen: { moral: 0, freiheit: 2, sozial: 0, kultur: 1, geist: 0, sonder: 1 }
  },
  {
    id: "plessner", dim: "freiheit", haltung: "stehen", person: "Helmuth Plessner", zeit: "1928",
    titel: "Der Mensch als exzentrisches Wesen",
    these: "Ein Tier lebt aus seiner Mitte heraus. Der Mensch lebt auch aus seiner Mitte, kann aber zugleich Abstand nehmen und sich von außen sehen. Er ist sein Leib und hat einen Körper. Weil nichts fertig ist, muss er sein Leben erst führen.",
    begriffe: [["exzentrische Positionalität", "In sich stehen und sich zugleich von außen betrachten können."], ["Leib sein – Körper haben", "Ich bin mein Leib (ich spüre), und ich habe einen Körper (den ich pflegen, zeigen, trainieren kann)."], ["natürliche Künstlichkeit", "Es ist die Natur des Menschen, sich Kultur zu schaffen."]],
    zitat: ["„exzentrische Positionalität“", "Die Stufen des Organischen und der Mensch, 1928"],
    kritik: "Die Begriffe sind schwer zugänglich und lassen sich empirisch kaum prüfen.",
    folgt: "Der Mensch muss sich zu sich selbst verhalten – das macht ihn frei und unsicher zugleich.",
    alltag: ["Beim Referat rot werden", "Du sprichst und siehst dich gleichzeitig mit den Augen der Klasse."],
    achsen: { moral: 0, freiheit: 1, sozial: 1, kultur: 2, geist: 0, sonder: 2 }
  },
  {
    id: "bieri", dim: "freiheit", haltung: "denker", person: "Peter Bieri", zeit: "2001",
    titel: "Der Mensch als bedingt frei",
    these: "Freiheit heißt nicht, dass ein Wille aus dem Nichts entsteht. Frei ist, wer aus eigenen Gründen handelt, die er überlegt und sich angeeignet hat – auch wenn sein Wille Ursachen hat. Freiheit und Determinismus schließen sich deshalb nicht aus.",
    begriffe: [["Kompatibilismus", "Freiheit und Determinismus sind vereinbar."], ["Handlungsfreiheit – Willensfreiheit", "Tun können, was man will – und wollen können, was man nach Überlegung für richtig hält."]],
    zitat: ["Das Handwerk der Freiheit", "Titel seines Buches, 2001"],
    kritik: "Für Indeterministen ist das zu wenig: Wenn alles festgelegt ist, hätte ich nie anders handeln können.",
    folgt: "Verantwortung bleibt sinnvoll: Wir können Gründe abwägen und uns von ihnen bewegen lassen.",
    alltag: ["Studienwahl", "Du hast Vorlieben und Prägungen – und wägst trotzdem ab. Die Entscheidung ist deine."],
    achsen: { moral: 0, freiheit: 0, sozial: 0, kultur: 0, geist: -1, sonder: 0 }
  },

  /* ---------- Glaube & Zeit ---------- */
  {
    id: "christlich", dim: "sinn", haltung: "offen", person: "Bibel, Genesis 1", zeit: "Judentum und Christentum",
    titel: "Der Mensch als Ebenbild Gottes",
    these: "Der Mensch ist Geschöpf Gottes und zugleich sein Ebenbild. Daraus folgt eine Würde, die niemand verdienen oder verlieren kann. Der Mensch ist frei, aber fehlbar, und auf Vergebung angewiesen. Er soll die Schöpfung bewahren.",
    begriffe: [["imago Dei", "Ebenbildlichkeit: Jeder Mensch spiegelt etwas von Gott."], ["Sünde und Gnade", "Der Mensch verfehlt das Gute, kann aber Vergebung und Neuanfang erfahren."]],
    zitat: ["Gott erschuf den Menschen als sein Bild …", "Genesis 1,27"],
    kritik: "Eine religiöse Begründung teilen nicht alle in einem weltanschaulich neutralen Staat. „Macht euch die Erde untertan“ wurde als Freibrief zur Naturausbeutung gelesen.",
    folgt: "Kein Mensch ist wertlos – auch nicht Kranke, Alte oder Straftäter.",
    alltag: ["Pflegeheim", "Auch wer nichts mehr leisten kann, hat dieselbe Würde wie alle anderen."],
    achsen: { moral: 0, freiheit: 1, sozial: 1, kultur: 0, geist: 2, sonder: 2 }
  },
  {
    id: "buddhistisch", dim: "sinn", haltung: "meditieren", person: "Siddhartha Gautama (Buddha)", zeit: "5. Jh. v. Chr.",
    titel: "Der Mensch ohne festes Selbst",
    these: "Alles Leben ist von Leiden geprägt, das aus Gier und Anhaften entsteht. Ein festes, unveränderliches Ich gibt es nicht: Der Mensch ist ein Strom von Körper, Gefühl und Bewusstsein. Wer das erkennt und den achtfachen Pfad geht, kann frei vom Leiden werden.",
    begriffe: [["Anatta", "Nicht-Selbst: Es gibt keinen ewigen Kern im Menschen."], ["Karma und Samsara", "Taten haben Folgen; der Kreislauf der Wiedergeburten."], ["Vier edle Wahrheiten", "Leiden, seine Ursache, sein Ende und der Weg dorthin."]],
    zitat: ["Alle Gebilde sind vergänglich.", "Dhammapada 277"],
    kritik: "Wer ist frei vom Leiden, wenn es kein Selbst gibt? Und wer Wünsche ganz aufgibt, gibt vielleicht auch Engagement auf.",
    folgt: "Weniger Anhaften heißt weniger Leiden. Mitgefühl gilt allen Lebewesen.",
    alltag: ["Atemübung vor der Prüfung", "Gedanken kommen und gehen – man muss sich nicht an jeden klammern."],
    achsen: { moral: 1, freiheit: 1, sozial: 1, kultur: 0, geist: 0, sonder: -1 }
  },
  {
    id: "transhumanismus", dim: "sinn", haltung: "aufrecht", person: "Julian Huxley, Nick Bostrom", zeit: "seit 1957",
    titel: "Der Mensch als Auslaufmodell?",
    these: "Der heutige Mensch ist nur eine Zwischenstufe. Mit Technik sollen Krankheit, Alter und die Grenzen des Denkens überwunden werden: Prothesen, Gentechnik, Implantate, vielleicht ein Hochladen des Geistes. Kritiker fürchten, dass dabei verloren geht, was Menschsein ausmacht.",
    begriffe: [["Enhancement", "Verbesserung gesunder Menschen über das Normale hinaus."], ["Posthumanismus", "Kritik an der Sonderstellung des Menschen: Er ist Teil eines Netzes mit Tieren, Maschinen, Umwelt."]],
    zitat: ["man remaining man, but transcending himself", "Huxley, Transhumanism, 1957"],
    kritik: "Wer kann sich Verbesserung leisten? Habermas warnt: Wer genetisch „gemacht“ wird, ist weniger Autor seines Lebens.",
    folgt: "Der Körper ist veränderbar, die Grenze zwischen Mensch und Maschine verschwimmt.",
    alltag: ["Cochlea-Implantat", "Ein Chip lässt gehörlose Menschen hören. Wo endet Heilung, wo beginnt Verbesserung?"],
    achsen: { moral: 0, freiheit: 1, sozial: -1, kultur: 2, geist: -2, sonder: -1 }
  },
  {
    id: "augustinus", dim: "sinn", haltung: "denker", person: "Augustinus", zeit: "um 400",
    titel: "Der Mensch als zeitliches Wesen",
    these: "Was ist Zeit? Vergangenheit gibt es nur noch als Erinnerung, Zukunft nur als Erwartung, Gegenwart nur als Aufmerksamkeit. Zeit existiert also im Geist des Menschen. Er erlebt sein Leben als ausgedehnten, endlichen Weg.",
    begriffe: [["Zeitlichkeit", "Der Mensch weiß, dass er endlich ist, und lebt zwischen Erinnern und Erwarten."], ["distentio animi", "Ausdehnung der Seele: Zeit als Spannweite des Bewusstseins."]],
    zitat: ["Wenn mich niemand danach fragt, weiß ich es …", "Bekenntnisse XI, 14"],
    kritik: "Die Physik misst Zeit auch ohne Menschen. Augustinus beschreibt eher das Erleben als die Zeit selbst.",
    folgt: "Wer weiß, dass seine Zeit begrenzt ist, fragt, wie er sie nutzen will.",
    alltag: ["Die letzte Stunde vor den Ferien", "Sie dauert ewig – die Ferien vergehen im Flug. Erlebte Zeit ist nicht Uhrzeit."],
    achsen: { moral: 0, freiheit: 1, sozial: 0, kultur: 0, geist: 2, sonder: 2 }
  },
  {
    id: "rosa", dim: "sinn", haltung: "gehen", person: "Hartmut Rosa", zeit: "2005",
    titel: "Der Mensch in der Beschleunigung",
    these: "Technik, Wirtschaft und Lebenstempo beschleunigen sich immer weiter. Obwohl wir Zeit sparen, haben wir immer weniger davon. Der Mensch gerät in einen Steigerungszwang und verliert die Beziehung zur Welt, die Rosa Resonanz nennt.",
    begriffe: [["Beschleunigung", "Mehr Ereignisse pro Zeiteinheit – in Technik, Gesellschaft und Alltag."], ["Resonanz", "Eine lebendige Beziehung, in der uns etwas berührt und wir antworten."]],
    zitat: ["Beschleunigung", "Titel seiner Studie, 2005"],
    kritik: "Nicht alles wird schneller; manches bleibt erstaunlich stabil. Und viele genießen Tempo und Abwechslung.",
    folgt: "Gutes Leben heißt nicht mehr und schneller, sondern Beziehungen, in denen etwas zurückklingt.",
    alltag: ["Push-Nachrichten", "Jede Minute meldet sich das Handy. Die Zeit wird voll – und trotzdem knapp."],
    achsen: { moral: 0, freiheit: -1, sozial: 1, kultur: 2, geist: 0, sonder: 0 }
  }
];

// Die Brille: eine Situation, sechs Menschenbilder
export const BRILLE = {
  situation: "Lena schreibt in der Mathe-Klausur vom Nachbarn ab. Die Lehrerin bemerkt es.",
  sichten: [
    { id: "hobbes", erklaerung: "Jeder sucht seinen Vorteil. Ohne Kontrolle hätte Lena es immer wieder getan.", folge: "Strenge Aufsicht und klare Strafe – sonst machen es bald alle." },
    { id: "rousseau", erklaerung: "Der Druck durch Noten und Vergleich hat Lena dazu gebracht. Von sich aus wäre sie ehrlich.", folge: "Weniger Konkurrenz, mehr Lernen ohne Notendruck." },
    { id: "hirn", erklaerung: "Stress und Angst haben im Gehirn eine Kurzschlussreaktion ausgelöst.", folge: "Nicht bestrafen, sondern verstehen und künftig Stress verringern." },
    { id: "sartre", erklaerung: "Lena hat sich entschieden. „Ich hatte keine Wahl“ wäre eine Ausrede.", folge: "Sie muss die Verantwortung übernehmen und für sich klären, wer sie sein will." },
    { id: "dahrendorf", erklaerung: "Die Rolle „gute Schülerin“ und die Erwartungen der Eltern standen gegen die Muss-Erwartung „nicht täuschen“.", folge: "Die Sanktion (Note 6) sichert die Regel. Im Gespräch kann man den Rollenkonflikt klären." },
    { id: "kant", erklaerung: "Lena hat gegen eine Regel gehandelt, die nicht alle befolgen könnten, ohne dass Prüfungen sinnlos würden.", folge: "Sie ist verantwortlich, weil sie vernünftig urteilen kann – und verdient zugleich Achtung als Person." }
  ]
};

// Übung: Aussage → passendes Menschenbild
export const UEBUNG = [
  { satz: "Ohne Polizei würde jeder nur an sich denken.", richtig: "hobbes" },
  { satz: "Wir brauchen Kleidung, Häuser und Regeln, weil uns die Natur nicht ausgestattet hat.", richtig: "gehlen" },
  { satz: "Ein Hund sieht im Ball nur ein Spielzeug. Ich kann fragen, woraus der Ball besteht.", richtig: "scheler" },
  { satz: "„Ich bin halt so“ ist keine Entschuldigung. Du machst dich selbst zu dem, was du bist.", richtig: "sartre" },
  { satz: "Was ich will, entscheidet mein Gehirn, bevor ich es merke.", richtig: "hirn" },
  { satz: "Vieles, was wir tun, steuern Wünsche, die uns gar nicht bewusst sind.", richtig: "freud" },
  { satz: "Als Schülerin, Tochter und Kellnerin erfülle ich jeden Tag andere Erwartungen.", richtig: "dahrendorf" },
  { satz: "Jeder Mensch hat einen Wert, der sich nicht verrechnen lässt – weil er vernünftig ist.", richtig: "kant" },
  { satz: "Ich bin vor allem ein denkendes Ding; mein Körper ist nur Materie.", richtig: "descartes" },
  { satz: "Mensch und Schimpanse haben gemeinsame Vorfahren.", richtig: "darwin" },
  { satz: "Ich sehe mich beim Reden selbst von außen – und werde rot.", richtig: "plessner" },
  { satz: "Ich bin frei, wenn ich aus Gründen handle, die ich wirklich zu meinen gemacht habe.", richtig: "bieri" },
  { satz: "Erst der Vergleich mit anderen macht uns neidisch und unzufrieden.", richtig: "rousseau" },
  { satz: "Mit einem Implantat könnte ich bald besser sehen als jeder Mensch.", richtig: "transhumanismus" }
];
