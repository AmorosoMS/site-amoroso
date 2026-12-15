# Portal Supermercado Amoroso — Página inicial

Site oficial do Supermercado Amoroso (Nova Andradina – MS).
Domínio: https://amorososupermercado.com.br

Etapa atual: página inicial pública. Não há banco de dados, login nem painel administrativo.

## Tecnologias

- HTML5, CSS3 e JavaScript puro, sem framework e sem etapa de compilação.
- Fontes Montserrat e Inter hospedadas no próprio site (nenhuma chamada a servidores externos).
- Site estático: funciona em qualquer hospedagem (Netlify, Cloudflare Pages, GitHub Pages, hospedagem comum).

## Estrutura

```
index.html                 Página inicial (estrutura das seções e metadados de SEO)
_headers                   Cache e segurança (lido por Netlify e Cloudflare Pages)
robots.txt, sitemap.xml    Indexação no Google
site.webmanifest, favicon.ico
encartes/                  Arquivos dos encartes (JPG, PNG, WebP, PDF)
campanhas/                 Artes e regulamentos de campanhas
assets/
  css/
    tokens.css             Cores, fontes e medidas (identidade visual)
    base.css               Estilos básicos
    componentes.css        Botões, tabelas de horário, selos, botão do WhatsApp
    secoes.css             Cada seção da página
  js/
    config/                >>> DADOS EDITÁVEIS (é aqui que se altera o conteúdo)
      empresa.js           Nome, CNPJ, endereço, telefone, WhatsApp, Instagram, mapa
      horarios.js          Horários, feriados e datas especiais
      banners.js           Banners do topo
      encartes.js          Encartes e ofertas
      campanhas.js         Campanhas especiais
      setores.js           Setores do mercado
      conteudo.js          Textos das seções
      navegacao.js         Itens do menu
    lib/                   util.js (DOM/links), icones.js (ícones SVG), tempo.js (datas e horários)
    components/            Um arquivo por seção da página
    main.js                Inicialização
  img/
    logo/                  Logomarca original (SVG, PNG e WebP gerados do PDF oficial)
    icons/                 Favicon e ícones de celular
    social/                Imagem de compartilhamento (1200x630)
    banners/, setores/, institucional/   Fotos (adicionar aqui)
  fonts/                   Montserrat e Inter
```

## Ver o site no computador

Opção 1: dar dois cliques em `index.html`.

Opção 2 (igual à hospedagem): na pasta do site, executar
`python -m http.server 8000` e abrir http://localhost:8000

Para simular outra data ou hora (testar horários, feriados e validade de encartes):
`http://localhost:8000/?agora=2026-12-25T10:00`

## Publicar

A pasta inteira é o site. Basta enviar todo o conteúdo para a hospedagem (a página inicial é `index.html`).
Depois de publicar, conferir: página abre com https, menu, botões de WhatsApp e telefone, mapa e encartes.

Ao mudar arquivos CSS ou JS de `lib/` e `components/`, aumente o número `?v=1` no `index.html`
(por exemplo, para `?v=2`), para que os visitantes recebam a versão nova.
Os arquivos de `config/` não precisam disso: o navegador sempre confere se houve mudança.

## Como alterar

### Horários
`assets/js/config/horarios.js`
- Mudança de horário a partir de uma data: coloque `fim` no período atual e crie um novo período com `inicio`.
- Feriado com horário reduzido: adicione em `feriados`, ex.: `{ data: "2027-04-21", nome: "Tiradentes" }`.
- Dia fechado ou com horário especial: adicione em `excecoes`.
- Formato das datas: `AAAA-MM-DD`. Fuso: America/Campo_Grande.
- O site calcula sozinho "Aberto agora / Fechado" e monta o quadro de horários em todas as seções.

### Telefone, WhatsApp, endereço, Instagram
`assets/js/config/empresa.js`
Se mudar telefone ou endereço, atualize também o bloco `<noscript>` do `index.html`.
O bairro está vazio de propósito até a confirmação. Ao preencher, ele aparece em todo o site.

### Encartes
1. Coloque o arquivo em `encartes/` (nome sugerido: `2026-12-18-sexta-maluca.webp`).
2. Cadastre em `assets/js/config/encartes.js` com título, categoria, datas e `ativo: true`.
O encarte aparece na data de início e some sozinho depois da data de fim.
Encartes em imagem abrem ampliados com zoom; PDF abre em outra aba.

### Banners do topo
`assets/js/config/banners.js` (o arquivo explica os campos e traz um exemplo).
Tamanhos recomendados: 1920 x 640 (computador) e 900 x 1100 (celular), em WebP.
Com um banner não aparecem controles; com dois ou mais vira carrossel.

### Campanhas especiais
`assets/js/config/campanhas.js`: mude `exibirSecao` para `true` e cadastre a campanha.
Sorteios e premiações: publicar somente com o material oficial e o regulamento.

### Fotos
- Setores: coloque em `assets/img/setores/` e informe em `imagem` no `setores.js` (800 x 600).
- Fachada ou interior: coloque em `assets/img/institucional/` e informe em `sobre.imagem` no `conteudo.js`.
- Prefira WebP e fotos com menos de 200 KB.

### Cores e fontes
`assets/css/tokens.css`

## Decisões técnicas

- **Sem framework:** a página é simples e rápida; HTML/CSS/JS puro facilita a manutenção e qualquer hospedagem.
- **Dados centralizados em `config/`:** nenhuma informação comercial fica espalhada no código.
- **Conteúdo montado via JavaScript:** o Google lê normalmente. Os metadados e o compartilhamento (Open Graph) ficam fixos no `index.html`.
- **Mapa sob demanda:** o Google Maps só carrega quando o visitante clica, economizando dados e evitando cookies de terceiros.
- **Sem rastreadores e sem cookies:** adequado à LGPD. Se no futuro for instalado Google Analytics ou Pixel, será necessário aviso de consentimento.
- **Dados estruturados (Schema.org GroceryStore)** gerados a partir das configurações.

## Adicionar novos módulos no futuro

1. Crie a configuração em `assets/js/config/` (se houver dados editáveis).
2. Crie o componente em `assets/js/components/nome.js` registrando `AMOROSO.componentes.nome`.
3. Adicione o espaço no `index.html`, o `<script>` e o nome na lista `ordem` do `main.js`.
4. Módulos que exigem login, pedidos ou banco de dados (painel, delivery, área do cliente) precisarão de
   um backend. O ideal é criar uma API separada e consumir a partir destes componentes, mantendo esta página estática.

## Pendências

- [ ] Bairro do endereço (divergência entre materiais).
- [ ] Conferir se o ponto do mapa corresponde à entrada do mercado.
- [ ] Fotos reais: fachada/interior e setores (hoje os setores usam ícones).
- [ ] Confirmar os setores: Bebidas, Frios e laticínios, Limpeza, Higiene.
- [ ] Cadastrar os feriados com horário de feriado (07h30 às 13h).
- [ ] Primeiros encartes para publicar.
- [ ] Hospedagem e apontamento do domínio no registro.br.
