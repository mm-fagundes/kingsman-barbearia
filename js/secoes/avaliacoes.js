SECOES.avaliacoes = {
  menu: "Avaliações",

  render({ avaliacoes, endereco }) {
    const cartao = (a) => `
      <li class="rv">
        <div class="quem">
          ${a.foto ? `<img class="av" src="${a.foto}" alt="">` : `<span class="av">${a.nome[0]}</span>`}
          <div>
            <b>${a.nome}</b>
            <span class="est" aria-label="${a.estrelas} de 5 estrelas">${"★".repeat(a.estrelas)}${"☆".repeat(5 - a.estrelas)}</span>
          </div>
        </div>
        <p>${a.texto}</p>
      </li>`;
    const exemplo = `
      <li class="rv vazio">
        <div class="quem">
          <span class="av"></span>
          <div><b>Nome do cliente</b><span class="est">☆☆☆☆☆</span></div>
        </div>
        <p>Exemplo de layout: o texto da avaliação real entra aqui.</p>
      </li>`;

    return `
      <div class="w">
        ${floreio()}
        <div class="topo">
          <div>
            <h2>Quem senta na cadeira, recomenda</h2>
            <p class="nota"><strong>${avaliacoes.nota}</strong> em ${avaliacoes.total} avaliações no Google (${avaliacoes.data})</p>
          </div>
          <div class="setas">
            <button type="button" data-direcao="-1" aria-label="Avaliação anterior">‹</button>
            <button type="button" data-direcao="1" aria-label="Próxima avaliação">›</button>
          </div>
        </div>
        <ul class="trilho" tabindex="0">
          ${avaliacoes.itens.length ? avaliacoes.itens.map(cartao).join("") : exemplo.repeat(5)}
        </ul>
        <a class="sec" href="${endereco.link}" target="_blank" rel="noopener">Ver todas no Google</a>
      </div>`;
  },

  iniciar(secao) {
    const trilho = secao.querySelector(".trilho");
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    secao.querySelectorAll(".setas button").forEach((botao) =>
      botao.addEventListener("click", () => {
        trilho.scrollBy({
          left: botao.dataset.direcao * (trilho.firstElementChild.offsetWidth + 16),
          behavior: semMovimento ? "auto" : "smooth",
        });
      })
    );
  },
};
