/* AUTO-DS-Welt hinter dem Portal: 3D-Karussell aller Bausteine. Routen #auto-ds und #auto-ds-<name> */
(function(){'use strict';
var D=document,H=D.documentElement,rm=H.classList.contains('rm');
var W=[
 ['web','AutoWeb.pro','Websites & Online-Präsenz','Websites, Buchungen, Kundenportale und Sichtbarkeit für lokale Betriebe.',1],
 ['core','AUTO CORE','Fundament','Ein Konto, gemeinsame Daten und Schnittstellen für alle Bausteine.'],
 ['life-os','AUTO LIFE OS','Persönlich','Termine, Aufgaben und Alltag an einem Ort organisieren.'],
 ['control','AUTO CONTROL','Steuerung','Ein Leitstand, der alle Systeme eines Betriebs im Blick hat.'],
 ['automation','AUTO AUTOMATION','Abläufe','Wiederkehrende Aufgaben automatisch erledigen lassen.'],
 ['grow','AUTO GROW','Wachstum','Marketing, Reichweite und neue Kunden.'],
 ['store','AUTO STORE','Handel','Online-Shop, Bestellungen und Bezahlung.'],
 ['industry','AUTO INDUSTRY','Industrie','Digitale Werkzeuge für Produktion und Fertigung.'],
 ['enterprise','AUTO ENTERPRISE','Unternehmen','Lösungen für größere Firmen und verteilte Teams.'],
 ['bpo','AUTO BPO','Dienstleistung','Geschäftsprozesse zuverlässig auslagern.'],
 ['economy','AUTO ECONOMY','Wirtschaft','Zahlen, Finanzen und Auswertungen verständlich machen.'],
 ['network','AUTO NETWORK','Netzwerk','Betriebe, Partner und Kunden miteinander verbinden.'],
 ['trust','AUTO TRUST','Vertrauen','Sicherheit, Datenschutz und Nachweise.'],
 ['protocol','AUTO PROTOCOL','Standards','Gemeinsame Regeln, damit alles zusammenspielt.'],
 ['reality','AUTO REALITY','Erlebnis','3D-, AR- und virtuelle Welten für Marken.'],
 ['academy','AUTO ACADEMY','Lernen','Schulungen und Wissen für Teams.'],
 ['research','AUTO RESEARCH','Forschung','Neue Technologien erproben, bevor sie gebraucht werden.'],
 ['ventures','AUTO VENTURES','Beteiligungen','Neue Unternehmen mit aufbauen.']];
var N=W.length,step=360/N,esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var ov=D.createElement('section');ov.className='ads';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','ads-h');
ov.innerHTML='<div class="ads-sky"></div><img class="ads-ring" src="img/gateway.webp" alt="" decoding="async">'+
 '<header class="ads-top"><a class="ads-brand" href="#auto-ds">AUTO <b>DS</b></a><span class="ads-sub">Das Archipel · 18 Bausteine</span><span class="sp"></span><a class="btn ghost ads-back" href="#eingang">Zurück zu AutoWeb.pro</a></header>'+
 '<div class="ads-intro"><p class="ads-k">Willkommen hinter dem Tor</p><h2 id="ads-h">Eine Plattform. Achtzehn Welten.</h2><p>AutoWeb.pro ist heute verfügbar. Die anderen Welten sind in Planung. Drehen Sie das Karussell und entdecken Sie, was kommt.</p></div>'+
 '<div class="ads-stage"><div class="ads-ring3d"></div></div>'+
 '<div class="ads-ctrl"><button class="ads-nav prev" type="button" aria-label="Vorherige Welt">←</button><div class="ads-detail" aria-live="polite"></div><button class="ads-nav next" type="button" aria-label="Nächste Welt">→</button></div>'+
 '<p class="ads-note">Beschreibungen der Konzeptwelten sind Entwürfe. Heute verfügbar: AutoWeb.pro.</p>';
D.body.appendChild(ov);
var ring=ov.querySelector('.ads-ring3d'),det=ov.querySelector('.ads-detail');
ring.innerHTML=W.map(function(w,i){var m=w[1].replace('AUTO ','').replace('AutoWeb.pro','WEB');return '<a class="ac'+(w[4]?' live':'')+'" href="#auto-ds-'+w[0]+'" data-i="'+i+'" aria-label="'+esc(w[1])+'"><span class="am">'+esc(m.split(' ').map(function(x){return x[0]}).join('').slice(0,2))+'</span><b>'+esc(w[1])+'</b><small>'+esc(w[2])+'</small><em>'+(w[4]?'Heute verfügbar':'Konzept')+'</em></a>'}).join('');
var cards=[].slice.call(ring.children),rot=0,target=0,idx=0,raf=0,R=0;
function layout(){var cw=cards[0].offsetWidth||220;R=Math.round((cw/2+14)/Math.tan(Math.PI/N));cards.forEach(function(c,i){c.style.transform='rotateY('+(i*step)+'deg) translateZ('+R+'px)'});ring.style.setProperty('--R',R+'px')}
function paint(){ring.style.transform='translateZ(-'+R+'px) rotateY('+(-rot)+'deg)';
 cards.forEach(function(c,i){var d=((i*step-rot)%360+540)%360-180,a=Math.abs(d);c.style.opacity=(a>100?0.12:1-a/115).toFixed(2);c.classList.toggle('front',a<step/2);c.tabIndex=a<step/2?0:-1})}
function tick(){raf=0;rot+=(target-rot)*(rm?1:.12);if(Math.abs(target-rot)<.05)rot=target;paint();if(rot!==target)raf=requestAnimationFrame(tick)}
function to(i,push){idx=(i%N+N)%N;var want=idx*step,cur=((target%360)+360)%360,diff=((want-cur+540)%360)-180;target+=diff;if(!raf)raf=requestAnimationFrame(tick);
 var w=W[idx];det.innerHTML='<p class="ads-cat">'+esc(w[2])+' · '+(w[4]?'<span class="ok">Heute verfügbar</span>':'<span>Konzept – in Planung</span>')+'</p><h3>'+esc(w[1])+'</h3><p>'+esc(w[3])+'</p>'+(w[4]?'<a class="btn gold" href="#eingang">AutoWeb.pro betreten <i>→</i></a> <a class="btn ghost" href="#portal">Projekt anfragen</a>':'<a class="btn ghost" href="#portal">Interesse melden</a>');
 if(push&&location.hash!=='#auto-ds-'+w[0])history.replaceState(null,'','#auto-ds-'+w[0])}
ov.querySelector('.prev').addEventListener('click',function(){to(idx-1,1)});ov.querySelector('.next').addEventListener('click',function(){to(idx+1,1)});
ring.addEventListener('click',function(e){var c=e.target.closest('.ac');if(!c)return;var i=+c.dataset.i;if(i!==idx){e.preventDefault();to(i,1)}else if(W[i][4]){e.preventDefault();location.hash='eingang'}});
// Ziehen und Mausrad
var drag=null;ov.querySelector('.ads-stage').addEventListener('pointerdown',function(e){drag={x:e.clientX,r:target,m:0};e.currentTarget.setPointerCapture(e.pointerId)});
ov.querySelector('.ads-stage').addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(dx));target=drag.r-dx*.25;if(!raf)raf=requestAnimationFrame(tick)});
ov.querySelector('.ads-stage').addEventListener('pointerup',function(){if(!drag)return;var moved=drag.m>6;drag=null;if(moved)to(Math.round(target/step),1)});
var wt;ov.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)+Math.abs(e.deltaX)<4)return;e.preventDefault();clearTimeout(wt);target+=(e.deltaY+e.deltaX)*.12;if(!raf)raf=requestAnimationFrame(tick);wt=setTimeout(function(){to(Math.round(target/step),1)},140)},{passive:false});
D.addEventListener('keydown',function(e){if(ov.hidden)return;if(e.key==='ArrowRight'){e.preventDefault();to(idx+1,1)}else if(e.key==='ArrowLeft'){e.preventDefault();to(idx-1,1)}else if(e.key==='Escape'){e.preventDefault();location.hash='eingang'}});
var last=null;
function route(){var h=location.hash.slice(1),m=/^auto-ds(?:-([a-z-]+))?$/.exec(h);
 if(!m){if(!ov.hidden){ov.classList.remove('in');H.classList.remove('ads-open');setTimeout(function(){ov.hidden=true},rm?0:500);if(last&&last.focus)last.focus()}return}
 if(ov.hidden){last=D.activeElement;ov.hidden=false;H.classList.add('ads-open');layout();void ov.offsetWidth;ov.classList.add('in');setTimeout(function(){ov.querySelector('h2').setAttribute('tabindex','-1');ov.querySelector('h2').focus({preventScroll:true})},60)}
 var i=0;if(m[1])W.forEach(function(w,k){if(w[0]===m[1])i=k});else if(!ov.dataset.seen)i=1;
 ov.dataset.seen=1;to(i,0)}
addEventListener('hashchange',route);addEventListener('resize',function(){if(!ov.hidden){layout();paint()}});
// Einstiege im Tor-Abschnitt
var tp=D.querySelector('#tor .panel');if(tp){var c=tp.querySelector('.ctas');var a=D.createElement('a');a.className='btn gold';a.href='#auto-ds';a.innerHTML='AUTO-DS-Welt betreten <i>→</i>';if(c)c.insertBefore(a,c.firstChild)}
[].forEach.call(D.querySelectorAll('#tor .cw button'),function(b){var n=b.textContent.trim();W.forEach(function(w){if(w[1]===n)b.addEventListener('click',function(){location.hash='auto-ds-'+w[0]})})});
route();
})();
