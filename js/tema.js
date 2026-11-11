// Modo claro u oscuro. Por defecto sigue al dispositivo; si la persona elige uno, se recuerda en este navegador.
(function () {
  var raiz = document.documentElement;
  try {
    var guardado = localStorage.getItem('tema');
    if (guardado === 'claro' || guardado === 'oscuro') raiz.setAttribute('data-tema', guardado);
  } catch (e) { }

  document.addEventListener('DOMContentLoaded', function () {
    var boton = document.querySelector('.tema');
    if (!boton) return;
    boton.addEventListener('click', function () {
      var actual = raiz.getAttribute('data-tema') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro');
      var nuevo = actual === 'oscuro' ? 'claro' : 'oscuro';
      raiz.setAttribute('data-tema', nuevo);
      try { localStorage.setItem('tema', nuevo); } catch (e) { }
    });
  });
})();
