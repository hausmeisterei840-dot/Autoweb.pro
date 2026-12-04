/* Details & Geheimnisse: Lichtfunken auf den Wegen, Sternschnuppen, Glühwürmchen, leuchtende Fenster,
   Goldstaub am Mauszeiger, Himmel nach echter Uhrzeit, Begrüßung, 5 versteckte Geheimnisse */
(function(){'use strict';
var D=document,H=D.documentElement,anim=H.classList.contains('anim'),mob=innerWidth<=760,fine=matchMedia('(pointer:fine)').matches;
var $=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
/* Uhrzeit: Begrüßung + Himmelsstimmung */
var h=new Date().getHours(),tod=h<5?'nacht':h<10?'morgen':h<17?'tag':h<21?'abend':'nacht';
H.classList.add('tod-'+tod);
var pre=$('.pre');if(pre){var g={morgen:'Guten Morgen',tag:'Guten Tag',abend:'Guten Abend',nacht:'Guten Abend'}[tod];pre.innerHTML='<span class="greet">'+g+'</span> · AUTO DS präsentiert'}
if(!anim)return;
/* 1 Lichtfunken wandern über die gestrichelten Wege */
$$('.scene svg.lp:not(.aq) path').forEach(function(p,k){var d=p.getAttribute('d'),svg=p.ownerSVGElement;
 for(var i=0;i<(mob?2:4);i++){var c=D.createElementNS(NS,'circle');c.setAttribute('r',i%2?'.28':'.42');c.setAttribute('class','spark');
  var m=D.createElementNS(NS,'animateMotion');m.setAttribute('dur',(9+k*3+i*1.7)+'s');m.setAttribute('repeatCount','indefinite');m.setAttribute('begin',(-i*2.6-k)+'s');m.setAttribute('path',d);if(i%2)m.setAttribute('keyPoints','1;0'),m.setAttribute('keyTimes','0;1'),m.setAttribute('calcMode','linear');
  c.appendChild(m);svg.appendChild(c)}});
/* 2 Glühwürmchen und Fensterlicht an jedem Haus */
$$('.scene .L.bob').forEach(function(l,k){if(!l.querySelector('img'))return;
 var lit=D.createElement('span');lit.className='lit';lit.style.animationDelay=(-k*1.37)+'s';lit.style.animationDuration=(3.2+(k%4)*.9)+'s';l.appendChild(lit);
 for(var i=0;i<(mob?2:4);i++){var f=D.createElement('i');f.className='ff';f.style.left=(10+((k*37+i*29)%80))+'%';f.style.top=(15+((k*53+i*41)%55))+'%';f.style.animationDelay=(-(k+i)*1.9)+'s';f.style.animationDuration=(5+((k+i)%5))+'s';l.appendChild(f)}});
/* 3 Sternschnuppen */
var sky=$('.world');function shoot(){var s=D.createElement('i');s.className='shoot';s.style.left=(10+Math.random()*70)+'%';s.style.top=(2+Math.random()*28)+'%';s.style.setProperty('--a',(18+Math.random()*20)+'deg');sky.appendChild(s);setTimeout(function(){s.remove()},1600);setTimeout(shoot,(mob?9000:5000)+Math.random()*9000)}
setTimeout(shoot,2500);
/* 4 Goldstaub am Mauszeiger (nur Maus, sparsam) */
if(fine&&!mob){var cv=D.createElement('canvas');cv.className='trail';D.body.appendChild(cv);var cx=cv.getContext('2d'),P=[],dpr=Math.min(devicePixelRatio||1,2),run=0;
 function rs(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr}rs();addEventListener('resize',rs);
 addEventListener('pointermove',function(e){if(P.length<70)P.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*.6,vy:Math.random()*.6+.2,l:1,r:Math.random()*1.6+.6});if(!run){run=1;requestAnimationFrame(tick)}},{passive:true});
 function tick(){cx.clearRect(0,0,cv.width,cv.height);for(var i=P.length-1;i>=0;i--){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.l-=.022;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l*.8;cx.fillStyle=i%3?'#ffe3a0':'#fff';cx.beginPath();cx.arc(p.x*dpr,p.y*dpr,p.r*dpr,0,6.283);cx.fill()}if(P.length)requestAnimationFrame(tick);else run=0}}
