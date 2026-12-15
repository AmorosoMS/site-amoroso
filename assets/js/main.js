/* Inicialização da página. Cada componente roda separadamente:
   se um falhar, os demais continuam funcionando. */
(function () {
  "use strict";

  var ordem = ["topo", "hero", "diferenciais", "ofertas", "campanhas", "setores",
               "sobre", "instagram", "localizacao", "rodape", "seo"];

  ordem.forEach(function (nome) {
    var fn = AMOROSO.componentes && AMOROSO.componentes[nome];
    if (typeof fn !== "function") return;
    try { fn(); } catch (e) { if (window.console) console.error("[Amoroso] Erro no componente " + nome + ":", e); }
  });

  // Situação "Aberto agora / Fechado" em todos os lugares da página, atualizada a cada minuto
  function atualizarStatus() {
    var st = AMOROSO.tempo.status();
    document.querySelectorAll("[data-status-horario]").forEach(function (el) {
      el.classList.toggle("aberto", st.aberto);
      el.classList.toggle("fechado", !st.aberto);
      var t = el.querySelector(".js-status-texto");
      if (t) t.textContent = st.texto;
    });
  }
  atualizarStatus();
  setInterval(atualizarStatus, 60000);

  document.documentElement.classList.add("js-pronto");
})();
