/* Sobre o Supermercado Amoroso */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.sobre = function () {
  "use strict";
  var h = AMOROSO.util.h, ic = AMOROSO.icone, txt = AMOROSO.conteudo.sobre, emp = AMOROSO.empresa;
  var ano = emp.fundacao.slice(0, 4);

  // Sem foto oficial: painel com informações reais da empresa no lugar da imagem
  var lateral = txt.imagem
    ? h("figure", { class: "sobre__foto" }, h("img", { src: txt.imagem, alt: txt.alt, loading: "lazy", decoding: "async", width: 900, height: 700 }))
    : h("div", { class: "sobre__painel" },
        h("img", { class: "sobre__logo", src: "assets/img/logo/logo-amoroso.svg", alt: "", width: 320, height: 79, loading: "lazy" }),
        h("dl", { class: "sobre__fatos" },
          h("div", null, h("dt", null, "Desde"), h("dd", null, ano)),
          h("div", null, h("dt", null, "Onde estamos"), h("dd", null, emp.endereco.cidade + " – " + emp.endereco.uf)),
          h("div", null, h("dt", null, "Nosso jeito"), h("dd", null, emp.slogan))
        )
      );

  AMOROSO.util.montar("sobre-conteudo", h("div", { class: "sobre" },
    h("div", { class: "sobre__texto" },
      h("p", { class: "secao__sobretitulo" }, "Sobre o " + emp.nomeComercial),
      h("h2", { class: "secao__titulo" }, txt.titulo),
      txt.paragrafos.map(function (p) { return h("p", null, p); }),
      h("p", { class: "sobre__slogan" }, ic("atendimento"), emp.slogan + ".")
    ),
    lateral
  ));
};
