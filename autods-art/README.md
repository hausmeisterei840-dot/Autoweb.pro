# AUTO DS – künstlerische Startseite (Vorschau, Scroll-Story)
Stand 3.12.2026. Vorschau: https://autods-art.schillerdeniz.workers.dev (Worker "autods-art", noindex per Meta + X-Robots-Tag, Vorschau-Banner)
autoweb.pro wird NICHT angefasst.

- Quelle: site/ (statisch, eigenes Scroll-Script js/story.js ohne Fremdbibliothek, css/story.css, css/nojs.css)
- Ablauf: Kopf voller Gedanken -> Funke vom Mond (Digital-Check) -> Intent, Compile (Module), Execute (Ring/Prozesse),
  Prove (Häkchen), Learn (Kreislauf) -> ruhiger Kopf mit lebender Ulm-Welt (Video) -> Schritte, Referenzen, Kontakt
- Kapitelgrenzen: Array B in story.js; Module = ANG/MK; Gedanken-Zuordnung = data-m in index.html
- Bilder: src/ (GenerateImage-Originale), tools/up.py (Real-ESRGAN x4, CPU), tools/assets2.py (Freisteller, Maske, Größen)
- Video: src/world-loop.mp4 (eingebauter Videogenerator, Start=Endbild) -> site/img/world-960.mp4 / world-640.mp4 (Handy), Poster world-poster.webp
- Deploy: python3 tools/build_deploy.py -> tools/deploy-next.js (nur neue Dateien) per Cloudflare-Connector execute; deploy.js = Vollpaket
- worker.js: Header (noindex, CSP inkl. media-src), Range-Requests (206) für MP4 (Safari)
- Alte Weltversion: site-v1-welt/, screens-v1-welt/, tools/deploy-v1-welt.js
- Screens: screens/live-{desktop-1440,mobile-390}-pXX.png (XX = Scroll-Fortschritt in %), *-reduced-* = prefers-reduced-motion
- Prüfung: python3 shot2.py <url> <tag> [positionen]

## Unterseiten (Stand 03.12.2026)
- Generiert mit `python3 tools/build_pages.py` (Inhalte nur aus autoweb.pro-Kopie / Inventar). Seiten: /website/ /grow/ /ai/ /automatisierung/ /security/ /os/ /digital-check/ /referenzen/ /kontakt/ /ueberblick/
- Styles: site/css/sub.css, Script: site/js/sub.js (Menü, Hero-Chips, Formular-Vorschau)
- Deploy: `python3 tools/build_deploy.py` → Cloudflare execute mit tools/deploy-next.js (nur neue Hashes)
- Tests: shot2.py (Story), shot3.py (Unterseiten), Lighthouse-JSONs in lh/

## v3 – Neuaufbau „Premium-Tech“ (Stand 03.12.2026, ersetzt Scroll-Story)
- Vorherige Version gesichert: `site-v2-gedanken/` (Deploy-Paket: `tools/deploy-v2-gedanken.js`), davor `site-v1-welt/`.
- Generator: `python3 tools/build_v3.py` (alle 11 Seiten). Styles `site/css/v3.css`, Script `site/js/v3.js` (+ `js/js.js` für die .js-Klasse, da CSP keine Inline-Skripte erlaubt).
- Schrift: Geist / Geist Mono (OFL), lokal als woff2-Subset in `site/fonts/`.
- Akzent Indigo #5B5BF0 (aus den Logo-Entwürfen), dunkle Fläche #0A0A0B.
- Tests: `python3 shot4.py <url> <tag> [pfade]` → screens/<tag>-*.png (inkl. Konsolenfehler und scrollWidth), Lighthouse-JSONs in lh/v3-*.
- Deploy wie gehabt: `python3 tools/build_deploy.py` → Cloudflare execute mit tools/deploy-next.js.

## v5 – Orchestrierer + Kameraflug (2026-12-04)
- Basis v3 (Backup site-v3-tech/), v4-Entwurf (bunt) abgelegt in drafts/site-v4-bunt-entwurf/.
- Generator: tools/build_v5.py (patcht build_v3.py, exec tools/v5_fly.py) → site/. CSS css/v5.css, JS js/v5.js.
- Startseite: Scroll-Kameraflug (CSS 3D) Chef-Monitor (47 Aufgaben, 98 %, Beispielwerte) → Orchestrierer (Zielbild) → 10 Bausteine; Szenen-Navigation 01–04; Reduced-Motion/No-JS = statische Fassung.
- Demo #orchestrierer: 10 Schalter (role=switch, aria-checked), Notaus, Protokoll, aria-live. Nur AutoWebPro/AutomaticPro = verfügbar, Rest Konzept.
- Deploy: python3 tools/build_deploy.py → Cloudflare execute deploy-next.js (Kopien: deploy-v5-orch.js, deploy-v5b-css.js).
- Higgsfield: 0 Credits.

## v6 – Märchenwelt über den Wolken (2026-12-04, ersetzt v5)
- Backup v5: `site-v5-orchestrator/`. Arbeitsordner v6: `site6/` (wird nach `site/` kopiert, `site/` = Deploy-Quelle).
- Generator: `python3 tools/build_v6.py` → site6/index.html (+ alte Unterseiten als Weiterleitung auf Weltanker, 404.html). CSS `css/v6.css`, JS `js/boot.js` (Klassen js/anim/rm), `js/v6.js` (Kamera, Wolken, Staub-Canvas, Demos, Klang per WebAudio nur nach Klick, Vollbild, Ostereier).
- Bilder: eingebauter Bildgenerator (Higgsfield 0 Credits, nicht genutzt). Originale `src/v6/*.jpg`, Freisteller `tools/assets_v6.py` (rembg isnet, Sprite-Sheets zerlegt), `tools/key_v6.py` (Atelier, Weiß-Key wegen Glas), `tools/sky_gate_v6.py` (Real-ESRGAN x4 für Himmel + Tor). Ausgabe WebP (+ AVIF für Himmel), Handy-Varianten `*-m.webp`.
- Aufbau: fixe Bühne (Himmel, Staub, Wal/Gesicht/Ballons, 11 Szenen mit Ebenen `.L` data-p="x,y,b (Desktop) , x,y,b (Handy)" data-d=Tiefe, Wolkenflug, Vordergrund) + normale Abschnitte `.w` mit Panels. Fortschritt G = Abschnitt + Anteil; Szene: Anflug (d −0,32…0), Kamerafahrt (0…0,68), Durchflug (0,68…1). Rückwärts automatisch.
- Ohne JS / Reduced Motion: keine Bühnenanimation, jede Welt zeigt ihr Inselbild statisch im Panel.
- Deploy: `python3 tools/deploy_chunks.py` → `tools/deploy-v6-0.js` (große Bilder) und `tools/deploy-v6-1.js` (Rest + Deploy), je < 4 MB (MCP-Limit), nacheinander per Cloudflare-Connector execute. Bei kleinen Änderungen reicht `deploy-v6-1.js` (Cloudflare lädt nur fehlende Hashes).
- Tests: `python3 shot6.py <url> <tag> [welt:anteil,...] [viewports]`, `python3 test6.py` (Stadt-Dialog, Konfigurator, Ticket, Klang, Reduced Motion, ohne JS). Screens `screens/live6-*`.
