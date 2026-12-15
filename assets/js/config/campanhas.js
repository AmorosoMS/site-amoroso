/* ==========================================================================
   CAMPANHAS ESPECIAIS (Natal, Ano Novo, Páscoa, Dia das Mães, aniversário, sorteios...)
   - "exibirSecao": liga ou desliga a seção inteira.
   - A seção só aparece se houver pelo menos uma campanha ativa e dentro do prazo.

   Sorteios e premiações: só publique com o material oficial e o regulamento.
   Use o campo "regulamento" para o link do regulamento (PDF em campanhas/).

   Campos de cada campanha:
     id, ativo, inicio, fim (AAAA-MM-DD)
     titulo, texto
     imagem       arte da campanha (assets/img/... ou campanhas/...)
     alt          descrição da imagem
     botao        { texto, href } opcional
     regulamento  link do regulamento (opcional)
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.campanhas = {
  exibirSecao: false,
  titulo: "Campanhas especiais",
  itens: [
    /* Exemplo:
    {
      id: "natal-2026",
      ativo: true,
      inicio: "2026-12-15",
      fim: "2026-12-24",
      titulo: "Natal Amoroso",
      texto: "Tudo para a sua ceia de Natal.",
      imagem: "campanhas/natal-2026.webp",
      alt: "Campanha de Natal do Supermercado Amoroso",
      botao: { texto: "Ver ofertas", href: "#ofertas" }
    }
    */
  ]
};
