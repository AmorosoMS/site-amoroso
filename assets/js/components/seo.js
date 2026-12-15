/* Dados estruturados Schema.org (GroceryStore), gerados a partir das configurações */
window.AMOROSO = window.AMOROSO || {};
AMOROSO.componentes = AMOROSO.componentes || {};

AMOROSO.componentes.seo = function () {
  "use strict";
  var emp = AMOROSO.empresa, T = AMOROSO.tempo;
  var hoje = T.agora().data;
  var per = null;
  AMOROSO.horarios.periodos.forEach(function (p) {
    if ((!p.inicio || hoje >= p.inicio) && (!p.fim || hoje <= p.fim)) per = p;
  });
  var DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var horarios = [];
  if (per) {
    Object.keys(per.semana).forEach(function (d) {
      per.semana[d].forEach(function (f) {
        horarios.push({ "@type": "OpeningHoursSpecification", dayOfWeek: DIAS[d], opens: f[0], closes: f[1] });
      });
    });
  }
  // Datas especiais (fechado = opens/closes 00:00)
  (AMOROSO.horarios.excecoes || []).forEach(function (e) {
    if (e.data < hoje) return;
    if (e.fechado) horarios.push({ "@type": "OpeningHoursSpecification", validFrom: e.data, validThrough: e.data, opens: "00:00", closes: "00:00" });
    else (e.faixas || []).forEach(function (f) {
      horarios.push({ "@type": "OpeningHoursSpecification", validFrom: e.data, validThrough: e.data, opens: f[0], closes: f[1] });
    });
  });

  var endereco = {
    "@type": "PostalAddress",
    streetAddress: emp.endereco.logradouro + ", " + emp.endereco.numero,
    addressLocality: emp.endereco.cidade,
    addressRegion: emp.endereco.uf,
    postalCode: emp.endereco.cep,
    addressCountry: emp.endereco.codigoPais
  };

  var dados = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": emp.site.url + "#supermercado",
    name: emp.nomeComercial,
    legalName: emp.razaoSocial,
    slogan: emp.slogan,
    url: emp.site.url,
    logo: emp.site.logo,
    image: emp.site.imagemCompartilhamento,
    telephone: emp.telefone.discagem,
    foundingDate: emp.fundacao,
    taxID: emp.cnpj,
    address: endereco,
    hasMap: emp.mapa.comoChegar,
    sameAs: [emp.instagram.url],
    openingHoursSpecification: horarios
  };

  var s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(dados);
  document.head.appendChild(s);
};
