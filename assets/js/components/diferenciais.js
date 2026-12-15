/* Faixa de diferenciais logo abaixo do banner */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.diferenciais = function () {
  "use strict";
  var h = AMOROSO.util.h, ic = AMOROSO.icone;
  AMOROSO.util.montar("diferenciais-conteudo",
    h("ul", { class: "diferenciais__lista" }, AMOROSO.conteudo.diferenciais.map(function (d) {
      return h("li", { class: "diferencial" },
        h("span", { class: "diferencial__icone" }, ic(d.icone)),
        h("span", { class: "diferencial__texto" }, h("strong", null, d.titulo), h("span", null, d.texto))
      );
    }))
  );
};
