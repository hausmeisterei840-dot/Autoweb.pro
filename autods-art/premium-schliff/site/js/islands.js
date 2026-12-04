/* Punkt 3: drei begehbare Inseln mit teilbarem Link (#insel-…), Browser-Zurück und ruhiger Ansicht ohne Kameraflug */
(function(){'use strict';
var D=document,H=D.documentElement;
var I={
 websites:{t:'Websites',img:'img/studio.webp',sec:'fabrik',lede:'Im Glasatelier entstehen Websites: erst der Entwurf, dann die fertige Seite, die schnell auf Handy und Desktop läuft.',
  o:[{k:'glashaus',n:'Glasatelier',x:45,y:26,h:'Entwicklung',p:'Saubere, schnelle Websites, für das Handy zuerst gedacht.'},
     {k:'staffelei',n:'Staffelei',x:62,y:44,h:'Design',p:'Ein Auftritt, der zu Ihrem Betrieb passt, statt einer Vorlage von der Stange. Im Atelier können Sie vier Designrichtungen ausprobieren.',a:['atelier','Designrichtungen ausprobieren']},
     {k:'palette',n:'Farbpalette',x:85,y:46,h:'Farben, Logo, Schrift',p:'Farben, Logos, Typografie und Layouts, abgestimmt auf Ihre Marke.'},
     {k:'farbfall',n:'Farbwasserfall',x:24,y:66,h:'Hosting & Pflege',p:'Wir halten die Seite aktuell: Pflege für 19 € im Monat (Preise vorläufig).',a:['preismarkt','Preise ansehen']}]},
 buchungen:{t:'Buchungen',img:'img/station.webp',sec:'bahnhof',lede:'Im Buchungsbahnhof fahren Termine pünktlich ab: online buchen, reservieren, bestätigen und erinnern, rund um die Uhr.',
  o:[{k:'uhrenturm',n:'Uhrenturm',x:56,y:10,h:'Verfügbarkeit',p:'Kunden sehen freie Zeiten sofort und buchen ohne Telefon-Pingpong.'},
     {k:'tafel',n:'Abfahrtstafel',x:9,y:26,h:'Mitarbeiterkalender',p:'Alle Termine und Mitarbeiter auf einen Blick.'},
     {k:'halle',n:'Bahnhofshalle',x:32,y:22,h:'Online-Buchung & Reservierungen',p:'Termine und Tische direkt auf Ihrer Website buchen lassen.',a:['bahnhof','Probefahrt in der Buchungsdemo']},
     {k:'zug',n:'Zug',x:86,y:28,h:'Bestätigungen & Erinnerungen',p:'Bestätigung und Erinnerung gehen automatisch per E-Mail raus.'}]},
 kundenportale:{t:'Kundenportale',img:'img/customer.webp',sec:'kundenwelt',lede:'In der Kundenwelt kommen Anfragen geordnet an, Dokumente landen am richtigen Ort, und ein Assistent beantwortet einfache Fragen.',
  o:[{k:'butler',n:'Roboter-Butler',x:33,y:46,h:'KI-Chatbot',p:'Ein Assistent beantwortet einfache Fragen, auch nachts.',a:['kundenwelt','Beispielchat ausprobieren']},
     {k:'postfach',n:'Postfach',x:48,y:48,h:'Anfragen & Kontaktformulare',p:'Anfragen kommen geordnet an statt verstreut im Postfach.'},
     {k:'rohrpost',n:'Rohrpost',x:62,y:22,h:'Dokumentenaustausch',p:'Dokumente sicher austauschen, ohne E-Mail-Anhänge.'},
     {k:'turm',n:'Portalturm',x:30,y:14,h:'Kundenkonten',p:'Ihre Kunden haben einen eigenen Bereich mit ihren Daten und Unterlagen.'}]}
};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var ov=D.createElement('section');ov.className='isl';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','isl-h');
ov.innerHTML='<div class="isl-top"><nav class="crumb" aria-label="Pfad"></nav><a class="btn ghost isl-back" href="#eingang">← Zurück zur Welt</a></div>'+
 '<div class="isl-body"><div class="isl-art"><img alt=""><div class="hs"></div></div><div class="isl-info"><p class="eyb">Insel</p><h2 id="isl-h"></h2><p class="lede"></p><ul class="isl-list"></ul><div class="isl-card" aria-live="polite"></div><div class="isl-more"></div></div></div>';
D.body.appendChild(ov);
var img=ov.querySelector('.isl-art img'),hs=ov.querySelector('.hs'),list=ov.querySelector('.isl-list'),card=ov.querySelector('.isl-card'),crumb=ov.querySelector('.crumb'),more=ov.querySelector('.isl-more'),back=ov.querySelector('.isl-back'),last=null,cur='';
function parse(){var h=location.hash.slice(1),m=/^insel-(websites|buchungen|kundenportale)(?:-([a-z]+))?$/.exec(h);return m?{i:m[1],o:m[2]||''}:null}
function render(){var r=parse();
 if(!r){if(!ov.hidden){ov.hidden=true;H.classList.remove('isl-open');if(last&&last.focus)last.focus()}cur='';return}
 var d=I[r.i];if(ov.hidden){last=D.activeElement;ov.hidden=false;H.classList.add('isl-open')}
 if(cur!==r.i){cur=r.i;img.src=d.img;img.alt=d.t+'-Insel';ov.querySelector('h2').textContent=d.t;ov.querySelector('.lede').textContent=d.lede;
  hs.innerHTML=d.o.map(function(o){return '<a class="spot" href="#insel-'+r.i+'-'+o.k+'" style="left:'+o.x+'%;top:'+o.y+'%" aria-label="'+esc(o.n+': '+o.h)+'"><i></i><span>'+esc(o.n)+'</span></a>'}).join('');
  list.innerHTML=d.o.map(function(o){return '<li><a href="#insel-'+r.i+'-'+o.k+'"><b>'+esc(o.h)+'</b><span>'+esc(o.n)+'</span></a></li>'}).join('');
  more.innerHTML='<a class="btn gold" href="#portal">Projekt anfragen</a><a class="btn ghost" href="#'+d.sec+'">Zur Welt „'+esc(d.t)+'“</a>';
  ov.classList.remove('land');void ov.offsetWidth;ov.classList.add('land');}
 var o=d.o.filter(function(x){return x.k===r.o})[0];
 [].forEach.call(ov.querySelectorAll('[href^="#insel-"]'),function(a){a.setAttribute('aria-current',o&&a.getAttribute('href')==='#insel-'+r.i+'-'+o.k?'true':'false')});
 card.innerHTML=o?'<p class="tk-h">'+esc(o.n)+'</p><h3>'+esc(o.h)+'</h3><p>'+esc(o.p)+'</p>'+(o.a?'<a href="#'+o.a[0]+'">'+esc(o.a[1])+' →</a>':''):'<p class="hint2">Tippen Sie auf einen leuchtenden Punkt oder wählen Sie einen Bereich aus der Liste.</p>';
 crumb.innerHTML='<a href="#eingang">AutoWeb.pro</a> › <a href="#insel-'+r.i+'">'+esc(d.t)+'</a>'+(o?' › <span>'+esc(o.n)+'</span>':'');
 back.setAttribute('href',o?'#insel-'+r.i:'#'+d.sec);back.textContent=o?'← Zurück zur Insel':'← Zurück zur Welt';
 hs.classList.toggle('pick',!!o);(o?card:ov.querySelector('h2')).setAttribute('tabindex','-1');
 setTimeout(function(){(o?card:ov.querySelector('h2')).focus({preventScroll:true});if(o&&innerWidth<=760)card.scrollIntoView({block:'center',behavior:H.classList.contains('rm')?'auto':'smooth'})},30);
}
addEventListener('hashchange',render);
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden){e.preventDefault();location.hash=back.getAttribute('href').slice(1)}});
// Einstiege: Plaketten der Startszene und Knöpfe in den Weltpanels
var map={'Websites':'websites','Buchungen':'buchungen','Kundenportale':'kundenportale'};
[].forEach.call(D.querySelectorAll('.scene[data-w="0"] .L'),function(l){var p=l.querySelector('.plq');if(!p||!map[p.textContent])return;l.classList.add('go');l.addEventListener('click',function(){location.hash='insel-'+map[p.textContent]})});
[['fabrik','websites'],['atelier','websites'],['bahnhof','buchungen'],['kundenwelt','kundenportale']].forEach(function(x){var pn=D.querySelector('#'+x[0]+' .panel');if(!pn)return;var a=D.createElement('a');a.className='btn ghost enter';a.href='#insel-'+x[1];a.textContent='Insel „'+I[x[1]].t+'“ betreten →';var c=pn.querySelector('.ctas');if(c)c.appendChild(a);else{var d=D.createElement('div');d.className='ctas';d.appendChild(a);var still=pn.querySelector('.still');pn.insertBefore(d,still||null)}});
render();
})();
