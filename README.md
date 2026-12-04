# AutoWeb.pro – Vorschau

Statische, klickbare Vorschau des Verkaufs- und Onboarding-Einstiegs in AUTO DS. Kein Build, keine Abhängigkeiten zur Laufzeit.

- `index.html`, `css/site.css`, `js/app.js` – Seite und Kundenweg (Bedarf → Branche → Paket → Entwurf)
- `catalog/catalog.json` – versionierter Katalog: einzige Quelle für Bausteine, Status, Pakete, Branchen, BPO, Roadmap
- `assets/` – selbst gehostete Bilder und Schriften
- `tests/e2e.js` – Playwright-Prüfung (Desktop, 360-px-Handy, Tastatur, reduzierte Bewegung)
- `docs/PRUEFBERICHT.md` – Stand, offene Punkte für Live

```
python3 -m http.server 8765
node tests/e2e.js http://localhost:8765
```

Nichts wird übermittelt; Entwürfe bleiben im localStorage des Browsers. Diese Vorschau ist nicht deployt.
