# Giga-Prompt: AutoWeb.pro „Ultra“
Stand 04.12.2026 · Arbeitsauftrag an Claude für die nächste Fassung · Vorschau: https://claude.ai/artifact/VxK2iVpTSvw3WPXY1c3onw

## 1 Ziel in einem Satz
AutoWeb.pro soll wirken wie der Webauftritt eines großen, seriösen Technologiehauses, das zufällig in einer Märchenwelt über den Wolken wohnt: in 3 Sekunden klar, was es kauft, und danach eine Welt, die man erkunden will.

## 2 Für wen
Inhaber lokaler Betriebe (Gastro, Handwerk, Friseur, Praxis, Fahrschule, Hotel, Handel, Dienstleister), oft am Handy, wenig Zeit, wollen: „Was kostet es, was bekomme ich, kann ich denen trauen?“

## 3 Leitregeln (nicht verhandelbar)
1. Erst Klarheit, dann Zauber. Erster Bildschirm: Angebot, Preis-Anker, echte Referenz, ein Hauptknopf.
2. Nichts erfinden: keine ausgedachten Kunden, Bewertungen, Zahlen. Konzeptwelten als Konzept markieren. Preise „vorläufig“, bis Deniz sie freigibt.
3. Flüssig vor prächtig: 60 fps auf einem normalen Laptop. Keine Live-Unschärfe hinter bewegten Ebenen, keine SVG-Filter in Animationen, Effekte nur per transform/opacity.
4. Alles bedienbar ohne Maus, ohne JavaScript lesbar, mit „Bewegung reduzieren“ ruhig.
5. Nichts live deployen ohne Deniz’ OK. autoweb.pro bleibt unberührt, bis er es sagt.

## 4 Marke und Gestaltung
- Stimmung: Nachthimmel, Gold, Mondlicht. Edel, ruhig, präzise – nicht verspielt-kitschig.
- Schrift: Hanken Grotesk für Text und Bedienung (sachlich, modern), Instrument Serif für große Aussagen (elegant), Cinzel nur für die Wortmarke „AUTOWEB.PRO“.
- Farben: Nachtblau #0B0F2E als Fläche, Gold #E9C97E als Akzent, Elfenbein #F4ECDA als Text. Kein Lila-Verlauf als Fläche.
- Knöpfe: eckiger (Radius 10 px), 48 px hoch, klare Hierarchie: 1 goldener Hauptknopf pro Ansicht, sonst Umriss-Knöpfe. Pfeil-Icon im Hauptknopf, das beim Darüberfahren nach rechts gleitet.
- Layout: Text links ausgerichtet in den Panels, Zahlen groß, Linien statt Kästen, viel Luft.

## 5 Aufbau der Seite
0. Kopfzeile: Wortmarke · Leistungen · Referenzen · Preise · Kontakt · [Projekt anfragen]. Beim Scrollen Glasleiste.
1. Startbild: Angebot + 2 Wege + Vertrauensleiste. Das Tor in der Mitte ist das Portal zu AUTO DS.
2–9. Welten (Fabrik, Stadt, Bahnhof, Kundenwelt, Observatorium, Atelier, Schaltzentrale, Preismarkt), je ein Panel + interaktive Demo.
10. Projekt-Portal: Konfigurator → Zusammenfassung (Vorschau: kein Versand). Später echter, getrennt geprüfter Anfrageweg mit Bestätigung.
11. Tor zu AUTO DS.
- Begehbare Inseln (#insel-websites, #insel-buchungen, #insel-kundenportale): Innenansicht, leuchtende Punkte, Detailkarten, teilbare Links.

## 6 Die AUTO-DS-Welt hinter dem Portal (neu)
- Auslöser: Klick auf das leuchtende Portal im Tor (oder „Tor zu AUTO DS“, oder Link #auto-ds).
- Übergang: Kamera fliegt ins Portal (Zoom + Lichtblitz), Schriftzug „AUTO DS“, dann öffnet sich eine eigene Welt: Sternentor-Ring im Hintergrund, davor ein 3D-Karussell aller AUTO-DS-Bausteine.
- Karussell: 18 Karten im Kreis (AutoWeb.pro + 17 Konzeptwelten). Drehen per Ziehen, Mausrad, Pfeiltasten, Pfeil-Knöpfen. Die vordere Karte ist groß und scharf, hintere kleiner und dunkler.
- Karte: Name, Kategorie, ein Satz Beschreibung, Status („Heute verfügbar“ nur für AutoWeb.pro, sonst „Konzept – in Planung“). Klick auf AutoWeb.pro = zurück durchs Portal auf die Hauptinsel.
- Teilbarer Link je Karte (#auto-ds-core usw.), Esc / Zurück schließt.
- Beschreibungen sind Entwürfe von Claude und müssen von Deniz geprüft werden.

## 7 Details, die man nebenbei entdeckt
Lichtfunken auf Wegen, Sternschnuppen, Fensterlicht, Glühwürmchen, Goldstaub am Zeiger, Himmel nach Tageszeit, Begrüßung nach Uhrzeit, 5 Geheimnisse (Mond 3×, Konami-Code, „geil“ tippen, Wanderer, Kompass doppelklicken).

## 8 Technik
- Statisches HTML/CSS/JS ohne Framework (läuft als Cloudflare Worker „autods-art“). Kein React-Umbau, damit Deploy und Ladezeit gleich bleiben.
- Schriften lokal (woff2). Bilder WebP, Handy-Varianten *-m.webp, nur passende Variante vorladen.
- Hash-Routen nur in der Form #name (Artifact-kompatibel).

## 9 Offene Punkte für Deniz
- Freigabe Preise (499/799/1.299 €, Pflege 19 €/Monat).
- Texte der 17 Konzeptwelten prüfen.
- Ziel des Portals: eigene AUTO-DS-Seite (Link?) oder Welt auf dieser Seite.
- Alte Leistungsseiten (/website/ usw.) wiederherstellen? Quelle fehlt im ZIP.
- Echter Anfrageweg (Formular-Versand) für den Livegang.
