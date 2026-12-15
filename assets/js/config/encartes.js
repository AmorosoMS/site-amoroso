/* ==========================================================================
   ENCARTES E ARTES PROMOCIONAIS
   Coloque os arquivos na pasta "encartes/" e cadastre cada um abaixo.

   Campos:
     id         identificador único (sem espaços), ex.: "sexta-maluca-2026-12-18"
     titulo     nome exibido, ex.: "Sexta Maluca"
     categoria  uma das categorias da lista "categorias" abaixo
     capa       imagem de capa (JPG, PNG ou WebP). Para encartes em imagem, pode ser o próprio arquivo.
     arquivo    arquivo original (JPG, PNG, WebP ou PDF)
     inicio     primeiro dia de validade (AAAA-MM-DD)
     fim        último dia de validade (AAAA-MM-DD). Depois desse dia o encarte some sozinho.
     ativo      true para exibir, false para esconder

   Importante: só publique preços e ofertas confirmados pela loja.
   Quando não houver nenhum encarte válido, o site mostra um convite para
   acompanhar as ofertas pelo Instagram.
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.encartes = {
  categorias: [
    "Sexta Maluca",
    "Sexta Imbatível",
    "Quinta da Padaria",
    "Sexta da Padaria",
    "Campanhas especiais",
    "Campanhas sazonais"
  ],

  itens: [
    /* Exemplo (copie, ajuste e mude ativo para true):
    {
      id: "sexta-maluca-2026-12-18",
      titulo: "Sexta Maluca",
      categoria: "Sexta Maluca",
      capa: "encartes/2026-12-18-sexta-maluca.webp",
      arquivo: "encartes/2026-12-18-sexta-maluca.webp",
      inicio: "2026-12-18",
      fim: "2026-12-18",
      ativo: false
    },
    */
  ]
};
