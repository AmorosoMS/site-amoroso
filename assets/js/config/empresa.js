/* ==========================================================================
   DADOS DA EMPRESA
   Altere aqui telefone, endereço, redes sociais e dados do site.
   Todas as seções da página leem estas informações automaticamente.
   ========================================================================== */
window.AMOROSO = window.AMOROSO || {};

AMOROSO.empresa = {
  nomeComercial: "Supermercado Amoroso",
  razaoSocial: "Amoroso Delicatessen Ltda.",
  cnpj: "26.676.257/0001-51",
  fundacao: "2016-12-07",
  slogan: "Um atendimento diferenciado",

  endereco: {
    logradouro: "Avenida Hildebrando Neno de Aragão",
    logradouroCurto: "Av. Hildebrando Neno de Aragão",
    numero: "304",
    // Bairro em confirmação com o proprietário. Enquanto estiver vazio, não aparece no site.
    bairro: "",
    cidade: "Nova Andradina",
    estado: "Mato Grosso do Sul",
    uf: "MS",
    cep: "79750-000",
    pais: "Brasil",
    codigoPais: "BR"
  },

  telefone: {
    exibicao: "(67) 99630-2346",
    discagem: "+5567996302346"
  },

  whatsapp: {
    numero: "5567996302346",
    mensagem: "Olá! Acessei o site do Supermercado Amoroso e gostaria de algumas informações."
  },

  instagram: {
    usuario: "@amoroso_supermercado",
    url: "https://www.instagram.com/amoroso_supermercado/"
  },

  mapa: {
    // Botão "Como chegar"
    comoChegar: "https://www.google.com/maps/search/?api=1&query=Supermercado+Amoroso+Nova+Andradina+MS",
    // Mapa incorporado (só carrega quando o visitante clica em "Ver mapa").
    // PENDENTE: confirmar se o ponto exibido é a localização exata do mercado.
    incorporar: "https://www.google.com/maps?q=Av.+Hildebrando+Neno+de+Arag%C3%A3o,+304,+Nova+Andradina+-+MS,+79750-000&output=embed"
  },

  site: {
    url: "https://amorososupermercado.com.br/",
    imagemCompartilhamento: "https://amorososupermercado.com.br/assets/img/social/og-amoroso.jpg",
    logo: "https://amorososupermercado.com.br/assets/img/logo/logo-amoroso-960.png"
  }
};
