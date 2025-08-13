// Atualiza ano do rodapé
(function(){
  var y = document.getElementById('year');
  if (y) { y.textContent = String(new Date().getFullYear()); }

  // Marca o link ativo do menu automaticamente
  var here = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.nav a');
  for (var i=0; i<links.length; i++){
    var a = links[i];
    if (a.getAttribute('href') === here) {
      a.setAttribute('aria-current','page');
    } else {
      a.removeAttribute('aria-current');
    }
  }

  // Botão "voltar ao topo"
  var btn = document.createElement('button');
  btn.id = 'toTop';
  btn.type = 'button';
  btn.setAttribute('aria-label','Voltar ao topo');
  btn.textContent = 'Topo';
  document.body.appendChild(btn);

  btn.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function onScroll(){
    var show = window.scrollY > 300;
    if (show) btn.classList.add('show'); else btn.classList.remove('show');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
})();



// Ajusta o padding inferior do body conforme a altura real do rodapé (fixo)
(function(){
  var footer = document.querySelector('.site-footer');
  function setFooterH(){
    if(!footer) return;
    var h = footer.offsetHeight || 56;
    document.documentElement.style.setProperty('--footer-h', h + 'px');
    document.body.style.paddingBottom = h + 'px';
  }
  window.addEventListener('resize', setFooterH);
  setFooterH();
})();
