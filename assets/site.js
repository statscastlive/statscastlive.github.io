/* SC_SITE_V1 — JS mínimo: só realça a página de navegação atual (sem cookies, sem tracking). */
(function(){
  var here=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('nav a').forEach(function(a){
    if(a.getAttribute('href')===here) a.classList.add('on');
  });
})();
