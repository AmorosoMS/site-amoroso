/* ==========================================================================
   NOSSOS SETORES
   Campos:
     nome, descricao
     icone   nome do ícone (veja assets/js/lib/icones.js)
     imagem  foto do setor (opcional). Sem foto, o cartão mostra o ícone.
             Recomendado: 800 x 600, WebP, em assets/img/setores/
     alt     descrição da foto
     exibir  true / false

   Use fotos reais do mercado sempre que possível. Se usar foto de banco de imagens,
   confira a licença e não apresente como se fosse do próprio estabelecimento.
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.setores = [
  { nome: "Açougue", icone: "carne", exibir: true,
    descricao: "Carnes selecionadas e cortes para o churrasco e o dia a dia." },
  { nome: "Padaria e confeitaria", icone: "pao", exibir: true,
    descricao: "Pães, bolos e salgados para o café da manhã e o lanche da tarde." },
  { nome: "Hortifrúti", icone: "hortifruti", exibir: true,
    descricao: "Frutas, verduras e legumes para uma alimentação mais saudável." },
  { nome: "Mercearia", icone: "cesta", exibir: true,
    descricao: "Arroz, feijão, massas, café e tudo para abastecer a despensa." },
  { nome: "Bebidas", icone: "garrafa", exibir: true,
    descricao: "Refrigerantes, sucos, águas e bebidas para todas as ocasiões." },
  { nome: "Frios e laticínios", icone: "queijo", exibir: true,
    descricao: "Queijos, presuntos, iogurtes, leite e manteiga." },
  { nome: "Produtos de limpeza", icone: "limpeza", exibir: true,
    descricao: "Tudo para deixar a casa limpa e cuidada." },
  { nome: "Higiene e cuidados pessoais", icone: "higiene", exibir: true,
    descricao: "Produtos de higiene e cuidados para toda a família." }
];
