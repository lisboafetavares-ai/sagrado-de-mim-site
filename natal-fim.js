// Catálogo de Natal: depois de 04/12 (23h59) some do site sozinho —
// tira o link "Natal" dos menus, a faixa da home e manda quem abrir natal.html para a home.
(function () {
  var FIM = new Date("2026-12-05T00:00:00-03:00");
  if (new Date() < FIM) return;
  if (/natal\.html$/.test(location.pathname)) { location.replace("index.html"); return; }
  function limpar() {
    document.querySelectorAll('a[href="natal.html"], [data-natal]').forEach(function (el) { el.remove(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", limpar); else limpar();
})();
