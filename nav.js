(function(){
var I={
index:['Home','<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
about:['About','<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'],
projects:['Projects','<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'],
skills:['Skills','<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'],
gallery:['Gallery','<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>'],
feedback:['Rating','<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
profile:['Profile','<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'],
contact:['Contact','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>']};
var cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
var keys=Object.keys(I),idx=Math.max(0,keys.indexOf(cur));
var h='<div class="items" style="--i:'+idx+'"><div class="ind" aria-hidden="true"><svg class="h" viewBox="0 0 100 68" preserveAspectRatio="none"><path d="M-22 66 C6 66 10 5 50 5 C90 5 94 66 122 66"/></svg><svg class="v" viewBox="0 0 68 100" preserveAspectRatio="none"><path d="M66 -22 C66 6 5 10 5 50 C5 90 66 94 66 122"/></svg></div>';
keys.forEach(function(k){h+='<a href="'+k+'.html"'+(k===cur?' class="on"':'')+'><svg viewBox="0 0 24 24">'+I[k][1]+'</svg>'+I[k][0]+'</a>';});
var n=document.createElement('nav');n.setAttribute('aria-label','Main');n.innerHTML=h+'</div>';
document.body.appendChild(n);
})();
