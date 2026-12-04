// Prüft den Kundenweg Start → Branche → Paket → Entwurf auf Desktop und schmalem Handy.
// Aufruf: python3 -m http.server 8765  (im Repo)  und dann:  node tests/e2e.js [http://localhost:8765] [screenshot-ordner]
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:8765';
const SHOTS = process.argv[3] || null;
let failed = 0;
function check(cond, msg) { console.log((cond ? 'OK   ' : 'FAIL ') + msg); if (!cond) failed++; }

async function noOverflow(page, label) {
  const vw = page.viewportSize().width;
  const o = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth));
  check(o <= vw + 1, `${label}: kein waagerechtes Scrollen (${o}px bei ${vw}px)`);
}
async function tabTo(page, test, max = 80) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    const hit = await page.evaluate(test);
    if (hit) return true;
  }
  return false;
}
const focusText = (t) => new Function(`const a=document.activeElement;return !!a && (a.textContent||'').includes(${JSON.stringify(t)}) || (a && a.closest && a.closest('label') && a.closest('label').textContent.includes(${JSON.stringify(t)}));`);
async function shot(page, name) { if (!SHOTS) return; await page.waitForLoadState('networkidle'); await page.waitForTimeout(450); await page.evaluate(() => document.querySelector('.toast').classList.remove('on')); await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: false }); }

