// Enlaces que se completan cuando existan. Mientras estén vacíos, los botones muestran el texto de data-pronto.
window.PLEAMAR = {
  // Grupo de Google de la prueba cerrada. Va a /about y pasa por el selector de cuenta: la dirección corta del grupo
  // le muestra «No tienes permiso» a quien todavía no es miembro.
  grupo: 'https://accounts.google.com/AccountChooser?continue=https://groups.google.com/g/pleamar-prueba/about',
  // Enlace para sumarse a la prueba cerrada (Play Console → Pruebas cerradas → Testers → «Unirse desde la Web»):
  // https://play.google.com/apps/testing/io.github.lukeverde.pleamar
  prueba: 'https://accounts.google.com/AccountChooser?continue=https://play.google.com/apps/testing/io.github.lukeverde.pleamar',
  // Ficha pública de Google Play. Completar SÓLO cuando la app esté en producción:
  // https://play.google.com/store/apps/details?id=io.github.lukeverde.pleamar
  play: '',
};
document.querySelectorAll('[data-enlace]').forEach(a => {
  const url = window.PLEAMAR[a.dataset.enlace];
  if (url) a.href = url;
  else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.querySelector('span').textContent = a.dataset.pronto || 'Muy pronto'; }
});
