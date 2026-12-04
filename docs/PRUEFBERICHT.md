# AutoWeb.pro – Vorschau: Prüfbericht

Stand 04.12.2026 · Branch `claude/affectionate-einstein-embakw` · Katalog `2026.12.0-entwurf`

Diese Vorschau ist privat. Nichts davon ist auf autoweb.pro, an DNS oder in der Produktion geändert.

## Was umgesetzt ist

- **Atmosphärischer Eingang** mit der bestehenden Bildwelt aus der Premium-Vorschau: Sternenhimmel, schwebendes Tor, Wolken, Navy/Gold, Cinzel und Alegreya. Alle Schriften und Bilder liegen im Repo, es gibt keine externen Anfragen.
- **Direktwege sind immer sichtbar:** Kopfleiste mit Leistungen, Branchen, Vision und „Projekt starten“. Auf dem Handy gibt es zusätzlich eine feste Leiste unten (Start, Leistungen, Branchen, Projekt).
- **Kundenweg in vier Schritten:**
  1. Bedarf wählen: Website, Büroarbeit automatisieren oder Datenarbeit abgeben.
  2. Branche wählen.
  3. Paket Klein, Mittel oder Groß wählen, dazu optionale Extras.
  4. Entwurf ansehen, dann lokal speichern, kopieren oder als Textdatei laden.
- **Katalog `catalog/catalog.json`** ist die einzige Quelle für Bausteine, Status, Pakete, Branchen, Muster, BPO und Roadmap. Er ist versioniert und hat ein Änderungsprotokoll.
- **Statusregeln:**
  - Buchbar ist nur, was den Status „Verfügbar“ hat.
  - Bausteine mit Status „Pilot“, „In Entwicklung“ oder „Auf Anfrage“ lassen sich nur vormerken, zum Beispiel der KI-Telefonassistent oder DRIVE OS. Sie stehen im Entwurf getrennt als „nicht Teil des Angebots“.
  - Bausteine mit Status „Vision“ sind nicht wählbar.
- **Branchen:**
  - Fahrschule: Pilot mit DRIVE OS.
  - Gastronomie: Vorlage in zwei Varianten, mit oder ohne Bestellmodul.
  - Friseur & Beauty: Vorlage.
  - Jede Branche hat drei konkrete Arbeitsabläufe. Bei jedem Ablauf steht, welches Muster er in anderen Branchen wiederverwendet. Eine Tabelle zeigt die gemeinsamen Bausteine.
- **Datenarbeit (BPO)** ist ein eigenes Angebot ohne Paket und mit dem Status „Auf Anfrage“. Der Ablauf ist beschrieben: Prüfung, AV-Vertrag, Probe, danach Preis.
- **Die Vision** (AUTO-DS-Plattform und fünf weitere Branchen) steht getrennt auf einer eigenen Seite. Dort ist nichts wählbar.
- **Bewusst weggelassen:** Preise, Referenznamen, Zeitersparnis, künstliche Verfügbarkeit, Formular-Versand, Tracker, Cookies.

## Geprüft (`tests/e2e.js`, Playwright)

- Desktop mit 1440 px Breite, per Maus: Start → Branchen → Fahrschule → Paket → Entwurf. Danach speichern, kopieren und herunterladen, neu laden und den Entwurf wiederherstellen. Zusätzlich geprüft: der Weg für Datenarbeit und die Vision-Seite.
- Handy mit 360 px Breite, nur per Tastatur und mit reduzierter Bewegung: Start → Branchen → Gastronomie (mit Bestellmodul) → Paket Groß → Extra wählen → Entwurf → speichern.
- Weitere Prüfungen:
  - Kein waagerechtes Scrollen.
  - Die Handy-Leiste ist sichtbar, und „Projekt starten“ liegt im ersten Bildschirm.
  - Nach jedem Seitenwechsel springt der Fokus auf die Überschrift.
  - Animationen sind bei reduzierter Bewegung aus.
  - Keine JS-Fehler und keine Anfragen an fremde Server.
- Ergebnis: alle Prüfungen bestanden.

Lokal starten: `python3 -m http.server 8765`, dann `http://localhost:8765` öffnen. Tests: `node tests/e2e.js`.

## Was für Live fehlt

1. **Preisliste beschließen.** Auf autoweb.pro und in früheren Vorschauen stehen widersprüchliche Preise (zum Beispiel 499 €/500 € Einstieg, 19 €/99 € Pflege). Danach wird `preise.status` auf `bestaetigt` gesetzt und die Preise werden eingetragen.
2. **Den Status jedes Bausteins bestätigen**, vor allem Online-Bestellung, Google-Profil, lokale SEO und Pflege. Heute stützt er sich auf das Gesamtkonzept und die Live-Seite.
3. **Echter Versand des Entwurfs**, zum Beispiel per Formular an info@autoweb.pro. Dafür braucht es Datenschutzerklärung, Spam-Schutz und Einwilligungstext.
4. **Impressum und Datenschutz** einbinden.
5. **Referenzen** nur mit schriftlicher Zustimmung der Betriebe zeigen.
6. **Hosting und Deployment**, getrennt von dieser Vorschau, mit eigener Freigabe.

## Eine Entscheidung für Deniz

**Welche Preise gelten?** Gemeint ist eine verbindliche Liste für Klein, Mittel, Groß und die Pflege. Erst danach kann der Entwurf in ein Angebot münden.
