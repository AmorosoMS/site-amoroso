/* Ícones em SVG (traço simples, 24x24). Uso: AMOROSO.icone("relogio")
   Formato: "p:" caminho, "c:" círculo cx,cy,r, "cf:" círculo preenchido, "r:" retângulo x,y,w,h,rx */
window.AMOROSO = window.AMOROSO || {};

(function () {
  "use strict";

  var ICONES = {
    menu: ["p:M4 7h16M4 12h16M4 17h16"],
    fechar: ["p:M6 6l12 12M18 6 6 18"],
    relogio: ["c:12,12,9", "p:M12 7v5l3 2"],
    telefone: ["p:M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"],
    local: ["p:M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z", "c:12,9.5,2.5"],
    rota: ["p:M3 11 21 3l-8 18-2-8z"],
    instagram: ["r:3,3,18,18,5", "c:12,12,4", "cf:17.5,6.5,1.1"],
    "seta-dir": ["p:M9 6l6 6-6 6"],
    "seta-esq": ["p:M15 6l-6 6 6 6"],
    "zoom-mais": ["c:11,11,7", "p:M16 16l5 5M8 11h6M11 8v6"],
    "zoom-menos": ["c:11,11,7", "p:M16 16l5 5M8 11h6"],
    externo: ["p:M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"],
    calendario: ["r:3,5,18,16,2", "p:M3 10h18M8 3v4M16 3v4"],
    atendimento: ["p:M12 20s-7-4.4-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.6-9 9-9 9z"],
    qualidade: ["p:M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"],
    etiqueta: ["p:M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z", "c:7.5,7.5,1.5"],
    carne: ["p:M14.5 4C18.1 4 21 6.6 21 10c0 4.5-4.6 9-10 9-4 0-7-2.2-7-5.2 0-2.4 2-3.3 3.3-4.6C8.8 7.7 10.5 4 14.5 4z", "c:14.5,10,2"],
    pao: ["p:M4 11a3.6 3.6 0 0 1 1-7C7 3 9 4 12 4s5-1 7-.5a3.6 3.6 0 0 1 1 7.5v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z", "p:M9 9l-1 3M13 9l-1 3M17 9l-1 3"],
    hortifruti: ["p:M12 8c-2-1.5-7-1.5-7 4 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5.5-5-5.5-7-4z", "p:M12 8c0-2 1-4 3-5"],
    cesta: ["p:M3 10h18l-2 9a1 1 0 0 1-1 .8H6a1 1 0 0 1-1-.8z", "p:M7 10l3-6M17 10l-3-6M9 14v3M12 14v3M15 14v3"],
    garrafa: ["p:M10 2h4v4l1.5 2.5a3 3 0 0 1 .5 1.6V21a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10.1a3 3 0 0 1 .5-1.6L10 6z", "p:M8 13h8"],
    queijo: ["p:M3 18h18v-7L13 5 3 11z", "p:M3 11h18", "c:8,14.5,1.2", "c:15,15,1"],
    limpeza: ["p:M9 8h5l1 3v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V11z", "p:M9 8V5h6l2 2M19 4l1.5-1M19.5 7H21M19 10l1.5 1"],
    higiene: ["p:M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11z", "p:M9.5 14.5A2.5 2.5 0 0 0 12 17"]
  };

  // Logotipo do WhatsApp (preenchido)
  var WHATSAPP = "M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.7c1.9 1 4.1 1.6 6.3 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-4 1 1.1-3.9-.3-.4c-1.2-1.8-1.8-3.9-1.8-6 0-6 4.9-10.9 10.9-10.9S26.9 9.9 26.9 16 22 26.6 16 26.6zm6-8.1c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z";

  var NS = "http://www.w3.org/2000/svg";

  function no(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  AMOROSO.icone = function (nome, classe) {
    var svg;
    if (nome === "whatsapp") {
      svg = no("svg", { viewBox: "0 0 32 32", fill: "currentColor" });
      svg.appendChild(no("path", { d: WHATSAPP }));
    } else {
      svg = no("svg", {
        viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
        "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round"
      });
      (ICONES[nome] || []).forEach(function (spec) {
        var tipo = spec.slice(0, spec.indexOf(":")), v = spec.slice(spec.indexOf(":") + 1);
        var n = v.split(",");
        if (tipo === "p") svg.appendChild(no("path", { d: v }));
        else if (tipo === "c") svg.appendChild(no("circle", { cx: n[0], cy: n[1], r: n[2] }));
        else if (tipo === "cf") svg.appendChild(no("circle", { cx: n[0], cy: n[1], r: n[2], fill: "currentColor", stroke: "none" }));
        else if (tipo === "r") svg.appendChild(no("rect", { x: n[0], y: n[1], width: n[2], height: n[3], rx: n[4] }));
      });
    }
    svg.setAttribute("class", "icone" + (classe ? " " + classe : ""));
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    return svg;
  };
})();
