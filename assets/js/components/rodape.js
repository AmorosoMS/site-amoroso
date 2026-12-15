/* Rodapé institucional e botão flutuante do WhatsApp */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.rodape = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, T = AMOROSO.tempo, emp = AMOROSO.empresa;

  U.montar("rodape-conteudo", [
    h("div", { class: "rodape__grade" },
      h("div", { class: "rodape__marca" },
        h("a", { href: "#inicio", class: "rodape__logo", "aria-label": emp.nomeComercial + " – voltar ao início" },
          h("img", { src: "assets/img/logo/logo-amoroso.svg", alt: emp.nomeComercial, width: 220, height: 54, loading: "lazy" })),
        h("p", { class: "rodape__slogan" }, emp.slogan + "."),
        h("p", { class: "rodape__legal" }, emp.razaoSocial, h("br"), "CNPJ " + emp.cnpj)
      ),
      h("div", null,
        h("h2", { class: "rodape__titulo" }, "Visite a gente"),
        h("address", null, U.enderecoLinha(), h("br"), U.cidadeLinha()),
        h("ul", { class: "rodape__contatos" },
          h("li", null, h("a", { href: U.linkTelefone() }, ic("telefone"), emp.telefone.exibicao)),
          h("li", null, h("a", U.externo({ href: U.linkWhatsApp() }), ic("whatsapp"), "WhatsApp")),
          h("li", null, h("a", U.externo({ href: emp.instagram.url }), ic("instagram"), emp.instagram.usuario))
        )
      ),
      h("div", null,
        h("h2", { class: "rodape__titulo" }, "Horários"),
        h("table", { class: "tabela-horarios tabela-horarios--rodape" },
          h("tbody", null, T.quadro().map(function (l) { return h("tr", null, h("th", { scope: "row" }, l.dias), h("td", null, l.horario)); })))
      ),
      h("nav", { "aria-label": "Links rápidos" },
        h("h2", { class: "rodape__titulo" }, "Navegação"),
        h("ul", { class: "rodape__links" }, AMOROSO.navegacao.map(function (n) { return h("li", null, h("a", { href: n.href }, n.texto)); }))
      )
    ),
    h("div", { class: "rodape__base" },
      h("p", null, "© " + new Date().getFullYear() + " " + emp.nomeComercial + " — Todos os direitos reservados.")
    )
  ]);

  // Botão flutuante
  var flutuante = document.getElementById("whatsapp-flutuante");
  if (flutuante) {
    flutuante.href = U.linkWhatsApp();
    flutuante.textContent = "";
    flutuante.appendChild(ic("whatsapp"));
    flutuante.appendChild(h("span", { class: "visualmente-oculto" }, "Falar com o Supermercado Amoroso no WhatsApp"));
    flutuante.hidden = false;
  }
};