(async () => {
  const browser = await chromium.launch();
  const external = [];

  // ---------- A: Desktop, Maus ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await ctx.newPage();
    page.on('request', r => { if (!r.url().startsWith(BASE) && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) external.push(r.url()); });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '/#/');
    await page.waitForSelector('.need');
    await shot(page, 'desktop-1-start');
    check(await page.isVisible('header.top >> text=Projekt starten'), 'Desktop: „Projekt starten“ im Kopf sichtbar');
    check(await page.isVisible('.mainnav >> text=Leistungen') && await page.isVisible('.mainnav >> text=Branchen'), 'Desktop: Leistungen und Branchen im Kopf');
    await noOverflow(page, 'Desktop Start');

    await page.click('.mainnav >> text=Leistungen');
    await page.waitForSelector('.pack');
    check(await page.locator('.pack').count() === 3, 'Leistungen: drei Pakete Klein/Mittel/Groß');
    const priceText = await page.locator('[data-view=leistungen]').innerText();
    check(!/\d\s?€/.test(priceText), 'Leistungen: keine Euro-Preise sichtbar');
    await page.click('[data-filter=verfuegbar]');
    const nAvail = await page.locator('.mod').count();
    check(nAvail > 0 && (await page.locator('.mod .st-verfuegbar').count()) === nAvail, `Filter „Verfügbar“ zeigt nur verfügbare (${nAvail})`);
    await shot(page, 'desktop-2-leistungen');

    await page.click('.mainnav >> text=Branchen');
    await page.waitForSelector('.branch');
    check(await page.locator('.matrix').isVisible(), 'Branchen: Matrix „Was alle teilen“');
    await page.click('.branch >> text=Fahrschule');
    await page.waitForSelector('#h-branche');
    check((await page.locator('.flow').count()) === 3, 'Fahrschule: drei Arbeitsabläufe');
    check(await page.isVisible('.flow >> text=DRIVE OS'), 'Fahrschule: DRIVE OS sichtbar');
    check(await page.isVisible('.flow .st-pilot'), 'Fahrschule: DRIVE OS als Pilot markiert');
    await shot(page, 'desktop-3-fahrschule');

    await page.click('text=Mit dieser Vorlage Projekt starten');
    await page.waitForSelector('input[name=paket]');
    check(page.url().endsWith('#/projekt/3'), 'Vorlage startet direkt bei Schritt 3 (Paket)');
    check(await page.isChecked('input[name=paket][value=mittel]'), 'Empfohlenes Paket „Mittel“ vorausgewählt');
    check(await page.isDisabled('input[name=vormerken][value=drive_os]') === false && await page.isChecked('input[name=vormerken][value=drive_os]'), 'DRIVE OS vorgemerkt (nicht gebucht)');
    check(await page.locator('input[name=extra][value=drive_os]').count() === 0, 'DRIVE OS nicht als buchbares Extra');
    check(await page.locator('input[name=extra][value=ki_telefon]').count() === 0 && await page.locator('input[name=vormerken][value=ki_telefon]').count() === 1, 'KI-Telefonassistent nur vormerkbar');
    await page.check('input[name=extra][value=pflege]');
    await page.check('input[name=vormerken][value=ki_telefon]');
    await shot(page, 'desktop-4-paket');
    await page.click('[data-next="4"]');
    await page.waitForSelector('[data-summary]');
    const sum = await page.textContent('[data-summary]');
    check(/Branche: Fahrschule/.test(sum) && /Paket: Mittel/.test(sum), 'Entwurf: Branche und Paket');
    check(/Optionale Extras[\s\S]*Laufende Pflege/.test(sum), 'Entwurf: gewähltes Extra');
    check(/Vorgemerkt[\s\S]*DRIVE OS[\s\S]*\[Pilot\]/.test(sum) && /KI-Telefonassistent \[In Entwicklung\]/.test(sum), 'Entwurf: Vorgemerktes mit Status');
    check(/Preis folgt nach Prüfung/.test(sum) && !/\d\s?€/.test(sum), 'Entwurf: kein Preis, klarer Hinweis');
    await page.fill('textarea[name=notiz]', 'Testnotiz');
    check((await page.textContent('[data-summary]')).includes('Notiz: Testnotiz'), 'Entwurf: Notiz erscheint live');
    await page.click('[data-save]');
    const stored = await page.evaluate(() => localStorage.getItem('autoweb.entwurf.v1'));
    check(!!stored && JSON.parse(stored).state.branche === 'fahrschule', 'Lokal speichern: localStorage enthält Entwurf');
    await page.click('[data-copy]');
    await page.waitForTimeout(200);
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    check(clip.startsWith('AutoWeb.pro – Projektentwurf'), 'Kopieren: Zwischenablage enthält Entwurf');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-download]')]);
    check(dl.suggestedFilename() === 'autoweb-projektentwurf.txt', 'Download: Textdatei');
    await shot(page, 'desktop-5-entwurf');
    await page.reload();
    await page.waitForSelector('input[name=bedarf]');
    check(page.url().endsWith('#/projekt/1'), 'Nach Neuladen ohne geladenen Entwurf: zurück auf Schritt 1');
    check(await page.isVisible('.hcta [data-draft-badge]'), 'Nach Neuladen: Hinweis auf gespeicherten Entwurf');
    await page.goto(BASE + '/#/projekt/1');
    await page.click('[data-restore]');
    await page.waitForSelector('[data-summary]');
    check((await page.textContent('[data-summary]')).includes('Fahrschule'), 'Gespeicherter Entwurf lässt sich wieder laden');

    // BPO-Weg
    await page.goto(BASE + '/#/');
    await page.waitForSelector('.need');
    await page.click('.need >> text=Datenarbeit abgeben');
    await page.waitForSelector('input[name=branche]');
    await page.check('input[name=branche][value=andere]');
    await page.click('[data-next="3"]');
    check(await page.locator('input[name=paket]').count() === 0, 'Datenarbeit: keine Pakete, eigener Schritt');
    check(await page.isDisabled('[data-next="4"]'), 'Datenarbeit: Weiter erst nach Auswahl');
    await page.check('input[name=bpo][value=belege]');
    await page.click('[data-next="4"]');
    const s2 = await page.textContent('[data-summary]');
    await page.click('[data-delete]');
    check(!!(await page.evaluate(() => localStorage.getItem('autoweb.entwurf.v1'))), 'Löschen: erster Klick fragt nur nach');
    await page.click('[data-delete]');
    check(!(await page.evaluate(() => localStorage.getItem('autoweb.entwurf.v1'))), 'Löschen: zweiter Klick löscht den Entwurf');
    check(/Bedarf: Datenarbeit abgeben/.test(s2) && /Belege und Rechnungen/.test(s2) && /Auftragsverarbeitung/.test(s2), 'Datenarbeit: Entwurf mit Art und Ablauf');

    await page.click('.mainnav >> text=Vision');
    await page.waitForSelector('#h-vision', { state: 'visible' });
    check(await page.isVisible('#h-vision') && (await page.locator('.rm').count()) === 5, 'Vision/Roadmap getrennt, fünf weitere Branchen');
    check(await page.locator('[data-view=vision] input').count() === 0, 'Vision: nichts wählbar');
    check(errors.length === 0, 'Desktop: keine JS-Fehler ' + errors.join(' | '));
    await ctx.close();
  }

  // ---------- B: schmales Handy, nur Tastatur, reduzierte Bewegung ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    page.on('request', r => { if (!r.url().startsWith(BASE) && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) external.push(r.url()); });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '/#/');
    await page.waitForSelector('.need');
    await shot(page, 'mobile-1-start');
    const dock = await page.locator('.dock').boundingBox();
    check(dock && dock.y + dock.height <= 741 && dock.y > 600, 'Handy: Aktionsleiste unten fest sichtbar');
    check(await page.isVisible('.dock >> text=Projekt') && await page.isVisible('.dock >> text=Branchen') && await page.isVisible('.dock >> text=Leistungen'), 'Handy: Projekt, Branchen, Leistungen ohne Scrollen erreichbar');
    const cta = await page.locator('.hero .btn.gold').boundingBox();
    check(cta && cta.y + cta.height <= 740 - 64, `Handy: „Projekt starten“ im ersten Bildschirm (y=${cta && Math.round(cta.y)})`);
    const anim = await page.evaluate(() => getComputedStyle(document.querySelector('.gate')).animationName);
    check(anim === 'none', 'Reduzierte Bewegung: Tor-Animation aus');
    check(await page.evaluate(() => getComputedStyle(document.querySelector('.clouds')).display) === 'none', 'Reduzierte Bewegung: Wolken aus');
    await noOverflow(page, 'Handy Start');

    check(await tabTo(page, focusText('Branchen')), 'Tastatur: Branchen erreichbar');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.branch');
    check(await page.evaluate(() => document.activeElement.id === 'h-branchen'), 'Tastatur: Fokus springt auf Seitentitel');
    await noOverflow(page, 'Handy Branchen');
    check(await tabTo(page, focusText('Gastronomie')), 'Tastatur: Gastronomie erreichbar');
    await page.keyboard.press('Enter');
    await page.waitForSelector('#h-branche');
    check(await tabTo(page, focusText('Mit Bestellmodul')), 'Tastatur: Variante erreichbar');
    await page.keyboard.press('Enter');
    check(await page.getAttribute('[data-variant=mit]', 'aria-pressed') === 'true', 'Variante „Mit Bestellmodul“ gewählt');
    await shot(page, 'mobile-2-gastro');
    check(await tabTo(page, focusText('Mit dieser Vorlage')), 'Tastatur: Vorlage starten erreichbar');
    await page.keyboard.press('Enter');
    await page.waitForSelector('input[name=paket]');
    check(await page.isChecked('input[name=paket][value=gross]'), 'Gastro mit Bestellmodul → Paket „Groß“');
    check(await page.evaluate(() => document.activeElement.tagName === 'H2'), 'Tastatur: Fokus auf Schritt-Überschrift');
    await noOverflow(page, 'Handy Paket');
    // Paket per Pfeiltaste wechseln und zurück
    check(await tabTo(page, () => document.activeElement.name === 'paket'), 'Tastatur: Paketauswahl erreichbar');
    await page.keyboard.press('ArrowUp');
    const after = await page.evaluate(() => document.querySelector('input[name=paket]:checked').value);
    check(after === 'mittel' && await page.evaluate(() => document.activeElement.name === 'paket'), 'Tastatur: Pfeiltaste wechselt Paket, Fokus bleibt');
    await page.keyboard.press('ArrowDown');
    check(await tabTo(page, () => document.activeElement.value === 'mehrsprachig'), 'Tastatur: Extra erreichbar');
    await page.keyboard.press('Space');
    check(await page.isChecked('input[name=extra][value=mehrsprachig]'), 'Tastatur: Extra per Leertaste gewählt');
    await shot(page, 'mobile-3-paket');
    check(await tabTo(page, focusText('Weiter: Entwurf')), 'Tastatur: Weiter erreichbar');
    await page.keyboard.press('Enter');
    await page.waitForSelector('[data-summary]');
    const sum = await page.textContent('[data-summary]');
    check(/Gastronomie – Mit Bestellmodul/.test(sum) && /Paket: Groß/.test(sum) && /Online-Bestellung/.test(sum) && /Zweite Sprache/.test(sum), 'Handy: Entwurf vollständig');
    await noOverflow(page, 'Handy Entwurf');
    check(await tabTo(page, focusText('Lokal speichern')), 'Tastatur: Speichern erreichbar');
    await page.keyboard.press('Enter');
    check(!!(await page.evaluate(() => localStorage.getItem('autoweb.entwurf.v1'))), 'Handy: Entwurf gespeichert');
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot(page, 'mobile-4-entwurf');
    check(errors.length === 0, 'Handy: keine JS-Fehler ' + errors.join(' | '));
    await ctx.close();
  }

  check(external.length === 0, 'Keine Anfragen an fremde Server ' + external.join(', '));
  await browser.close();
  console.log(failed ? `\n${failed} Prüfung(en) fehlgeschlagen` : '\nAlle Prüfungen bestanden');
  process.exit(failed ? 1 : 0);
})();
