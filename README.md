# Kingsman Barbearia

Site estático (HTML, CSS e JavaScript), sem etapa de build. Roda no GitHub Pages
ou abrindo o `index.html` no navegador.

## Onde mexer

| Quero mudar | Arquivo |
|---|---|
| Ordem e fundo das seções | `js/config.js`, lista `secoes` |
| Textos, preços, horários, WhatsApp, avaliações | `js/config.js` |
| Fotos | pasta `img/` |
| Cores | `css/base.css`, bloco `:root` |
| Animações | `js/efeitos.js` e `css/efeitos.css` |
| Logo vetorizada | `js/logo.js` (específica de cada cliente) |
| Layout de uma seção | `css/secoes.css` e `js/secoes/` |

## Criar uma seção nova

1. Crie `js/secoes/minha-secao.js` definindo `SECOES["minha-secao"] = { menu, render, iniciar }`.
2. Inclua o `<script>` no `index.html`, antes de `js/layout.js`.
3. Adicione `{ nome: "minha-secao", fundo: "escuro" }` em `secoes`.

## Para usar em outro cliente

Além do `config.js` e da pasta `img/`, gere um novo `js/logo.js`, troque o título e a descrição no
`index.html`, o link dentro de `<noscript>` e os textos fixos das seções.

## Publicar no GitHub Pages

Em Settings > Pages, escolha "Deploy from a branch", o branch `main` e a pasta `/ (root)`.
