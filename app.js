(function(){
 var top=document.getElementById('top');
 function nag(){top.classList.toggle('solid',window.scrollY>40)}
 nag();window.addEventListener('scroll',nag,{passive:true});
 // menu mobilne
 var m=document.getElementById('menu-m');
 function menu(o){m.classList.toggle('otw',o);m.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''}
 document.querySelector('.top .burger').addEventListener('click',function(){menu(true)});
 m.querySelector('.burger').addEventListener('click',function(){menu(false)});
 m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
 // galerie: przeciaganie mysza + strzalki
 document.querySelectorAll('.tor').forEach(function(t){
  var x0,s0,ruch=false,wcis=false;
  t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcis=true;ruch=false;x0=e.clientX;s0=t.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!wcis)return;var d=e.clientX-x0;if(Math.abs(d)>4){ruch=true;t.classList.add('ciagnie')}t.scrollLeft=s0-d});
  window.addEventListener('pointerup',function(){if(!wcis)return;wcis=false;t.classList.remove('ciagnie');if(ruch){var k=t.firstElementChild.getBoundingClientRect().width+6;t.scrollTo({left:Math.round(t.scrollLeft/k)*k,behavior:'smooth'})}});
  t.addEventListener('dragstart',function(e){e.preventDefault()});
  var s=document.querySelector('[data-tor="'+t.id+'"]');
  if(s){
   var w=s.querySelector('.wstecz'),d=s.querySelector('.dalej');
   function krok(){return t.firstElementChild.getBoundingClientRect().width+6}
   w.addEventListener('click',function(){t.scrollBy({left:-krok(),behavior:'smooth'})});
   d.addEventListener('click',function(){t.scrollBy({left:krok(),behavior:'smooth'})});
   function stan(){w.disabled=t.scrollLeft<4;d.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4}
   stan();t.addEventListener('scroll',stan,{passive:true});window.addEventListener('resize',stan);
  }
 });
 // mapa po kliknieciu
 var b=document.querySelector('[data-mapa]');
 if(b)b.addEventListener('click',function(){var f=document.createElement('iframe');f.title='Mapa dojazdu: Ujrzanów 175, Siedlce';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.src='https://www.google.com/maps?q=Ujrzan%C3%B3w+175,+08-110+Siedlce&output=embed';document.getElementById('mapa').appendChild(f);b.remove()});
})();
