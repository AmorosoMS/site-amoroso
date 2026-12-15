/* Barra superior, menu principal e menu hambúrguer (celular) */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.topo = function () {
  "use strict";
  var U = AMOROSO.util, h = U.h, ic = AMOROSO.icone, emp = AMOROSO.empresa;

  // ---- Barra superior ----
  U.montar("barra-superior-conteudo", [
    h("div", { class: "barra-superior__grupo" },
      h("span", { class: "barra-superior__item barra-superior__cidade" }, ic("local"), emp.endereco.cidade + " – " + emp.endereco.uf),
      h("span", { class: "barra-superior__item", "data-status-horario": "" }, ic("relogio"), h("span", { class: "js-status-texto" }, ""))
    ),
    h("div", { class: "barra-superior__grupo" },
      h("a", { class: "barra-superior__item barra-superior__telefone", href: U.linkTelefone() }, ic("telefone"), emp.telefone.exibicao),
      h("a", U.externo({ class: "barra-superior__item", href: emp.instagram.url, "aria-label": "Instagram " + emp.instagram.usuario }), ic("instagram")),
      h("a", U.externo({ class: "barra-superior__item", href: U.linkWhatsApp(), "aria-label": "Falar no WhatsApp" }), ic("whatsapp"), h("span", { class: "barra-superior__rotulo" }, "WhatsApp"))
    )
  ]);

  // ---- Menu ----
  var botao = document.getElementById("menu-botao");
  var menu = document.getElementById("menu-principal");
  if (!botao || !menu) return;

  var lista = h("ul", { class: "menu__lista" });
  AMOROSO.navegacao.forEach(function (item) {
    lista.appendChild(h("li", null, h("a", { class: "menu__link", href: item.href }, item.texto)));
  });
  menu.textContent = "";
  menu.appendChild(lista);
  menu.appendChild(h("a", U.externo({ class: "botao botao--whatsapp menu__whatsapp", href: U.linkWhatsApp() }), ic("whatsapp"), "Falar no WhatsApp"));

  botao.textContent = "";
  botao.appendChild(ic("menu", "menu-botao__abrir"));
  botao.appendChild(ic("fechar", "menu-botao__fechar"));
  botao.appendChild(h("span", { class: "visualmente-oculto" }, "Menu"));

  function alternar(abrir) {
    var aberto = typeof abrir === "boolean" ? abrir : botao.getAttribute("aria-expanded") !== "true";
    if (aberto) {
      // O menu abre logo abaixo do cabeçalho, onde quer que ele esteja na tela
      var cab = document.querySelector(".cabecalho");
      document.documentElement.style.setProperty("--topo-menu", Math.max(0, cab.getBoundingClientRect().bottom) + "px");
    }
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    document.body.classList.toggle("menu-aberto", aberto);
  }

  botao.addEventListener("click", function () { alternar(); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) alternar(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("menu-aberto")) { alternar(false); botao.focus(); }
  });
  window.matchMedia("(min-width: 960px)").addEventListener("change", function (m) { if (m.matches) alternar(false); });

  // Destaca no menu a seção visível
  if ("IntersectionObserver" in window) {
    var links = {};
    lista.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("ativo"); links[k].removeAttribute("aria-current"); });
          links[en.target.id].classList.add("ativo");
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }
};
