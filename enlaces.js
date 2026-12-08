// Enlaces que se completan cuando existan. Mientras estén vacíos, los botones muestran el texto de data-pronto.
window.PLEAMAR = {
  // Grupo de Google de los fundadores: https://groups.google.com/g/<nombre-del-grupo>
  grupo: '',
  // Enlace para sumarse a la prueba cerrada (Play Console → Pruebas cerradas → Testers → «Unirse desde la Web»):
  // https://play.google.com/apps/testing/io.github.lukeverde.pleamar
  prueba: '',
  // Ficha pública de Google Play. Completar SÓLO cuando la app esté en producción:
  // https://play.google.com/store/apps/details?id=io.github.lukeverde.pleamar
  play: '',
};
document.querySelectorAll('[data-enlace]').forEach(a => {
  const url = window.PLEAMAR[a.dataset.enlace];
  if (url) a.href = url;
  else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.querySelector('span').textContent = a.dataset.pronto || 'Muy pronto'; }
});
