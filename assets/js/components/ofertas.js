/* Ofertas e encartes: grade de encartes vigentes, filtro por categoria e visualização ampliada */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.ofertas = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, T = AMOROSO.tempo;
  var txt = AMOROSO.conteudo.ofertas, emp = AMOROSO.empresa;

  var itens = (AMOROSO.encartes.itens || []).filter(T.vigente)
    .sort(function (a, b) { return (a.fim || "9999") < (b.fim || "9999") ? -1 : 1; });

  var cabecalho = h("div", { class: "secao__cabecalho" },
    h("h2", { class: "secao__titulo" }, txt.titulo),
    h("p", { class: "secao__texto" }, txt.texto)
  );

  if (!itens.length) {
    U.montar("ofertas-conteudo", [cabecalho,
      h("div", { class: "ofertas-vazio" },
        h("span", { class: "ofertas-vazio__icone" }, ic("etiqueta")),
        h("div", null,
          h("h3", { class: "ofertas-vazio__titulo" }, txt.vazioTitulo),
          h("p", null, txt.vazioTexto),
          h("div", { class: "grupo-botoes" },
            h("a", U.externo({ class: "botao botao--vermelho", href: emp.instagram.url }), ic("instagram"), "Ver ofertas no Instagram"),
            h("a", U.externo({ class: "botao botao--contorno", href: U.linkWhatsApp("Olá! Gostaria de saber as ofertas da semana do Supermercado Amoroso.") }), ic("whatsapp"), "Perguntar no WhatsApp")
          )
        )
      )
    ]);
    return;
  }

  function ehPdf(caminho) { return /\.pdf($|\?)/i.test(caminho || ""); }

  function validade(e) {
    if (e.inicio && e.fim && e.inicio === e.fim) return "Válido somente em " + U.dataBR(e.fim);
    if (e.inicio && e.fim) return "Válido de " + U.dataBR(e.inicio, true) + " a " + U.dataBR(e.fim);
    if (e.fim) return "Válido até " + U.dataBR(e.fim);
    return "";
  }

  function cartao(e) {
    var pdf = ehPdf(e.arquivo);
    var acao = pdf
      ? h("a", U.externo({ class: "botao botao--vermelho botao--bloco", href: e.arquivo }), ic("externo"), "Abrir encarte (PDF)")
      : h("button", { type: "button", class: "botao botao--vermelho botao--bloco", onclick: function () { abrir(e); } }, ic("zoom-mais"), "Ver encarte");
    return h("article", { class: "encarte", "data-categoria": e.categoria || "" },
      h("button", { type: "button", class: "encarte__capa", "aria-label": "Ampliar " + e.titulo, onclick: function () { pdf ? window.open(e.arquivo, "_blank", "noopener") : abrir(e); } },
        h("img", { src: e.capa || e.arquivo, alt: "Encarte " + e.titulo, loading: "lazy", width: 600, height: 800 })
      ),
      h("div", { class: "encarte__corpo" },
        e.categoria ? h("span", { class: "selo" }, e.categoria) : null,
        h("h3", { class: "encarte__titulo" }, e.titulo),
        h("p", { class: "encarte__validade" }, ic("calendario"), validade(e)),
        acao
      )
    );
  }

  var grade = h("div", { class: "encartes" }, itens.map(cartao));

  // Filtro por categoria (só aparece com 2+ categorias presentes)
  var cats = [];
  itens.forEach(function (e) { if (e.categoria && cats.indexOf(e.categoria) < 0) cats.push(e.categoria); });
  var filtros = null;
  if (cats.length > 1) {
    filtros = h("div", { class: "filtros", role: "group", "aria-label": "Filtrar encartes por campanha" });
    ["Todos"].concat(cats).forEach(function (c, i) {
      filtros.appendChild(h("button", { type: "button", class: "filtro", "aria-pressed": i === 0 ? "true" : "false", onclick: function (ev) {
        filtros.querySelectorAll(".filtro").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        ev.currentTarget.setAttribute("aria-pressed", "true");
        grade.querySelectorAll(".encarte").forEach(function (el) {
          el.hidden = c !== "Todos" && el.getAttribute("data-categoria") !== c;
        });
      } }, c));
    });
  }

  U.montar("ofertas-conteudo", [cabecalho, filtros, grade,
    h("p", { class: "ofertas-nota" }, "Imagens meramente ilustrativas. Ofertas válidas enquanto durarem os estoques e somente nas datas indicadas.")]);

  // ---- Visualização ampliada (com zoom) ----
  var dialogo, img, area, zoom = 1, linkOriginal, tituloEl;

  function criarDialogo() {
    img = h("img", { class: "visualizador__imagem", alt: "" });
    area = h("div", { class: "visualizador__area" }, img);
    tituloEl = h("p", { class: "visualizador__titulo", id: "visualizador-titulo" });
    linkOriginal = h("a", U.externo({ class: "visualizador__botao", href: "#", "aria-label": "Abrir arquivo original" }), ic("externo"));
    dialogo = h("dialog", { class: "visualizador", "aria-labelledby": "visualizador-titulo" },
      h("div", { class: "visualizador__barra" },
        tituloEl,
        h("div", { class: "visualizador__acoes" },
          h("button", { type: "button", class: "visualizador__botao", "aria-label": "Diminuir zoom", onclick: function () { definirZoom(zoom - 0.5); } }, ic("zoom-menos")),
          h("button", { type: "button", class: "visualizador__botao", "aria-label": "Aumentar zoom", onclick: function () { definirZoom(zoom + 0.5); } }, ic("zoom-mais")),
          linkOriginal,
          h("button", { type: "button", class: "visualizador__botao", "aria-label": "Fechar", onclick: fechar }, ic("fechar"))
        )
      ),
      area
    );
    img.addEventListener("dblclick", function () { definirZoom(zoom > 1 ? 1 : 2); });
    dialogo.addEventListener("click", function (e) { if (e.target === dialogo) fechar(); });
    dialogo.addEventListener("close", function () { document.body.classList.remove("sem-rolagem"); });
    document.body.appendChild(dialogo);
  }

  function fechar() {
    document.body.classList.remove("sem-rolagem");
    dialogo.close();
  }

  function definirZoom(z) {
    zoom = Math.max(1, Math.min(4, z));
    img.classList.toggle("ampliada", zoom > 1);
    img.style.width = zoom > 1 ? (zoom * 100) + "%" : "";
  }

  function abrir(e) {
    if (!dialogo) criarDialogo();
    img.src = e.arquivo;
    img.alt = "Encarte " + e.titulo;
    tituloEl.textContent = e.titulo + (validade(e) ? " · " + validade(e) : "");
    linkOriginal.href = e.arquivo;
    definirZoom(1);
    document.body.classList.add("sem-rolagem");
    if (dialogo.showModal) dialogo.showModal(); else window.open(e.arquivo, "_blank", "noopener");
  }
};
