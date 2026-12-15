/* Banner principal: um banner fixo ou carrossel (quando houver mais de um ativo) */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.hero = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, T = AMOROSO.tempo;

  var banners = (AMOROSO.banners || []).filter(T.vigente);
  if (!banners.length) return;

  function botoes(lista) {
    return h("div", { class: "hero__botoes" }, (lista || []).map(function (b) {
      return h("a", { class: "botao " + (b.estilo === "secundario" ? "botao--contorno-claro" : "botao--amarelo"), href: b.href }, b.texto);
    }));
  }

  function quadroHoje() {
    var linhas = T.quadro();
    var avisos = T.avisos(21);
    return h("aside", { class: "hero__quadro", "aria-label": "Horário de funcionamento" },
      h("p", { class: "hero__quadro-titulo" }, "Hoje no Amoroso"),
      h("p", { class: "hero__quadro-status", "data-status-horario": "" }, h("span", { class: "status-ponto" }), h("span", { class: "js-status-texto" }, "")),
      h("table", { class: "tabela-horarios" },
        h("tbody", null, linhas.map(function (l) { return h("tr", null, h("th", { scope: "row" }, l.dias), h("td", null, l.horario)); }))
      ),
      avisos.length ? h("ul", { class: "avisos" }, avisos.map(function (a) { return h("li", null, ic("calendario"), a.texto); })) : null,
      h("p", { class: "hero__quadro-endereco" }, ic("local"), U.enderecoLinha() + " – " + AMOROSO.empresa.endereco.cidade + "/" + AMOROSO.empresa.endereco.uf)
    );
  }

  function imagem(b, prioridade) {
    var img = h("img", {
      src: b.imagemDesktop || b.imagemMobile, alt: b.alt || "", width: 1920, height: 640,
      loading: prioridade ? "eager" : "lazy", fetchpriority: prioridade ? "high" : null, decoding: "async"
    });
    if (b.imagemMobile && b.imagemDesktop) {
      return h("picture", { class: "hero__imagem" },
        h("source", { media: "(max-width: 767px)", srcset: b.imagemMobile }),
        img);
    }
    return h("picture", { class: "hero__imagem" }, img);
  }

  function slide(b, i) {
    var classes = "hero__slide" + (i === 0 ? " ativo" : "");
    if (b.somenteImagem) {
      var arte = imagem(b, i === 0);
      return h("div", { class: classes + " hero__slide--arte", "data-slide": i },
        b.link ? h("a", { href: b.link, "aria-label": b.alt || "Ver campanha" }, arte) : arte);
    }
    var temImagem = b.imagemDesktop || b.imagemMobile;
    return h("div", { class: classes + (temImagem ? " hero__slide--foto" : " hero__slide--institucional"), "data-slide": i },
      temImagem ? imagem(b, i === 0) : null,
      h("div", { class: "container hero__conteudo" },
        h("div", { class: "hero__texto" },
          i === 0 ? h("h1", { class: "hero__titulo" }, b.titulo) : h("p", { class: "hero__titulo" }, b.titulo),
          b.texto ? h("p", { class: "hero__subtitulo" }, b.texto) : null,
          botoes(b.botoes)
        ),
        temImagem ? null : quadroHoje()
      )
    );
  }

  var trilho = h("div", { class: "hero__trilho" }, banners.map(slide));
  var raiz = U.montar("hero-conteudo", trilho);

  // H1 sempre presente para SEO, mesmo quando o 1º banner é só imagem
  if (!raiz.querySelector("h1")) raiz.insertBefore(h("h1", { class: "visualmente-oculto" }, "Supermercado Amoroso em Nova Andradina – MS"), trilho);

  if (banners.length < 2) return;

  // ---- Carrossel ----
  var atual = 0, timer = null;
  var slides = trilho.querySelectorAll(".hero__slide");
  var pontos = h("div", { class: "hero__pontos", role: "tablist", "aria-label": "Escolher banner" });
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ir(n) {
    slides[atual].classList.remove("ativo");
    pontos.children[atual].setAttribute("aria-selected", "false");
    atual = (n + slides.length) % slides.length;
    slides[atual].classList.add("ativo");
    pontos.children[atual].setAttribute("aria-selected", "true");
  }
  function iniciar() { if (!reduzir) { parar(); timer = setInterval(function () { ir(atual + 1); }, 7000); } }
  function parar() { if (timer) clearInterval(timer); timer = null; }

  slides.forEach(function (s, i) {
    s.setAttribute("aria-roledescription", "banner");
    s.setAttribute("aria-label", (i + 1) + " de " + slides.length);
    pontos.appendChild(h("button", { type: "button", class: "hero__ponto", role: "tab", "aria-selected": i === 0 ? "true" : "false", "aria-label": "Banner " + (i + 1), onclick: function () { ir(i); iniciar(); } }));
  });

  raiz.appendChild(h("button", { type: "button", class: "hero__seta hero__seta--esq", "aria-label": "Banner anterior", onclick: function () { ir(atual - 1); iniciar(); } }, ic("seta-esq")));
  raiz.appendChild(h("button", { type: "button", class: "hero__seta hero__seta--dir", "aria-label": "Próximo banner", onclick: function () { ir(atual + 1); iniciar(); } }, ic("seta-dir")));
  raiz.appendChild(pontos);
  raiz.classList.add("hero--carrossel");
  raiz.addEventListener("mouseenter", parar);
  raiz.addEventListener("mouseleave", iniciar);
  raiz.addEventListener("focusin", parar);

  // Deslizar com o dedo
  var x0 = null;
  raiz.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; parar(); }, { passive: true });
  raiz.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
    x0 = null; iniciar();
  });
  iniciar();
};
