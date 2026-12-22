// Monta a página na ordem de CONFIG.secoes.
const conteudo = document.getElementById("conteudo");

for (const { nome, fundo } of CONFIG.secoes) {
  const modulo = SECOES[nome];
  if (!modulo) {
    console.warn(`Seção desconhecida em config.js: ${nome}`);
    continue;
  }
  const secao = document.createElement("section");
  secao.id = nome;
  secao.className = `bloco fundo-${fundo}`;
  secao.innerHTML = modulo.render(CONFIG);
  conteudo.append(secao);
  modulo.iniciar?.(secao, CONFIG);
}

montarCabecalho(document.getElementById("cabecalho"));
montarRodape(document.getElementById("rodape"));
iniciarAnimacoes();

// Como a página é montada por script, é preciso rolar até a âncora depois.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
