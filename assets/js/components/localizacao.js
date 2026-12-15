/* Localização, horários e atendimento. O mapa do Google só carrega após o clique
   (economiza dados e não envia informações ao Google sem ação do visitante). */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.localizacao = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, T = AMOROSO.tempo;
  var emp = AMOROSO.empresa, txt = AMOROSO.conteudo.localizacao;
  var avisos = T.avisos(30);

  var mapa = h("div", { class: "mapa" },
    h("div", { class: "mapa__capa" },
      ic("local", "mapa__pino"),
      h("p", null, U.enderecoLinha()),
      h("p", { class: "mapa__cidade" }, U.cidadeLinha()),
      h("button", { type: "button", class: "botao botao--contorno", onclick: function () {
        mapa.textContent = "";
        mapa.appendChild(h("iframe", {
          src: emp.mapa.incorporar, title: "Mapa: localização do " + emp.nomeComercial,
          loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: true
        }));
      } }, "Ver mapa aqui"),
      h("p", { class: "mapa__aviso" }, "Ao carregar o mapa, o Google Maps será acessado.")
    )
  );

  U.montar("localizacao-conteudo", [
    h("div", { class: "secao__cabecalho" },
      h("h2", { class: "secao__titulo" }, txt.titulo),
      h("p", { class: "secao__texto" }, txt.texto)
    ),
    h("div", { class: "localizacao" },
      h("div", { class: "localizacao__info" },
        h("div", { class: "info-bloco" },
          h("h3", null, ic("local"), "Endereço"),
          h("address", null, U.enderecoLinha(), h("br"), U.cidadeLinha())
        ),
        h("div", { class: "info-bloco" },
          h("h3", null, ic("relogio"), "Horário de funcionamento"),
          h("p", { class: "status", "data-status-horario": "" }, h("span", { class: "status-ponto" }), h("span", { class: "js-status-texto" }, "")),
          h("table", { class: "tabela-horarios tabela-horarios--clara" },
            h("tbody", null, T.quadro().map(function (l) { return h("tr", null, h("th", { scope: "row" }, l.dias), h("td", null, l.horario)); }))
          ),
          avisos.length ? h("ul", { class: "avisos avisos--claro" }, avisos.map(function (a) { return h("li", null, ic("calendario"), a.texto); })) : null
        ),
        h("div", { class: "info-bloco", id: "contato" },
          h("h3", null, ic("telefone"), "Atendimento"),
          h("p", null, "Telefone e WhatsApp: ", h("a", { href: U.linkTelefone() }, emp.telefone.exibicao)),
          h("p", null, "Instagram: ", h("a", U.externo({ href: emp.instagram.url }), emp.instagram.usuario)),
          h("div", { class: "grupo-botoes" },
            h("a", U.externo({ class: "botao botao--vermelho", href: emp.mapa.comoChegar }), ic("rota"), "Como chegar"),
            h("a", U.externo({ class: "botao botao--whatsapp", href: U.linkWhatsApp() }), ic("whatsapp"), "Falar no WhatsApp"),
            h("a", { class: "botao botao--contorno", href: U.linkTelefone() }, ic("telefone"), "Ligar agora")
          )
        )
      ),
      mapa
    )
  ]);
};
