# AutoWeb.pro v7 – Gesamtkonzept „Die Welt über den Wolken“
Stand 04.12.2026 · Vorschau autods-art.schillerdeniz.workers.dev · autoweb.pro bleibt unberührt

## 1 Leitidee
AUTO DS ist ein Archipel über den Wolken. **AutoWeb.pro ist die Hauptinsel, auf der Websites gebaut werden.**
Um das große Tor (Monument) schweben acht Werkstatt-Inseln, je eine für einen Baustein der Online-Präsenz.
Hinter dem Tor liegt die Schaltzentrale. Am Rand führt ein Sternentor hinaus in das AUTO-DS-Archipel
(die übrigen Bausteine aus Konzept 3–5). Man **reist durch Klicken**: Jede Insel ist anklickbar, die Kamera
fliegt hin, zoomt hinein, und die Insel öffnet sich als eigene, dichte Szene mit weiteren klickbaren Details.

## 2 Weltkarte und Hierarchie (3 Ebenen)
```
Ebene 0  AutoWeb.pro – Hauptinsel (Basis: Konzeptbild 1 von Deniz)
 ├─ Websites ................ Atelier der Websites (Design, Stil, Schrift, Farben)       [Welt 7 Atelier]
 ├─ Website-Erstellung ...... Website-Fabrik (Skizze → Seite, Maschinen)                 [Welt 2 Fabrik]
 ├─ Online-Präsenz .......... Such-Observatorium (Google, lokales SEO, Analyse)          [Welt 6 Observatorium]
 ├─ Buchungen ............... Buchungsbahnhof (Termine, Erinnerungen, Kalender)          [Welt 4 Bahnhof]
 ├─ Funnels ................. Trichter-Markt (Besucher → Anfrage → Kunde, Preise)        [Welt 9 Preismarkt]
 ├─ Lead-Formulare .......... Projekt-Portal (Konfigurator → Projektanfrage)             [Welt 10 Portal]
 ├─ Lokale Firmenseiten ..... Digitale Stadt (8 Branchenhäuser, Beispielkonzepte)        [Welt 3 Stadt]
 ├─ Kundenportale ........... Kundenwelt (Portal, Chatbot, Dokumente)                    [Welt 5 Kundenwelt]
 ├─ Das Tor (Monument) ...... Schaltzentrale im Kuppelsaal (Dashboard, real vs. Konzept)  [Welt 8 Schaltzentrale]
 └─ Sternentor .............. AUTO-DS-Archipel (Basis: Konzeptbild 5)                    [Welt 11 Gateway]
        ├─ AutoWeb.pro → zurück zur Hauptinsel (verfügbar)
        └─ 17 Konzeptwelten (AUTO LIFE OS, CONTROL, GROW, STORE, INDUSTRY, ENTERPRISE, TRUST, PROTOCOL,
           RESEARCH, ECONOMY, BPO, NETWORK, REALITY, ACADEMY, VENTURES, CORE, AUTOMATION) → Zoom + Karte „Konzeptwelt“
Ebene 1  Insel-Innenwelt: eigenes dichtes Gemälde je Insel, 3–6 klickbare Objekte
Ebene 2  Objekt-Nahaufnahme: Kamera zoomt auf das Objekt im selben Gemälde, Detailkarte mit Inhalt/Demo
```
Welt 1 „Eingang“ = Ebene 0 selbst (Intro-Flug durch Wolken auf das Tor).

## 3 Navigationsmodell
- **Klick auf Insel** → Kamera-Flug: 1) Plaketten/Hotspots der alten Ansicht treten gestaffelt zurück (40 ms Versatz),
  2) Kamera zoomt mit expo-in-out (1,1 s) auf die Insel, Tiefenunschärfe wächst am Rand, 3) Überblendung in die
  Innenwelt, die leicht vergrößert und unscharf startet und scharf „landet“ (power3-out, 0,9 s),
  4) Hotspots der neuen Ansicht erscheinen gestaffelt von nah nach fern.
- **Zurück**: Zurück-Knopf, Esc, Browser-Zurück, Breadcrumb („AUTO DS › AutoWeb.pro › Buchungen › Uhrenturm“).
  Rückflug = umgekehrte Bewegung (rauszoomen auf die Insel-Position in der Elternansicht).
