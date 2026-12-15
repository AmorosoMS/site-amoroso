/* Nossos setores */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.setores = function () {
  "use strict";
  var h = AMOROSO.util.h, ic = AMOROSO.icone, txt = AMOROSO.conteudo.setores;

  AMOROSO.util.montar("setores-conteudo", [
    h("div", { class: "secao__cabecalho" },
      h("h2", { class: "secao__titulo" }, txt.titulo),
      h("p", { class: "secao__texto" }, txt.texto)
    ),
    h("ul", { class: "setores" }, AMOROSO.setores.filter(function (s) { return s.exibir !== false; }).map(function (s) {
      return h("li", { class: "setor" },
        h("div", { class: "setor__midia" + (s.imagem ? "" : " setor__midia--icone") },
          s.imagem
            ? h("img", { src: s.imagem, alt: s.alt || s.nome, loading: "lazy", decoding: "async", width: 800, height: 600 })
            : ic(s.icone)
        ),
        h("div", { class: "setor__corpo" },
          h("h3", { class: "setor__nome" }, s.nome),
          h("p", { class: "setor__descricao" }, s.descricao)
        )
      );
    }))
  ]);
};
