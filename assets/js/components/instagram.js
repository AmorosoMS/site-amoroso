/* Chamada para o Instagram.
   Futuro: para exibir as publicações, integrar a API oficial do Instagram (Meta)
   por meio de um backend que guarde o token. Não usar scraping. */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.instagram = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, txt = AMOROSO.conteudo.instagram, ig = AMOROSO.empresa.instagram;

  U.montar("instagram-conteudo", h("div", { class: "instagram" },
    h("span", { class: "instagram__icone" }, ic("instagram")),
    h("div", { class: "instagram__texto" },
      h("h2", { class: "instagram__titulo" }, txt.titulo),
      h("p", null, txt.texto),
      h("p", { class: "instagram__perfil" }, ig.usuario)
    ),
    h("a", U.externo({ class: "botao botao--branco", href: ig.url }), ic("instagram"), txt.botao)
  ));
};
