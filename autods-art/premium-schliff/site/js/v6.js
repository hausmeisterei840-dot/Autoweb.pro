(function(){
'use strict';
var D=document,H=D.documentElement,anim=H.classList.contains('anim');
var $=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))};
var vw=innerWidth,vh=innerHeight,mob=vw<=760;
var secs=$$('main .w'),tops=[],hs=[];
var scenes=$$('.scene'),layers=scenes.map(function(s){return $$('.L',s).map(function(e){return{e:e,p:e.getAttribute('data-p').split(',').map(Number),d:parseFloat(e.getAttribute('data-d'))||1,x:0,y:0}})});
var dock=$$('.dock a'),hint=$('.hint');
var mx=0,my=0,tmx=0,tmy=0;
function measure(){
  vw=innerWidth;vh=innerHeight;mob=vw<=760;
  tops=secs.map(function(s){return s.getBoundingClientRect().top+scrollY});
  hs=secs.map(function(s){return s.offsetHeight});
  layers.forEach(function(ls){ls.forEach(function(l){
    var p=l.p,x=mob?p[3]:p[0],y=mob?p[4]:p[1],w=mob?p[5]:p[2];
    var el=l.e;
    if(el.classList.contains('lp')){el.style.width=vw+'px';el.style.height=vh+'px';l.x=0;l.y=0;l.cx=vw/2;l.cy=vh/2;return}
    el.style.width=(w*vw/100)+'px';
    if(el.classList.contains('glow')) el.style.height=(w*vw/100)+'px';
    var r=el.offsetHeight||w*vw/100;
    l.x=x*vw/100-(w*vw/100)/2;l.y=y*vh/100-r/2;l.cx=x*vw/100;l.cy=y*vh/100;
    el.style.left=l.x+'px';el.style.top=l.y+'px';
  })});
}
// Bilder bei Bedarf laden
function load(root){$$('img[data-src]',root).forEach(function(i){var s=i.getAttribute('data-src');if(mob&&/(factory|station|customer|observatory|control|market|portal|gateway|studio|gate|hero|whale|face)\.webp$/.test(s))s=s.replace('.webp','-m.webp');i.src=s;i.removeAttribute('data-src');i.addEventListener('load',function(){if(i.closest('.L'))measure()},{once:true})})}
var loaded={};
function want(i){if(i<0||i>10||loaded[i])return;loaded[i]=1;load(scenes[i])}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function clamp(v,a,b){return v<a?a:v>b?b:v}
var sy=scrollY;
function G(){
  var y=sy,i=0;for(var k=0;k<secs.length;k++){if(y>=tops[k]-1)i=k}
  var f=clamp((y-tops[i])/Math.max(1,hs[i]-(i===secs.length-1?vh:0)),0,1.2);
  return {g:i+Math.min(f,i===secs.length-1?0.65:1),i:i,f:f};
}
var clouds=$$('.cl'),cph=clouds.map(function(_,k){return{ph:k/clouds.length,x:((k*37)%100)/100,y:.25+((k*53)%60)/100}});
var whale=$('.whale'),face=$('.face'),b1=$('.b1'),b2=$('.b2'),sky=$('.sky img'),fgs=$$('.fgp'),bulb=$('.bulb2');
var last=-1,cur=-1;
function frame(){
  raf=0;
  mx+=(tmx-mx)*.08;my+=(tmy-my)*.08;
  var dy=scrollY-sy;sy=Math.abs(dy)<.5||!anim?scrollY:sy+dy*.16;
  var st=G(),g=st.g;
  if(st.i!==cur){cur=st.i;dock.forEach(function(a,k){a.setAttribute('aria-current',k===cur?'true':'false')});want(cur);want(cur+1);want(cur-1);want(cur+2)}
  if(hint)hint.classList.toggle('off',scrollY>vh*.3);
  if(anim){
    for(var s=0;s<scenes.length;s++){
      var d=g-s,el=scenes[s];
      if(d<-.32||d>1.02){if(el.style.visibility!=='hidden')el.style.visibility='hidden';continue}
      el.style.visibility='visible';
      var S,op,lift;
      if(d<0){var a=ease((d+.32)/.32);S=.42+.58*a;op=a;lift=(1-a)*vh*.06}
      else if(d<.68){S=1+.16*(d/.68);op=1;lift=-d*vh*.03}
      else{var b=(d-.68)/.34;S=1.16+3.4*b*b;op=1-Math.pow(clamp(b,0,1),1.4);lift=-vh*.02}
      var ls=layers[s];
      for(var n=0;n<ls.length;n++){
        var l=ls[n],sl=1+(S-1)*l.d,dx=(l.cx-vw/2)*(sl-1)+mx*l.d*14,dy=(l.cy-vh*.5)*(sl-1)+lift*l.d+my*l.d*10;
        l.e.style.transform='translate3d('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px,0) scale('+sl.toFixed(4)+')';
        l.e.style.opacity=op.toFixed(3);
      }
    }
    // Himmel
    sky.style.transform='translate3d('+(mx*-8)+'px,'+(g*-0.25*vh/10+my*-6).toFixed(1)+'px,0) scale(1.04)';
    // Wolkenflug
    var tr=st.f>.6&&st.i<10?clamp((st.f-.6)/.25,0,1)*clamp((1.05-st.f)/.15,0,1):0;
    for(var c=0;c<clouds.length;c++){
      var p=cph[c],z=(g*1.15+p.ph)%1,sc=.25+z*z*z*5.5,o=(z<.2?z/.2:z>.8?(1-z)/.2:1)*(.1+.75*tr)*(mob?.8:1);
      var cx=(p.x-.5)*vw*(.6+z*2.2)+vw/2-160,cy=(p.y-.5)*vh*(.5+z*1.6)+vh*.55-110;
      clouds[c].style.transform='translate3d('+cx.toFixed(0)+'px,'+cy.toFixed(0)+'px,0) scale('+sc.toFixed(3)+')';
      clouds[c].style.opacity=o.toFixed(3);
    }
    // Wal, Gesicht, Ballons
    if(whale){var wx=(1.15-(g-.8)/4.2)*vw;whale.style.transform='translate3d('+wx.toFixed(0)+'px,'+(Math.sin(g*2)*20+my*-8).toFixed(0)+'px,0)'+(whale.classList.contains('go')?' scale(.6)':'');whale.style.opacity=(g>.5&&g<5.5)?1:0}
    if(face){face.style.opacity=(g<2.6?(.75-g*.2):g>8.5?.55:0).toFixed(2);face.style.transform='translate3d('+(mx*-5)+'px,'+(-g*30)+'px,0) scale('+(1+g*.05)+')'}
    var by=((g*0.17)%1);
    if(b1){b1.style.transform='translate3d('+(vw*.78+mx*-12)+'px,'+((1-by)*vh*1.1-vh*.15).toFixed(0)+'px,0)'}
    if(b2){b2.style.transform='translate3d('+(vw*.18)+'px,'+((1-((by+.5)%1))*vh*1.1-vh*.15).toFixed(0)+'px,0)'}
    // Vordergrund rauscht vorbei
    var ff=st.f>.66&&st.i<10?clamp((st.f-.66)/.3,0,1):0,fin=st.f<.12&&st.i>0?1-st.f/.12:0;
    var fs=1+ff*ff*1.4+fin*.6,fo=1-ff*.95-fin*.7;
    fgs.forEach(function(e,k){var side=k<2?-1:1;e.style.transform='translate3d('+(side*ff*vw*.25+mx*-28*(k%2?1.2:1))+'px,'+(ff*vh*.2+Math.sin(g*3+k)*10)+'px,0) scale('+fs.toFixed(3)+')';e.style.opacity=clamp(fo,0,1).toFixed(2)});
  }
  if(Math.abs(tmx-mx)>.002||Math.abs(tmy-my)>.002||sy!==scrollY)req();
}
var raf=0;function req(){if(!raf)raf=requestAnimationFrame(frame)}
// Staub
function dust(){
  var cv=$('.dust');if(!cv||!anim)return;var cx=cv.getContext('2d'),N=mob?14:80,P=[],dpr=Math.min(devicePixelRatio||1,mob?1.5:2);
  function rs(){cv.width=vw*dpr;cv.height=vh*dpr}rs();addEventListener('resize',rs);
  for(var i=0;i<N;i++)P.push({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.4,v:Math.random()*.0004+.0001,t:Math.random()*6});
  var vis=true;D.addEventListener('visibilitychange',function(){vis=!D.hidden;if(vis)requestAnimationFrame(tick)});
  var lt=0;function tick(ts){if(!vis)return;if(mob&&ts-lt<33){requestAnimationFrame(tick);return}lt=ts;cx.clearRect(0,0,cv.width,cv.height);
    for(var i=0;i<N;i++){var p=P[i];p.y-=p.v;if(p.y<-.02)p.y=1.02;var a=.35+.35*Math.sin(ts/900+p.t);
      cx.beginPath();cx.fillStyle='rgba(255,'+(200+((i*7)%40))+',120,'+a.toFixed(2)+')';cx.arc((p.x+Math.sin(ts/4000+p.t)*.01)*cv.width,p.y*cv.height,p.r*dpr,0,6.283);cx.fill()}
    requestAnimationFrame(tick)}
  requestAnimationFrame(tick);
}
// Init
function init(){
  load($('.far'));load($('.clouds'));load($('.fg'));
  measure();want(0);want(1);req();dust();
  addEventListener('scroll',req,{passive:true});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){measure();req()},120)});
  addEventListener('load',function(){measure();req()});
  if(!mob&&anim)addEventListener('pointermove',function(e){tmx=e.clientX/vw-.5;tmy=e.clientY/vh-.5;req()},{passive:true});
}
init();
// Dock-Navigation: sanft, Reduced Motion = sofort
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href').slice(1),t=D.getElementById(id);if(!t)return;e.preventDefault();var dl=a.closest('dialog');if(dl)dl.close();var k=secs.indexOf(t),y=k>=0?tops[k]+(k===0?0:Math.min(vh*.02,hs[k]*.02)):t.getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:H.classList.contains('rm')?'auto':'smooth'});history.replaceState(null,'','#'+id);var f=t.querySelector('h1,h2');if(f){f.setAttribute('tabindex','-1');setTimeout(function(){f.focus({preventScroll:true})},H.classList.contains('rm')?0:900)}})});
// Weltkarte
var mapd=$('.mapd');$('.map').addEventListener('click',function(){mapd.showModal()});
$$('.dlg .close').forEach(function(b){b.addEventListener('click',function(){b.closest('dialog').close()})});
$$('.dlg').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()})});
// Vollbild
var fsb=$('.fs');if(fsb&&H.requestFullscreen&&D.fullscreenEnabled){fsb.hidden=false;fsb.addEventListener('click',function(){if(D.fullscreenElement)D.exitFullscreen();else H.requestFullscreen().catch(function(){})})}
// Klang (nur nach Klick, WebAudio, keine Datei)
var ac=null,master=null,snd=$('.snd');
function startSound(){
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
  ac=new C();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
  [110,164.8,220,277.2].forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type=i%2?'triangle':'sine';o.frequency.value=f;g.gain.value=.05/(i+1);l.frequency.value=.05+i*.03;lg.gain.value=.03/(i+1);l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);o.start();l.start()});
  var len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),ch=buf.getChannelData(0);for(var i=0;i<len;i++)ch[i]=Math.random()*2-1;
  var n=ac.createBufferSource();n.buffer=buf;n.loop=true;var bp=ac.createBiquadFilter();bp.type='lowpass';bp.frequency.value=420;var ng=ac.createGain();ng.gain.value=.05;n.connect(bp);bp.connect(ng);ng.connect(master);n.start();
  return true;
}
function chime(f){if(!ac||snd.getAttribute('aria-pressed')!=='true')return;var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.12,ac.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.6);o.connect(g);g.connect(master);o.start();o.stop(ac.currentTime+1.7)}
snd.addEventListener('click',function(){var on=snd.getAttribute('aria-pressed')!=='true';if(on&&!ac&&!startSound())return;snd.setAttribute('aria-pressed',on?'true':'false');if(ac){if(on)ac.resume();master.gain.cancelScheduledValues(ac.currentTime);master.gain.linearRampToValueAtTime(on?.5:0,ac.currentTime+1.2)}});
// Ostereier
var found={},msg=$('.eggmsg'),mt;
var EG={whale:'Sie haben den Himmelswal gefunden. Er trägt Ihre Website sicher durch jede Nacht.',face:'Der Wächter der Wolken öffnet ein Auge: Gute Websites schlafen nie.',balloon:'Ballon losgelassen! Ideen steigen hier schneller als Preise.',bulb:'Licht an. Jede gute Website beginnt mit einer Idee.'};
function egg(k){if(!found[k]){found[k]=1;chime(660)}var n=Object.keys(found).length;$('.eggn').textContent=n;msg.textContent=EG[k]+' ('+n+' von 4 Geheimnissen)';msg.classList.add('show');clearTimeout(mt);mt=setTimeout(function(){msg.classList.remove('show')},4200)}
$$('.egg').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-egg');egg(k);if(k==='whale'){whale.classList.add('go');setTimeout(function(){whale.classList.remove('go')},2500)}if(k==='bulb')bulb.classList.toggle('on');if(k==='balloon'&&b.animate)b.firstChild.animate([{transform:'translateY(0)'},{transform:'translateY(-60vh)'}],{duration:2400,easing:'ease-in'});req()})});
// Fabrik: Skizze -> Website
var skb=$('.sk-btn'),mor=$$('.morph');if(skb)skb.addEventListener('click',function(){var on=skb.getAttribute('aria-pressed')!=='true';skb.setAttribute('aria-pressed',on);mor.forEach(function(m){m.classList.toggle('done',on)});$$('.spin img').forEach(function(i){i.style.animationDuration=on?'4s':''});chime(523)});
// Stadt
var cd=JSON.parse($('#citydata').textContent),cdlg=$('.cityd');
$$('.bbtn').forEach(function(b){b.addEventListener('click',function(){var c=cd[+b.getAttribute('data-c')];$('#ct',cdlg).textContent=c.t;$('.ch',cdlg).textContent='Willkommen – '+c.t+' Muster';$('.url',cdlg).textContent=c.t.toLowerCase().replace(/[^a-zäöü]+/g,'-')+'-muster.de';var ul=$('.cf2',cdlg);ul.innerHTML='';c.f.forEach(function(x){var li=D.createElement('li');li.textContent=x;ul.appendChild(li)});cdlg.showModal();chime(587)})});
// Buchung
var day='Mo';$$('.days button').forEach(function(b){b.addEventListener('click',function(){$$('.days button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');day=b.textContent;$$('.slots button').forEach(function(x){x.setAttribute('aria-pressed','false')});var o=$('.tk-out');if(o){o.classList.remove('ok');o.textContent='Tag '+day+' gewählt. Jetzt eine Uhrzeit wählen.'}})});
var out=$('.tk-out');$$('.slots button').forEach(function(b){b.addEventListener('click',function(){$$('.slots button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');out.classList.add('ok');out.textContent='🎫 Ticket: '+day+', '+b.textContent+' Uhr – reserviert (Demo). Bestätigung und Erinnerung würden automatisch per E-Mail kommen.';chime(784)})});
// Chat
var msgs=$('.msgs');$$('.qs button').forEach(function(b){b.addEventListener('click',function(){var a=D.createElement('li');a.className='me';a.textContent=b.textContent;msgs.appendChild(a);setTimeout(function(){var r=D.createElement('li');r.className='bot';r.textContent=b.getAttribute('data-a');msgs.appendChild(r);msgs.scrollTop=msgs.scrollHeight},500);msgs.scrollTop=msgs.scrollHeight})});
// Teleskop
var lb=$('.lens-btn'),lv=$('#lensv');lb.addEventListener('click',function(){var o=lv.hidden;lv.hidden=!o;lb.setAttribute('aria-expanded',o);lb.textContent=o?'Teleskop schließen':'Durchs Teleskop schauen';chime(698)});
// Atelier
var mock=$('.mock');$$('.dirs button').forEach(function(b){b.addEventListener('click',function(){$$('.dirs button').forEach(function(x){x.setAttribute('aria-checked','false')});b.setAttribute('aria-checked','true');mock.className='mock d-'+b.getAttribute('data-d')})});
// Konzeptwelten
$$('.cw button').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');msg.textContent=b.textContent+': Konzeptwelt – in Planung, noch nicht verfügbar.';msg.classList.add('show');clearTimeout(mt);mt=setTimeout(function(){msg.classList.remove('show')},3000)})});
// Konfigurator
var form=$('.cf'),sumt=$('.sumt'),pc=$('.pc');
function val(n){var e=form.elements[n];return e?String(e.value||'').trim():''}
function summary(){var f=$$('input[name=funktion]:checked',form).map(function(i){return i.value}),d=($('input[name=design]:checked',form)||{}).value||'';pc.textContent=val('seiten');
  var L=['PROJEKTANFRAGE AutoWeb.pro','Branche: '+(val('branche')||'–'),'Firma: '+(val('firma')||'–'),'Funktionen: '+(f.join(', ')||'–'),'Designrichtung: '+(d||'–'),'Seitenanzahl: ca. '+val('seiten'),'Budget: '+(val('budget')||'–'),'Kontakt: '+([val('name'),val('email'),val('tel')].filter(Boolean).join(' · ')||'–')];
  if(val('msg'))L.push('Nachricht: '+val('msg'));sumt.textContent=L.join('\n');}
form.addEventListener('input',summary);form.addEventListener('change',summary);
form.addEventListener('submit',function(e){e.preventDefault();summary();var ok=val('email')&&/.+@.+\..+/.test(val('email'));sumt.textContent+='\n\n'+(ok?'✔ Zusammenfassung fertig. (Vorschau – nicht gesendet)':'Bitte noch eine gültige E-Mail angeben.');chime(880);if(mob)$('.sum').scrollIntoView({behavior:H.classList.contains('rm')?'auto':'smooth',block:'start'})});
$('.copy').addEventListener('click',function(){var t=sumt.textContent,b=this;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Kopiert ✓'},function(){b.textContent='Bitte markieren und kopieren'});else b.textContent='Bitte markieren und kopieren'});
summary();
})();
