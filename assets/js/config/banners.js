/* ==========================================================================
   BANNERS DO TOPO (Hero)
   - Com 1 banner ativo: aparece fixo, sem setas nem bolinhas.
   - Com 2 ou mais: vira carrossel automático.

   Campos:
     id            identificador único (sem espaços)
     ativo         true / false
     inicio, fim   datas AAAA-MM-DD (opcional) para campanhas com prazo
     titulo, texto chamada e texto complementar
     botoes        lista de { texto, href, estilo: "primario" | "secundario" }
     imagemDesktop imagem larga (recomendado 1920 x 640, WebP ou JPG)
     imagemMobile  imagem para celular (recomendado 900 x 1100)
     alt           descrição da imagem (acessibilidade e Google)
     somenteImagem true quando a arte já tem o texto escrito nela.
                   Nesse caso, o banner inteiro vira um link para "link".
   Banner sem imagem usa o visual institucional (vermelho) com o quadro "Hoje no Amoroso".
   Coloque as imagens em: assets/img/banners/
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.banners = [
  {
    id: "institucional",
    ativo: true,
    titulo: "Qualidade e economia para o seu dia a dia.",
    texto: "Tudo o que você precisa para sua família, com o atendimento diferenciado do Supermercado Amoroso.",
    botoes: [
      { texto: "Confira nossas ofertas", href: "#ofertas", estilo: "primario" },
      { texto: "Como chegar", href: "#localizacao", estilo: "secundario" }
    ]
  }

  /* Exemplo de banner de campanha (copie, ajuste e mude ativo para true):
  ,{
    id: "natal-2026",
    ativo: false,
    inicio: "2026-12-15",
    fim: "2026-12-24",
    somenteImagem: true,
    imagemDesktop: "assets/img/banners/natal-2026-desktop.webp",
    imagemMobile: "assets/img/banners/natal-2026-mobile.webp",
    alt: "Natal no Supermercado Amoroso",
    link: "#ofertas"
  }
  */
];
