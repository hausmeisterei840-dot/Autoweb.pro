/* AutoWeb.pro – Vorschau. Liest alles aus catalog/catalog.json. Keine Übermittlung, keine Tracker. */
(function () {
  'use strict';

  var STORE = 'autoweb.entwurf.v1';
  var C = null;            // Katalog
  var M = {};              // Module nach id
  var S = blank();         // Planer-Zustand
  var firstRoute = true;
  var modFilter = 'alle';
  var EMBED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })(); // eingebettete Vorschau: Downloads gesperrt

  function blank() {
    return { bedarf: null, branche: null, variante: null, paket: null, extras: [], vormerken: [], bpo: [], betrieb: '', notiz: '' };
  }

  /* ---------- Helfer ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stBadge(id) { var s = C.status[id]; return '<span class="st st-' + id + '">' + esc(s.label) + '</span>'; }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function bedarf() { return byId(C.bedarfe, S.bedarf); }
  function branche() { return S.branche === 'andere' ? C.andereBranche : byId(C.branchen, S.branche); }
  function paket() { return byId(C.pakete, S.paket); }
  function isBuchbar(mid) { return M[mid] && C.status[M[mid].status].buchbar; }
  function isVormerkbar(mid) { return M[mid] && C.status[M[mid].status].vormerkbar; }
  function toggle(arr, v, on) { var i = arr.indexOf(v); if (on && i < 0) arr.push(v); if (!on && i >= 0) arr.splice(i, 1); }
  var toastT;
  function toast(msg) {
    var t = $('.toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ---------- Speicher ---------- */
  function loadSaved() {
    try { var raw = localStorage.getItem(STORE); if (!raw) return null; var d = JSON.parse(raw); return d && d.state ? d : null; } catch (e) { return null; }
  }
  function saveDraft() {
    try {
      localStorage.setItem(STORE, JSON.stringify({ katalog: C.version, gespeichert: new Date().toISOString(), state: S }));
      updateBadge(); toast('Entwurf in diesem Browser gespeichert.');
    } catch (e) { toast('Speichern nicht möglich (Browser blockiert lokalen Speicher).'); }
  }
  function deleteDraft() {
    try { localStorage.removeItem(STORE); } catch (e) {}
    S = blank(); updateBadge(); toast('Entwurf gelöscht.'); location.hash = '#/projekt/1';
  }
  function updateBadge() {
    var has = !!loadSaved();
    $$('[data-draft-badge]').forEach(function (b) { b.hidden = !has; b.textContent = '1'; b.setAttribute('aria-label', 'gespeicherter Entwurf'); b.title = 'Gespeicherter Entwurf vorhanden'; });
  }

  /* ---------- Statische Teile ---------- */
  function renderNeeds() {
    $('[data-render=needs]').innerHTML = C.bedarfe.map(function (b) {
      return '<a class="need" href="#/projekt/2" data-pick-bedarf="' + b.id + '">' +
        '<img src="' + esc(b.bild) + '" alt="" loading="lazy">' +
        '<div><h3>' + esc(b.titel) + '</h3><p class="q">„' + esc(b.satz) + '“</p></div>' +
        '<p>' + esc(b.text) + '</p>' + stBadge(b.status) +
        '<span class="go">Damit starten →</span></a>';
    }).join('');
  }

  function renderLegend() {
    $('[data-render=legend]').innerHTML = Object.keys(C.status).map(function (k) {
      return '<div>' + stBadge(k) + '<br>' + esc(C.status[k].text) + '</div>';
    }).join('');
    $('[data-render=price-note]').textContent = C.preise.hinweis;
  }

  function packHtml(p) {
    return '<article class="pack"><h3>' + esc(p.name) + '</h3><p class="fuer">' + esc(p.fuer) + '</p>' +
      '<p class="note">' + esc(p.umfang) + '</p><p class="note"><b>Enthalten:</b></p><ul class="inc">' +
      p.enthalten.map(function (m) { return '<li>' + esc(M[m].name) + '</li>'; }).join('') +
      '</ul><p class="price">' + esc(C.preise.anzeige) + '<br>Extras wählbar, z. B. Pflege oder zweite Sprache.</p></article>';
  }
  function renderPacks() { $('[data-render=packs]').innerHTML = C.pakete.map(packHtml).join(''); }

  function renderFilters() {
    var keys = ['alle'].concat(Object.keys(C.status));
    $('[data-render=filters]').innerHTML = keys.map(function (k) {
      var label = k === 'alle' ? 'Alle' : C.status[k].label;
      var n = k === 'alle' ? C.module.length : C.module.filter(function (m) { return m.status === k; }).length;
      return '<button type="button" class="chip" data-filter="' + k + '" aria-pressed="' + (k === modFilter) + '">' + esc(label) + ' (' + n + ')</button>';
    }).join('');
  }
  function renderModules() {
    var list = C.module.filter(function (m) { return modFilter === 'alle' || m.status === modFilter; });
    $('[data-render=modules]').innerHTML = list.map(function (m) {
      return '<article class="mod">' + stBadge(m.status) + '<h3>' + esc(m.name) + '</h3><p>' + esc(m.kurz) + '</p></article>';
    }).join('');
  }

  function renderBpo() {
    var b = C.bpo;
    $('[data-render=bpo]').innerHTML = '<h2 class="sec-h small">' + esc(b.titel) + ' ' + stBadge(b.status) + '</h2>' +
      '<p>' + esc(byId(C.bedarfe, 'daten').text) + '</p>' +
      '<ul class="kinds">' + b.arten.map(function (a) { return '<li>' + esc(a.name) + '</li>'; }).join('') + '</ul>' +
      '<p><b>So starten wir:</b></p><ol>' + b.ablauf.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="note">' + esc(b.nichtInDieserVorschau) + '</p>' +
      '<a class="btn ghost" href="#/projekt/2" data-pick-bedarf="daten">Datenarbeit beschreiben</a>';
  }

  function renderBranches() {
    $('[data-render=branches]').innerHTML = C.branchen.map(function (b) {
      return '<a class="branch" href="#/branchen/' + b.id + '"><img src="' + esc(b.bild) + '" alt="" loading="lazy">' +
        '<h3>' + esc(b.name) + '</h3><span>' + stBadge(b.rolle === 'pilot' ? 'pilot' : 'verfuegbar') + ' <span class="note">' + esc(b.rolleText) + '</span></span>' +
        '<p>' + esc(b.kurz) + '</p><span class="go">Abläufe ansehen →</span></a>';
    }).join('');
  }

  function renderMatrix() {
    var shared = ['website', 'anfrage', 'rechtstexte', 'google_profil', 'leistungsliste', 'terminanfrage', 'bestellung', 'drive_os'];
    var uses = {};
    C.branchen.forEach(function (b) {
      uses[b.id] = {};
      b.ablaeufe.forEach(function (a) { a.module.forEach(function (m) { uses[b.id][m] = true; }); });
      ['website', 'anfrage', 'rechtstexte', 'google_profil'].forEach(function (m) { uses[b.id][m] = true; });
    });
    var head = '<tr><th scope="col">Baustein</th>' + C.branchen.map(function (b) { return '<th scope="col">' + esc(b.name) + '</th>'; }).join('') + '</tr>';
    var rows = shared.map(function (m) {
      return '<tr><th scope="row">' + esc(M[m].name) + ' ' + stBadge(M[m].status) + '</th>' + C.branchen.map(function (b) {
        var y = uses[b.id][m];
        var label = y ? (b.id === 'gastro' && m === 'bestellung' ? '✓ mit Bestellmodul' : '✓') : '–';
        return '<td class="' + (y ? 'y' : 'n') + '"><span aria-hidden="true">' + label + '</span><span class="sr">' + (y ? 'genutzt' : 'nicht genutzt') + '</span></td>';
      }).join('') + '</tr>';
    }).join('');
    $('[data-render=matrix]').innerHTML = '<table class="matrix"><caption class="sr">Welche Bausteine die drei Branchen teilen</caption><thead>' + head + '</thead><tbody>' + rows + '</tbody></table>';
  }

  function renderVision() {
    var p = C.roadmap.plattform;
    $('[data-render=vision-lead]').textContent = p.text;
    $('[data-render=vision]').innerHTML = p.bausteine.map(function (b) {
      return '<div class="box">' + stBadge('vision') + '<h3 style="margin-top:8px">' + esc(b.name) + '</h3><p>' + esc(b.text) + '</p></div>';
    }).join('') + '<div class="box">' + stBadge('vision') + '<h3 style="margin-top:8px">Später geplante Bausteine</h3><p>' +
      C.module.filter(function (m) { return m.status === 'vision'; }).map(function (m) { return esc(m.name); }).join(', ') + '</p></div>';
    var mu = {}; C.muster.forEach(function (m) { mu[m.id] = m.name; });
    $('[data-render=roadmap]').innerHTML = C.roadmap.weitereBranchen.map(function (b) {
      return '<div class="rm"><img src="' + esc(b.bild) + '" alt="" loading="lazy"><h3>' + esc(b.name) + '</h3>' + stBadge(b.status) +
        '<p>Nutzt später: ' + b.muster.map(function (m) { return esc(mu[m]); }).join(', ') + '</p></div>';
    }).join('');
  }

  /* ---------- Branchen-Detail ---------- */
  function renderBranche(id) {
    var b = byId(C.branchen, id);
    var host = $('[data-render=branche]');
    if (!b) { host.innerHTML = '<p>Diese Branche gibt es nicht. <a href="#/branchen">Zur Übersicht</a></p>'; return; }
    var mu = {}; C.muster.forEach(function (m) { mu[m.id] = m; });
    var variants = b.varianten ? '<div class="variants" role="group" aria-label="Variante">' + b.varianten.map(function (v) {
      return '<button type="button" class="chip" data-variant="' + v.id + '" aria-pressed="' + (S.branche === b.id && S.variante === v.id) + '">' + esc(v.name) + '</button>';
    }).join('') + '</div><p class="note" data-variant-text></p>' : '';
    host.innerHTML = '<a class="back" href="#/branchen">← Alle Branchen</a>' +
      '<div class="bhead"><img src="' + esc(b.bild) + '" alt="" width="290" height="270"><div><p class="pre">' + esc(b.rolleText) + '</p>' +
      '<h1 id="h-branche" tabindex="-1">' + esc(b.name) + '</h1><p class="lead">' + esc(b.kurz) + '</p>' + variants + '</div></div>' +
      '<h2 class="sec-h">Arbeitsabläufe</h2><p class="sec-sub">Jeder Ablauf zeigt die Bausteine dahinter und was davon in anderen Branchen genauso genutzt wird.</p>' +
      '<div class="flows">' + b.ablaeufe.map(function (a) {
        var st = a.module.map(function (m) { return M[m].status; });
        var dim = st.indexOf('vision') >= 0;
        return '<article class="flow' + (dim ? ' dim' : '') + '"' + (a.variante ? ' data-flow-variant="' + a.variante + '"' : '') + '>' +
          '<h3>' + esc(a.titel) + (a.variante ? ' <span class="note">(nur mit Bestellmodul)</span>' : '') + '</h3>' +
          '<ol>' + a.schritte.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          '<div class="mods">' + a.module.map(function (m) { return '<span class="note">' + esc(M[m].name) + '</span> ' + stBadge(M[m].status); }).join(' · ') + '</div>' +
          '<p class="reuse"><b>' + esc(mu[a.muster].name) + ':</b> ' + esc(a.wiederverwendet) + '</p></article>';
      }).join('') + '</div>' +
      '<div class="cta-row"><button type="button" class="btn gold" data-start-branche="' + b.id + '">Mit dieser Vorlage Projekt starten</button><a class="btn ghost" href="#/leistungen">Alle Bausteine</a></div>';
    syncVariant(b);
  }
  function syncVariant(b) {
    if (!b.varianten) return;
    var v = (S.branche === b.id && S.variante) || null;
    $$('[data-variant]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.variant === v)); });
    var vt = $('[data-variant-text]');
    var vo = v ? byId(b.varianten, v) : null;
    vt.textContent = vo ? vo.text + ' Empfohlen: Paket ' + byId(C.pakete, vo.paket).name + '.' : 'Wählen Sie eine Variante, sie wird in Ihren Entwurf übernommen.';
    $$('[data-flow-variant]').forEach(function (f) { f.classList.toggle('dim', v === 'ohne'); });
  }

  /* ---------- Planer ---------- */
  var STEPS = ['Bedarf', 'Branche', 'Paket & Extras', 'Entwurf'];
  function stepOk(n) {
    if (n === 1) return !!S.bedarf;
    if (n === 2) { var b = branche(); return !!b && (!b.varianten || !!S.variante); }
    if (n === 3) { var bd = bedarf(); return bd && bd.art === 'bpo' ? S.bpo.length > 0 : !!S.paket; }
    return true;
  }
  function maxStep() { for (var n = 1; n <= 3; n++) if (!stepOk(n)) return n; return 4; }

  function renderStepper(cur) {
    var max = maxStep();
    $('[data-render=stepper]').innerHTML = STEPS.map(function (t, i) {
      var n = i + 1, dis = n > max;
      return '<li><button type="button" data-goto="' + n + '"' + (n === cur ? ' aria-current="step"' : '') + (dis ? ' disabled' : '') +
        ' class="' + (n < cur && stepOk(n) ? 'done' : '') + '" aria-label="Schritt ' + n + ': ' + esc(t) + (dis ? ' (noch gesperrt)' : '') + '"><b>' + n + '</b><span>' + esc(t) + '</span></button></li>';
    }).join('');
  }

  function opt(type, name, value, checked, title, desc, extra, disabled) {
    return '<label class="opt' + (extra && extra.big ? ' big' : '') + '">' +
      '<input type="' + type + '" name="' + name + '" value="' + esc(value) + '"' + (checked ? ' checked' : '') + (disabled ? ' disabled' : '') + '>' +
      '<span class="mark" aria-hidden="true"></span>' + (extra && extra.img ? '<img src="' + esc(extra.img) + '" alt="" loading="lazy">' : '') +
      '<span><span class="t">' + esc(title) + '</span>' + (desc ? '<span class="d">' + esc(desc) + '</span>' : '') + (extra && extra.badge ? extra.badge : '') + '</span></label>';
  }
  function navRow(n) {
    return '<div class="nav-row">' + (n > 1 ? '<a class="btn ghost" href="#/projekt/' + (n - 1) + '">← Zurück</a>' : '<span></span>') +
      (n < 4 ? '<button type="button" class="btn gold" data-next="' + (n + 1) + '"' + (stepOk(n) ? '' : ' disabled') + '>Weiter: ' + esc(STEPS[n]) + ' →</button>' : '') + '</div>';
  }

  function renderPlanner(n) {
    var host = $('[data-render=planner]');
    var h = '';
    if (n === 1) {
      h = '<h2 tabindex="-1">1 · Was brauchen Sie?</h2><fieldset><legend>Bedarf wählen</legend><div class="opts">' +
        C.bedarfe.map(function (b) { return opt('radio', 'bedarf', b.id, S.bedarf === b.id, b.titel, b.satz, { img: b.bild, big: true, badge: '<br>' + stBadge(b.status) }); }).join('') +
        '</div></fieldset>';
      var saved = loadSaved();
      if (saved && !S.bedarf) h += '<p class="note">Sie haben einen gespeicherten Entwurf. <button type="button" class="btn small ghost" data-restore>Gespeicherten Entwurf laden</button></p>';
    } else if (n === 2) {
      var opts = C.branchen.map(function (b) { return opt('radio', 'branche', b.id, S.branche === b.id, b.name, b.rolleText, { img: b.bild }); }).join('') +
        opt('radio', 'branche', 'andere', S.branche === 'andere', C.andereBranche.name, C.andereBranche.kurz);
      h = '<h2 tabindex="-1">2 · Ihre Branche</h2><fieldset><legend>Branche wählen</legend><div class="opts">' + opts + '</div></fieldset>';
      var b = branche();
      if (b && b.varianten) {
        h += '<fieldset><legend>Variante für ' + esc(b.name) + '</legend><div class="opts">' +
          b.varianten.map(function (v) { return opt('radio', 'variante', v.id, S.variante === v.id, v.name, v.text); }).join('') + '</div></fieldset>';
      }
      if (b && b.ablaeufe) h += '<p class="note">Wie die Abläufe aussehen: <a href="#/branchen/' + b.id + '">' + esc(b.name) + ' im Detail</a></p>';
      h += '<label class="field"><span>Betriebsname <span class="note">(optional)</span></span><input name="betrieb" value="' + esc(S.betrieb) + '" maxlength="80" autocomplete="off" placeholder="z. B. Muster Fahrschule"><span class="hint">Bitte keine Kundendaten eintragen. Ein Platzhalter reicht.</span></label>';
    } else if (n === 3) {
      var bd = bedarf();
      if (bd && bd.art === 'bpo') h = renderBpoStep(); else h = renderPackStep(bd);
    } else {
      h = renderDraftStep();
    }
    host.innerHTML = h + navRow(n);
  }

  function renderPackStep(bd) {
    var p = paket();
    var h = '<h2 tabindex="-1">3 · Paket und Extras</h2>';
    var b = branche();
    var rec = b && b.varianten && S.variante ? byId(b.varianten, S.variante).paket : (b && b.empfohlenesPaket);
    h += '<fieldset><legend>Paket wählen</legend><div class="opts">' + C.pakete.map(function (pk) {
      return opt('radio', 'paket', pk.id, S.paket === pk.id, pk.name + (pk.id === rec ? ' · passt zu Ihrer Auswahl' : ''), pk.fuer);
    }).join('') + '</div></fieldset>';
    if (p) {
      h += '<div class="split"><div class="box"><h3>Im Paket „' + esc(p.name) + '“ enthalten</h3><ul class="inc">' +
        p.enthalten.map(function (m) { return '<li>' + esc(M[m].name) + '</li>'; }).join('') + '</ul><p class="note">' + esc(p.umfang) + '</p></div>' +
        '<div class="box"><h3>Preis</h3><p>' + esc(C.preise.anzeige) + '.</p><p class="note">' + esc(C.preise.hinweis) + '</p></div></div>';
    }
    var order = C.extras.slice();
    if (bd && bd.schwerpunkt) order.sort(function (a, c) { return (bd.schwerpunkt.indexOf(a) < 0) - (bd.schwerpunkt.indexOf(c) < 0); });
    var inc = p ? p.enthalten : [];
    var buch = order.filter(function (m) { return isBuchbar(m) && inc.indexOf(m) < 0; });
    var vor = order.filter(function (m) { return !isBuchbar(m) && isVormerkbar(m); });
    var vis = order.filter(function (m) { return !isBuchbar(m) && !isVormerkbar(m); });
    h += '<fieldset><legend>Optionale Extras · heute verfügbar</legend><div class="opts">' +
      (buch.length ? buch.map(function (m) { return opt('checkbox', 'extra', m, S.extras.indexOf(m) >= 0, M[m].name, M[m].kurz, { badge: '<br>' + stBadge(M[m].status) }); }).join('') : '<p class="note">Alle verfügbaren Extras sind im Paket enthalten.</p>') +
      '</div></fieldset>';
    h += '<fieldset><legend>Vormerken · noch nicht buchbar</legend><p class="note">Vorgemerktes ist nicht Teil des Angebots. Es zeigt uns nur, was Sie interessiert.</p><div class="opts">' +
      vor.map(function (m) { return opt('checkbox', 'vormerken', m, S.vormerken.indexOf(m) >= 0, M[m].name, M[m].kurz, { badge: '<br>' + stBadge(M[m].status) }); }).join('') +
      '</div></fieldset>';
    if (vis.length) h += '<p class="note">Später, nicht wählbar: ' + vis.map(function (m) { return esc(M[m].name) + ' ' + stBadge(M[m].status); }).join(' ') + '</p>';
    return h;
  }

  function renderBpoStep() {
    var b = C.bpo;
    return '<h2 tabindex="-1">3 · Welche Datenarbeit?</h2><div class="warn">' + stBadge(b.status) + ' Datenarbeit ist kein Paket. Wir prüfen jede Aufgabe einzeln. ' + esc(b.nichtInDieserVorschau) + '</div>' +
      '<fieldset style="margin-top:16px"><legend>Art der Aufgabe (mindestens eine)</legend><div class="opts">' +
      b.arten.map(function (a) { return opt('checkbox', 'bpo', a.id, S.bpo.indexOf(a.id) >= 0, a.name, ''); }).join('') + '</div></fieldset>' +
      '<div class="box"><h3>So geht es weiter</h3><ol>' + b.ablauf.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
  }

  function draftText() {
    var bd = bedarf(), b = branche(), p = paket();
    var L = [];
    L.push('AutoWeb.pro – Projektentwurf');
    L.push('Stand: ' + new Date().toLocaleDateString('de-DE') + ' · Katalog ' + C.version);
    L.push('Unverbindlicher Entwurf aus der Vorschau. Nichts wurde verschickt.');
    L.push('');
    L.push('Bedarf: ' + (bd ? bd.titel : '–'));
    var bn = b ? b.name : '–';
    if (b && b.varianten && S.variante) bn += ' – ' + byId(b.varianten, S.variante).name;
    L.push('Branche: ' + bn);
    if (S.betrieb.trim()) L.push('Betrieb: ' + S.betrieb.trim());
    L.push('');
    if (bd && bd.art === 'bpo') {
      L.push('Datenarbeit (' + C.status[C.bpo.status].label + '):');
      S.bpo.forEach(function (id) { L.push('  - ' + byId(C.bpo.arten, id).name); });
      L.push('Ablauf: Prüfung, Vertrag zur Auftragsverarbeitung, Probe mit Beispieldaten, dann Umfang und Preis.');
    } else {
      L.push('Paket: ' + (p ? p.name : '–'));
      if (p) { L.push('  Enthalten:'); p.enthalten.forEach(function (m) { L.push('  - ' + M[m].name); }); }
      L.push('Optionale Extras (verfügbar):');
      if (S.extras.length) S.extras.forEach(function (m) { L.push('  - ' + M[m].name); }); else L.push('  - keine');
    }
    L.push('Vorgemerkt (nicht Teil des Angebots):');
    if (S.vormerken.length) S.vormerken.forEach(function (m) { L.push('  - ' + M[m].name + ' [' + C.status[M[m].status].label + ']'); }); else L.push('  - nichts');
    L.push('');
    L.push('Preis: ' + C.preise.anzeige + '.');
    if (S.notiz.trim()) { L.push(''); L.push('Notiz: ' + S.notiz.trim()); }
    return L.join('\n');
  }

  function renderDraftStep() {
    var bd = bedarf();
    var vorOpts = '';
    if (bd && bd.art === 'bpo') {
      vorOpts = '<fieldset><legend>Zusätzlich vormerken (optional)</legend><div class="opts">' +
        ['beleg_scan', 'posteingang', 'monatsbericht'].map(function (m) { return opt('checkbox', 'vormerken', m, S.vormerken.indexOf(m) >= 0, M[m].name, '', { badge: '<br>' + stBadge(M[m].status) }); }).join('') + '</div></fieldset>';
    }
    return '<h2 tabindex="-1">4 · Ihr Entwurf</h2>' + vorOpts +
      '<label class="field"><span>Notiz <span class="note">(optional)</span></span><textarea name="notiz" maxlength="600" placeholder="Was ist Ihnen wichtig? Bitte keine Kundendaten.">' + esc(S.notiz) + '</textarea></label>' +
      '<h3 class="sec-h small" id="h-sum">Zusammenfassung</h3><pre class="summary" aria-labelledby="h-sum" data-summary>' + esc(draftText()) + '</pre>' +
      '<div class="actions"><button type="button" class="btn gold" data-save>Lokal speichern</button><button type="button" class="btn ghost" data-copy>Kopieren</button>' +
      (EMBED ? '' : '<button type="button" class="btn ghost" data-download>Als Textdatei laden</button>') + '<button type="button" class="btn ghost small" data-delete>Entwurf löschen</button></div>' +
      '<p class="note">Gespeichert wird nur in diesem Browser (localStorage). Es gibt in dieser Vorschau keinen Versand.</p>';
  }

  function copyText(t) {
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); toast(ok ? 'Entwurf kopiert.' : 'Kopieren nicht möglich. Bitte den Text markieren.');
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { toast('Entwurf kopiert.'); }, fallback); else fallback();
  }
  function download(t) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' }));
    a.download = 'autoweb-projektentwurf.txt'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Textdatei erstellt.');
  }

  /* ---------- Zustand ändern ---------- */
  function setBranche(id) {
    if (S.branche !== id) { S.variante = null; }
    S.branche = id;
    if (id === 'fahrschule') toggle(S.vormerken, 'drive_os', true);
    var b = branche();
    if (!S.paket && b && b.empfohlenesPaket && !(b.varianten)) S.paket = b.empfohlenesPaket;
  }
  function setVariante(v) {
    S.variante = v;
    var b = branche();
    if (b && b.varianten) S.paket = byId(b.varianten, v).paket;
  }
  function cleanExtras() {
    var p = paket();
    if (p) S.extras = S.extras.filter(function (m) { return p.enthalten.indexOf(m) < 0; });
  }

  /* ---------- Routing ---------- */
  function route() {
    if (!C) return;
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    var parts = h.split('/');
    var view = parts[0] || 'start';
    if (view === 'inhalt') view = 'start';
    var focusSel;
    var step = 0;
    if (view === 'branchen' && parts[1]) { view = 'branche'; renderBranche(parts[1]); }
    if (view === 'projekt') {
      step = parseInt(parts[1], 10) || maxStep();
      if (step > maxStep()) { step = maxStep(); history.replaceState(null, '', '#/projekt/' + step); }
      renderStepper(step); renderPlanner(step);
      focusSel = '[data-render=planner] h2';
    }
    var known = ['start', 'leistungen', 'branchen', 'branche', 'projekt', 'vision'];
    if (known.indexOf(view) < 0) view = 'start';
    $$('.view').forEach(function (v) { v.hidden = v.dataset.view !== view; });
    document.body.dataset.route = view;
    var navKey = view === 'branche' ? 'branchen' : view;
    $$('[data-nav]').forEach(function (a) { if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var titles = { start: 'Vorschau', leistungen: 'Leistungen', branchen: 'Branchen', branche: (branche() || {}).name || 'Branche', projekt: 'Projekt starten', vision: 'Vision' };
    if (view === 'branche') titles.branche = (byId(C.branchen, parts[1]) || {}).name || 'Branche';
    document.title = 'AutoWeb.pro – ' + titles[view];
    if (!firstRoute) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      var f = $(focusSel || '[data-view="' + view + '"] h1');
      if (f) f.focus({ preventScroll: true });
    }
    firstRoute = false;
  }

  /* ---------- Ereignisse ---------- */
  function rerenderStep() {
    var n = parseInt((location.hash.split('/')[2]), 10) || 1;
    // Fokus auf dem geänderten Feld halten
    var a = document.activeElement, key = a && a.name ? a.name + '=' + a.value : null;
    renderStepper(n); renderPlanner(n);
    if (key) { var el = $('[name="' + a.name + '"][value="' + (a.value || '').replace(/"/g, '\\"') + '"]'); if (el) el.focus({ preventScroll: true }); }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-pick-bedarf],[data-filter],[data-variant],[data-start-branche],[data-goto],[data-next],[data-save],[data-copy],[data-download],[data-delete],[data-restore]');
    if (!t) return;
    if (t.dataset.pickBedarf) { S.bedarf = t.dataset.pickBedarf; return; }
    if (t.dataset.filter) { modFilter = t.dataset.filter; renderFilters(); renderModules(); $('[data-filter="' + modFilter + '"]').focus(); return; }
    if (t.dataset.variant) { var bid = location.hash.split('/')[2]; setBranche(bid); setVariante(t.dataset.variant); syncVariant(byId(C.branchen, bid)); toast('Variante übernommen.'); return; }
    if (t.dataset.startBranche) { setBranche(t.dataset.startBranche); if (!S.bedarf) S.bedarf = 'website'; location.hash = '#/projekt/' + Math.min(3, maxStep()); return; }
    if (t.dataset.goto) { location.hash = '#/projekt/' + t.dataset.goto; return; }
    if (t.dataset.next) { location.hash = '#/projekt/' + t.dataset.next; return; }
    if (t.hasAttribute('data-save')) { saveDraft(); return; }
    if (t.hasAttribute('data-copy')) { copyText(draftText()); return; }
    if (t.hasAttribute('data-download')) { download(draftText()); return; }
    if (t.hasAttribute('data-delete')) {
      if (t.dataset.armed) { deleteDraft(); return; }
      t.dataset.armed = '1'; t.textContent = 'Wirklich löschen? Nochmal klicken';
      setTimeout(function () { if (t.isConnected) { delete t.dataset.armed; t.textContent = 'Entwurf löschen'; } }, 4000);
      return;
    }
    if (t.hasAttribute('data-restore')) { var d = loadSaved(); if (d) { S = Object.assign(blank(), d.state); toast('Gespeicherter Entwurf geladen.'); location.hash = '#/projekt/' + maxStep(); } }
  });

  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.name) return;
    if (t.name === 'bedarf') { S.bedarf = t.value; if (bedarf().art !== 'bpo') S.bpo = []; }
    else if (t.name === 'branche') setBranche(t.value);
    else if (t.name === 'variante') setVariante(t.value);
    else if (t.name === 'paket') { S.paket = t.value; cleanExtras(); }
    else if (t.name === 'extra') toggle(S.extras, t.value, t.checked);
    else if (t.name === 'vormerken') toggle(S.vormerken, t.value, t.checked);
    else if (t.name === 'bpo') toggle(S.bpo, t.value, t.checked);
    else return;
    rerenderStep();
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.name === 'betrieb') S.betrieb = t.value;
    else if (t.name === 'notiz') { S.notiz = t.value; var s = $('[data-summary]'); if (s) s.textContent = draftText(); }
  });

  window.addEventListener('hashchange', route);

  /* ---------- Start ---------- */
  fetch('catalog/catalog.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (cat) {
    C = cat; C.module.forEach(function (m) { M[m.id] = m; });
    renderNeeds(); renderLegend(); renderPacks(); renderFilters(); renderModules(); renderBpo(); renderBranches(); renderMatrix(); renderVision();
    $('[data-render=catalog-version]').textContent = 'Katalog ' + C.version + ' · Stand ' + new Date(C.stand).toLocaleDateString('de-DE');
    updateBadge();
    route();
  }).catch(function () {
    $('main').insertAdjacentHTML('afterbegin', '<div class="wrap"><div class="warn">Der Katalog konnte nicht geladen werden. Bitte die Vorschau über einen Webserver öffnen (nicht als Datei).</div></div>');
  });

})();
