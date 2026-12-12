# Auftrag und Stand

**Auftrag (12.12.2026):** Lernmodell zur Anthropologie für Werte und Normen, Jahrgang 12 (KC Niedersachsen 2018, Rahmenthema 3), nach den Designvorgaben der NW-Modelle. Ohne Stolpersteine, mit Erklärungen zum Begriff Menschenbild und zu den einzelnen Theorien. Grundlage: Kolleg Werte und Normen Q-Phase, Pflichtmodul „Spezifische Dimensionen des Menschseins“ und die drei Wahlmodule; Abitur 2028 (WM 3: Scheler, Gehlen, Sartre).

## Stand: erster Entwurf (12.12.2026)

- 27 Menschenbilder in sechs Dimensionen, je mit eigener Haltung und Requisite der Gliederpuppe (three.js), Etikett, These, Alltagsszene, Begriffen, Zitat, Folgen, Kritik, Achsenwerten.
- Landkarte: alle Positionen als kleine Figuren in einem Raum aus drei wählbaren Achsen, antippbar.
- Abschnitt „Was ist ein Menschenbild?“ mit Brille (eine Situation, sechs Sichtweisen).
- Geprüft: headless Chrome 1280 × 800, 1180 × 820, 820 × 1180, 390 × 844, ohne Konsolenfehler, ohne waagerechte Überbreite.

## Umbau & Erweiterungen (12.12.2026)

- **Umbau:** Gleicher Ausgangspunkt der Figuren, Vergleich A/B mit geteilter Bühne und doppelten Achsenmarken, Landkarte mit Symbolen, Auswahl über und unter dem Modell, Definition als Dialog hinter dem Titel, Brille mit Fall im Fokus, Text-Auswahlknöpfen und zwei Gläsern (ohne Symbole auf Theorie-Knöpfen), sticky Steckbrief-Kopfzeile, bündige Info-Karten. Übung und Abiturhinweise entfernt.
- **Bewegung & Favicon:** Jede Figur hat eine eigene, deutlich sichtbare Animation samt bewegten Nebenfiguren und Requisiten; eigenes PNG-Favicon im Browser-Tab.
- **Prüfbericht-Überarbeitung:** Fachliche Präzisierungen in `daten.js` und `seite.js` (Achsenpol „durch Kultur / selbst gemacht“, übersetztes Rousseau-Zitat mit Originalhinweis, bereinigte Autorenangaben, saubere Kennzeichnung von Schlüsselbegriffen/Werken statt Scheinzitaten, Detailkorrekturen bei Nietzsche, Kant, Dahrendorf, Scheler und Judentum/Christentum, passendes Gänsehaut-SVG bei Darwin); 3D-Landkarte mit direkten Kurznamen-Etiketten und Hover-Hinweis; Vergleichsmodus-Fixes (eindeutige SVG-Gradient-IDs, freie vertikale Kameraneigung ohne Zurückspringen); WCAG-AA-Kontraste für alle Dimensionsfarben, Screenreader-/ARIA-Korrekturen, beruhigter statischer Atelier-Hintergrund, Touch-Scroll/Mobil-Zoom, GPU-`.dispose()` und bedarfsgesteuerte Render-Schleife (`IntersectionObserver` / Pause).

## Offen

- Zitate mit Prüfstatus [ungeprüft]/[Standardstelle] am Original nachschlagen (RECHERCHE.md).
- Achsenwerte sind didaktische Einordnung – mit der Lerngruppe diskutierbar machen.
- Test auf echten Geräten (iPad, iPhone), Bildschirmleser.
- Weitere Positionen denkbar: Beauvoir, Tomasello, Behaviorismus, Islam, Hinduismus, Humanismus.

## Browser-Icon

Der Seitentitel im Browser-Tab hat ein eigenes PNG-Favicon. Das Icon wurde bei 16 Pixeln visuell geprüft. Der relative Pfad und die PNG-Datei wurden im lokalen Stand geprüft.
