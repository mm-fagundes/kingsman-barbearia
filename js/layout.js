// Cabeçalho e rodapé. Os links seguem a ordem definida em CONFIG.secoes.
function linksDoMenu() {
  return CONFIG.secoes
    .filter(({ nome }) => SECOES[nome]?.menu)
    .map(({ nome }) => `<a href="#${nome}">${SECOES[nome].menu}</a>`)
    .join("");
}

function montarCabecalho(cabecalho) {
  cabecalho.innerHTML = `
    <div class="w nav">
      <a class="marca" href="#topo">${CONFIG.nome}</a>
      ${botaoWhatsApp("Agendar", "btn agm")}
      <button type="button" class="menu" aria-expanded="false">Menu</button>
      <nav>${linksDoMenu()}${botaoWhatsApp()}</nav>
    </div>`;

  const botao = cabecalho.querySelector(".menu");
  const nav = cabecalho.querySelector("nav");
  let posicaoAoAbrir = 0;

  const abrir = (aberto) => {
    nav.classList.toggle("aberto", aberto);
    botao.setAttribute("aria-expanded", aberto);
  };
  botao.addEventListener("click", () => {
    posicaoAoAbrir = scrollY;
    abrir(!nav.classList.contains("aberto"));
  });
  nav.addEventListener("click", (e) => e.target.closest("a") && abrir(false));
  addEventListener("scroll", () => Math.abs(scrollY - posicaoAoAbrir) > 40 && abrir(false), { passive: true });
}

function montarRodape(rodape) {
  const { nome, logo, telefone, whatsapp, endereco } = CONFIG;
  rodape.innerHTML = `
    <div class="w cols">
      <div><img src="${logo}" alt="${nome}"></div>
      <div><h3>Navegação</h3>${linksDoMenu()}</div>
      <div>
        <h3>Contato</h3>
        ${botaoWhatsApp("WhatsApp", "")}
        <a href="tel:+${whatsapp}">${telefone}</a>
      </div>
      <div><h3>Endereço</h3><p>${endereco.linha1}<br>${endereco.linha2}</p></div>
    </div>
    <div class="w base">© ${new Date().getFullYear()} ${nome}</div>`;
}