- **URL je Ansicht** (#/buchungen/uhrenturm) – teilbar, Browser-Verlauf funktioniert.
- **Schnellwahl**: untere Leiste mit Inseln (Icon-Chips), Weltkarte-Dialog mit allen Ansichten.
- **Scrollen** nur als ruhige Kamera auf Ebene 0: leichtes Hineinschweben Richtung Tor; Scrollen am Ende = „Durchs Tor“.
  In Innenwelten scrollt nur das Info-Panel. Keine Scroll-Parallaxe, bei der sich alles gleich bewegt.
- **Tastatur**: alle Hotspots sind Buttons in Lesereihenfolge, Enter zoomt, Esc zurück.

## 4 Inhalte und Mikro-Interaktionen je Insel (Ebene 1 → Ebene 2)
| Insel | Szene | Klickbare Objekte (Ebene 2) | Demo/Inhalt |
|---|---|---|---|
| Websites (Atelier) | Glasatelier, Staffeleien mit Website-Entwürfen, Farbwasserfälle | Staffelei, Farbpalette, Schriftsetzerei, Logo-Werkbank | Designrichtungen live umschalten |
| Website-Erstellung (Fabrik) | Messing-Fabrik, Fließbänder mit Browserfenstern | Zeichentisch (Skizze), Montagestraße (Entwicklung), Server-Kessel (Hosting), Sonderwerkstatt | „Maschine starten“: Skizze → Seite |
| Online-Präsenz (Observatorium) | Sternwarte, Karten, Fernrohre | Großes Teleskop, Kartentisch, Sternkarte (Statistik), Uhrwerk (Technik) | Teleskop-Blick: Beispiel-Suchergebnis |
| Buchungen (Bahnhof) | Bahnhofshalle, Uhrenturm, Abfahrtstafel, Zug | Uhrenturm, Abfahrtstafel, Fahrkartenschalter, Zug | Ticket-Demo (Tag/Uhrzeit) |
| Funnels (Trichter-Markt) | Großer goldener Trichter, Marktstände | Trichter (Ablauf), 4 Marktstände (Pakete) | Preise vorläufig |
| Lead-Formulare (Portal) | Architekten-Werkstatt, Baupläne | Zeichentisch | Konfigurator → Zusammenfassung |
| Lokale Firmenseiten (Stadt) | Dichte Stadt mit 8 Branchenhäusern | 8 Häuser | Beispielkonzept je Branche + echte Referenzen |
| Kundenportale (Kundenwelt) | Postturm, Briefe, Roboter-Butler | Butler (Chatbot), Postfach (Anfragen), Archiv (Dokumente), Portaltor (Kundenkonto) | Chatbot-Demo |
| Tor (Schaltzentrale) | Kuppelsaal mit Leitstand | Leitstand, Bildschirmwand | Dashboard: „Heute schon“ vs „Konzept“ |
| Sternentor (Archipel) | Konzeptbild 5 | 18 Inseln | Konzeptwelt-Karten |

## 5 Bewegungs- und Effektsprache
- **Kamera**: Tiefen-Parallaxe aus Tiefenkarte (WebGL): nahe Ebenen bewegen sich stärker als ferne → echtes Hineinfliegen.
  Leerlauf: sehr langsames „Atmen“ der Kamera (14 s Periode), Maus verschiebt Blickwinkel weich (Feder, 0,06).
- **Kurven**: expo-in-out für Flüge, power3-out für Landungen, back-out (leicht) für Plaketten.
- **Staffelung**: nichts startet gleichzeitig. Hotspots 40–70 ms versetzt, Wolken mit 5 verschiedenen Geschwindigkeiten,
  Ballons/Wal mit eigenen Zyklen (23 s, 31 s, 47 s), Lichtpartikel je Pfad mit eigener Geschwindigkeit.
- **Leben**: Lichtpartikel fließen über Brücken/Lichtwege, Wasserfälle funkeln (fallende Partikel), Glühwürmchen,
  Plaketten-Glühen pulsiert versetzt, Hover = Anheben + Leuchten (+ Ton, falls Klang an).
- **Tiefenschärfe**: beim Zoom wird der Rand unscharf (Shader-Unschärfe nach Tiefe und Abstand zur Mitte).
- **Klang** (optional, nur nach Klick): Klangteppich, Hover-Ton, Flug-Rauschen.

## 6 Technik
- Vanilla JS, eigener kleiner WebGL-Renderer (1 Shader: Farbbild + Tiefenkarte, Kamera, Parallaxe, Unschärfe, Überblendung).
- Fallback ohne WebGL: gleiches Bild als <img>, Kamera per CSS-Transform. Ohne JS / Reduced Motion: Textfassung mit allen Inhalten.
- Bilder: Gemälde 2560 px (Desktop, WebP) / 1280 px (Handy), Tiefenkarte 1024 px. Laden erst bei Bedarf, Nachbarn vorladen.
- Handy: Bild füllt die Höhe, Wischen schwenkt seitlich, Hotspots bleiben groß genug (≥ 44 px), weniger Partikel.

## 7 Regeln
Keine erfundenen Referenzen, Bewertungen, Zahlen. Preise „vorläufig“. Konzeptwelten klar markiert. Kein „AutoLegal“.
Impressum/Datenschutz → autoweb.pro. noindex + Vorschau-Banner. Higgsfield: 0 Credits, nicht genutzt.
