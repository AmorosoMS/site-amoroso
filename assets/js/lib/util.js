/* Utilitários de DOM e formatação.
   Os elementos são criados com textContent (nunca innerHTML com dados),
   o que evita injeção de código vinda das configurações. */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.util = (function () {
  "use strict";

  // h("a", { href: "#", class: "botao" }, "Texto", outroElemento)
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") el.className = v;
        else if (k.indexOf("on") === 0 && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) anexar(el, arguments[i]);
    return el;
  }

  function anexar(el, filho) {
    if (filho === null || filho === undefined || filho === false) return;
    if (Array.isArray(filho)) { filho.forEach(function (f) { anexar(el, f); }); return; }
    if (typeof filho === "string" || typeof filho === "number") el.appendChild(document.createTextNode(String(filho)));
    else el.appendChild(filho);
  }

  function montar(id, conteudo) {
    var alvo = document.getElementById(id);
    if (!alvo) return null;
    alvo.textContent = "";
    anexar(alvo, conteudo);
    return alvo;
  }

  function linkWhatsApp(mensagem) {
    var w = AMOROSO.empresa.whatsapp;
    return "https://wa.me/" + w.numero + "?text=" + encodeURIComponent(mensagem || w.mensagem);
  }

  function linkTelefone() {
    return "tel:" + AMOROSO.empresa.telefone.discagem;
  }

  function enderecoLinha() {
    var e = AMOROSO.empresa.endereco;
    var partes = [e.logradouroCurto + ", " + e.numero];
    if (e.bairro) partes.push(e.bairro);
    return partes.join(" – ");
  }

  function cidadeLinha() {
    var e = AMOROSO.empresa.endereco;
    return e.cidade + "/" + e.uf + " · CEP " + e.cep;
  }

  // "2026-12-18" -> "18/12/2026" (ou "18/12" com curto)
  function dataBR(iso, curto) {
    if (!iso) return "";
    var p = iso.split("-");
    return curto ? p[2] + "/" + p[1] : p[2] + "/" + p[1] + "/" + p[0];
  }

  function externo(attrs) {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
    return attrs;
  }

  return {
    h: h, anexar: anexar, montar: montar,
    linkWhatsApp: linkWhatsApp, linkTelefone: linkTelefone,
    enderecoLinha: enderecoLinha, cidadeLinha: cidadeLinha,
    dataBR: dataBR, externo: externo
  };
})();
