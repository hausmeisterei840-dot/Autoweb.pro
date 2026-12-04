# Premium-Schliff + Review-Punkte (Vorschau)
Vorschau: https://claude.ai/artifact/VxK2iVpTSvw3WPXY1c3onw
Geänderte Dateien liegen in `site/` (index.html, css/, js/). Bilder und Schriften sind unverändert aus v6.

Änderungen gegenüber v6:
- Neu: css/look.css und js/look.js (Glas-Look, Fortschrittsleiste, Einflug der Panels). In index.html nach v6.css bzw. v6.js eingebunden.
- index.html: Angebotszeile + "Projekt anfragen" / "Welt entdecken" im ersten Bildschirm, echte Referenz (Elite Kebap Haus) im Einstieg,
  Formular method="post" (Daten nie in der URL), ohne JS kein Absende-Knopf, Hinweis "keine echten Kontaktdaten",
  Tor-Bild nur in der passenden Variante vorladen (media-Attribut).
- js/v6.js: Staub auf dem Handy 14 Partikel und ~30 fps; Buchungsdemo setzt das Ticket beim Tageswechsel zurück.
Achtung: Im Artifact sind Pfade relativ (img/…); für den Worker wieder absolut (/img/…) oder relativ lassen, beides geht auf der Startseite.