/* 5 Geheimnisse */
var KEY='awp-secrets',got={};try{got=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
var toast=D.createElement('p');toast.className='toast';toast.setAttribute('role','status');D.body.appendChild(toast);var tt;
var TXT={moon:'Der Mond arbeitet nachts mit. Ihre Website auch.',konami:'Goldregen! Sie kennen die alten Codes.',word:'Feuerwerk für Sie. Genau so soll sich eine gute Website anfühlen.',wanderer:'Der Wanderer winkt: „Auf geht’s, durchs Tor!“',compass:'Der Kompass zeigt Ihnen eine zufällige Welt.'};
function found(k){var n0=Object.keys(got).length;got[k]=1;try{localStorage.setItem(KEY,JSON.stringify(got))}catch(e){}var n=Object.keys(got).length;toast.innerHTML='<b>✦ Geheimnis '+(n>n0?'entdeckt':'wiedergefunden')+'</b> '+TXT[k]+' <small>('+n+' von 5)</small>';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},5200)}
function burst(x,y,n,gold){for(var i=0;i<n;i++){var s=D.createElement('i');s.className='spk'+(gold?' g':'');var a=Math.random()*6.283,r=60+Math.random()*120;s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');s.style.background='hsl('+(gold?40+Math.random()*15:Math.random()*360)+',90%,70%)';D.body.appendChild(s);setTimeout(function(e){e.remove()}.bind(null,s),1300)}}
/* Mond: 3x klicken */
var moon=D.createElement('button');moon.type='button';moon.className='moonhit';moon.tabIndex=-1;moon.setAttribute('aria-hidden','true');D.body.appendChild(moon);var mc=0,mt;
moon.addEventListener('click',function(e){mc++;clearTimeout(mt);mt=setTimeout(function(){mc=0},1200);burst(e.clientX,e.clientY,8,1);if(mc>=3){mc=0;H.classList.add('moonlit');setTimeout(function(){H.classList.remove('moonlit')},4000);found('moon')}});
addEventListener('scroll',function(){moon.style.display=scrollY>innerHeight*.6?'none':''},{passive:true});
/* Konami-Code und das Wort „geil“ */
var seq=[],K='ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a',typed='';
D.addEventListener('keydown',function(e){if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;seq.push(e.key);seq=seq.slice(-10);
 if(seq.join(' ').toLowerCase()===K.toLowerCase()){found('konami');for(var i=0;i<60;i++)setTimeout(function(){var s=D.createElement('i');s.className='rain';s.style.left=Math.random()*100+'vw';s.style.animationDuration=(1.6+Math.random()*1.4)+'s';D.body.appendChild(s);setTimeout(function(){s.remove()},3200)},i*40)}
 typed=(typed+e.key).slice(-4).toLowerCase();if(typed==='geil'){found('word');for(var j=0;j<5;j++)setTimeout(function(){burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.15+Math.random()*.4),26,0)},j*350)}});
/* Wanderer: 2 Sekunden darauf zeigen */
var hero=$('.scene[data-w="0"] .L.hero');if(hero){hero.classList.add('go');var ht,bub=D.createElement('span');bub.className='bubble';bub.textContent='Auf geht’s!';hero.appendChild(bub);
 hero.addEventListener('pointerenter',function(){ht=setTimeout(function(){hero.classList.add('wave');found('wanderer');setTimeout(function(){hero.classList.remove('wave')},3000)},1600)});hero.addEventListener('pointerleave',function(){clearTimeout(ht)});
 hero.addEventListener('click',function(){hero.classList.add('wave');found('wanderer');setTimeout(function(){hero.classList.remove('wave')},3000)})}
/* Kompass: Doppelklick springt in eine zufällige Welt */
var comp=$('.fr2');if(comp){comp.classList.add('go');comp.addEventListener('dblclick',function(){comp.classList.add('spin2');setTimeout(function(){comp.classList.remove('spin2');var w=['fabrik','stadt','bahnhof','kundenwelt','observatorium','atelier','schaltzentrale','preismarkt'];location.hash=w[Math.floor(Math.random()*w.length)]},900);found('compass')})}
})();
