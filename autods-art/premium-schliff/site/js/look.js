(function(){'use strict';
var D=document,p=D.createElement('div');p.className='prog';D.body.appendChild(p);
var t=0;function upd(){t=0;var h=D.documentElement.scrollHeight-innerHeight;p.style.transform='scaleX('+(h>0?scrollY/h:0).toFixed(4)+')'}
addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(upd)},{passive:true});upd();
var secs=[].slice.call(D.querySelectorAll('main .w'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{rootMargin:'0px 0px -35% 0px'});secs.forEach(function(s){io.observe(s)})}else secs.forEach(function(s){s.classList.add('in')});
D.addEventListener('pointermove',function(e){var el=e.target.closest&&e.target.closest('.panel');if(!el)return;var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
})();
(function(){var t=document.querySelector('.top');if(!t)return;function f(){t.classList.toggle('solid',scrollY>40)}addEventListener('scroll',f,{passive:true});f()})();
