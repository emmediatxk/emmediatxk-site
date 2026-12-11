(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var nav=d.getElementById('nav');
function onScroll(){nav.classList.toggle('solid',scrollY>30)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
var mb=d.getElementById('menuBtn'),pn=d.getElementById('panel');
mb.addEventListener('click',function(){var o=pn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
pn.addEventListener('click',function(e){if(e.target.tagName==='A'){pn.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
// reveal
var els=[].slice.call(d.querySelectorAll('.rv'));
if(!('IntersectionObserver' in window)||rm){els.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}
// tilt
if(!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 [].forEach.call(d.querySelectorAll('.tilt'),function(el){
  var raf;
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){el.style.transitionDelay='0s';el.style.transitionDuration='.08s';el.style.transform='perspective(1000px) rotateX('+(-y*9).toFixed(2)+'deg) rotateY('+(x*11).toFixed(2)+'deg) translateY(-6px)'})});
  el.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);el.style.transitionDuration='.5s';el.style.transform=''});
 });
 var sc=d.getElementById('scene'),st=d.getElementById('stack');
 if(sc&&st){sc.addEventListener('pointermove',function(e){var r=sc.getBoundingClientRect();st.style.setProperty('--rx',(((e.clientX-r.left)/r.width-.5)*16).toFixed(1)+'deg');st.style.setProperty('--ry',(-((e.clientY-r.top)/r.height-.5)*12).toFixed(1)+'deg')});sc.addEventListener('pointerleave',function(){st.style.setProperty('--rx','0deg');st.style.setProperty('--ry','0deg')})}
}
// form: real POST to formsubmit.co (same endpoint as the previous site)
var f=d.getElementById('auditForm');
if(f)f.addEventListener('submit',function(){var b=f.elements.namedItem('business'),s=f.elements.namedItem('_subject'),sc=f.elements.namedItem('sms_consent'),box=f.querySelector('input[data-sms]');if(s)s.value=b&&b.value.trim()?'NEW AUDIT REQUEST - '+b.value.trim():'NEW AUDIT REQUEST';if(sc)sc.value=box&&box.checked?'yes':'no'});
})();
