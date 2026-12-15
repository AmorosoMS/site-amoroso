/* Campanhas especiais (seção opcional, liga/desliga em config/campanhas.js) */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.campanhas = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, cfg = AMOROSO.campanhas;
  var secao = document.getElementById("campanhas");
  if (!secao) return;

  var itens = cfg.exibirSecao ? (cfg.itens || []).filter(AMOROSO.tempo.vigente) : [];
  if (!itens.length) { secao.hidden = true; return; }

  secao.hidden = false;
  U.montar("campanhas-conteudo", [
    h("div", { class: "secao__cabecalho" }, h("h2", { class: "secao__titulo" }, cfg.titulo)),
    h("div", { class: "campanhas" }, itens.map(function (c) {
      return h("article", { class: "campanha" },
        c.imagem ? h("img", { class: "campanha__imagem", src: c.imagem, alt: c.alt || c.titulo, loading: "lazy", decoding: "async", width: 800, height: 800 }) : null,
        h("div", { class: "campanha__corpo" },
          h("h3", { class: "campanha__titulo" }, c.titulo),
          c.texto ? h("p", null, c.texto) : null,
          c.inicio || c.fim ? h("p", { class: "campanha__prazo" }, "Válido " + (c.inicio ? "de " + U.dataBR(c.inicio, true) + " " : "") + (c.fim ? "até " + U.dataBR(c.fim) : "")) : null,
          h("div", { class: "grupo-botoes" },
            c.botao ? h("a", { class: "botao botao--vermelho", href: c.botao.href }, c.botao.texto) : null,
            c.regulamento ? h("a", U.externo({ class: "botao botao--contorno", href: c.regulamento }), "Regulamento") : null
          )
        )
      );
    }))
  ]);
};
