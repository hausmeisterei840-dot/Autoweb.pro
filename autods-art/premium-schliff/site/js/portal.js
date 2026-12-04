/* Leuchtendes, fließendes Portal im Tor. Klick = Flug durchs Tor zu AUTO DS (#tor) */
(function(){'use strict';
var D=document,H=D.documentElement,gate=D.querySelector('.scene[data-w="0"] .L.gate');if(!gate)return;
var NS='http://www.w3.org/2000/svg';
var svg=D.createElementNS(NS,'svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.setAttribute('aria-hidden','true');svg.style.position='absolute';
svg.innerHTML='<filter id="fluid" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="7" result="n"><animate attributeName="baseFrequency" dur="14s" values="0.012 0.02;0.02 0.012;0.012 0.02" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>';
D.body.appendChild(svg);
var p=D.createElement('div');p.className='portal';p.setAttribute('title','Durchs Tor zu AUTO DS');
p.innerHTML='<div class="pf"><i class="v1"></i><i class="v2"></i><i class="v3"></i></div><b class="core"></b><span class="ptip">Durchs Tor zu AUTO DS</span>';
for(var i=0;i<14;i++){var s=D.createElement('em');s.style.setProperty('--a',(i*25.7)+'deg');s.style.animationDelay=(-i*.37)+'s';s.style.animationDuration=(2.4+(i%4)*.5)+'s';p.appendChild(s)}
gate.appendChild(p);
var warp=D.createElement('div');warp.className='warp';warp.innerHTML='<div class="wv"></div><p>AUTO DS</p>';D.body.appendChild(warp);
function go(x,y){if(H.classList.contains('warping'))return;warp.style.setProperty('--x',x+'px');warp.style.setProperty('--y',y+'px');H.classList.add('warping');
 var rm=H.classList.contains('rm');setTimeout(function(){location.hash='tor';var t=D.getElementById('tor');if(t)scrollTo(0,t.offsetTop+innerHeight*.2)},rm?50:1100);
 setTimeout(function(){H.classList.remove('warping')},rm?400:2300)}
p.addEventListener('click',function(e){go(e.clientX,e.clientY)});
// sanftes Mitziehen zur Maus
p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();p.style.setProperty('--px',((e.clientX-r.left)/r.width*100)+'%');p.style.setProperty('--py',((e.clientY-r.top)/r.height*100)+'%')});
// auch per Tastatur erreichbar: der Knopf im Startbereich
var hp=D.querySelector('.hero-p .ctas');if(hp){var a=D.createElement('a');a.href='#tor';a.className='sr';a.textContent='Durchs Tor zu AUTO DS';a.addEventListener('click',function(e){e.preventDefault();go(innerWidth/2,innerHeight*.6)});hp.appendChild(a)}
})();
