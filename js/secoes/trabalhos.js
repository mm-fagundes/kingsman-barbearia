SECOES.trabalhos = {
  menu: "Trabalhos",

  render: ({ trabalhos }) => `
    <div class="w">
      ${floreio()}
      <h2>Trabalhos</h2>
      <p class="intro">Toque numa foto para ver de perto e pedir o mesmo corte.</p>
      <div class="gal">
        ${trabalhos.map((t) => `
          <figure>
            <button type="button" class="ampliar" aria-label="Ampliar ${t.nome}">
              <img src="${t.foto}" alt="Corte ${t.nome.toLowerCase()}">
            </button>
            <figcaption>
              <h3>${t.nome}</h3>
              ${botaoWhatsApp("Quero este corte", "link", `. Quero o corte: ${t.nome}.`)}
            </figcaption>
          </figure>`).join("")}
      </div>
    </div>`,

  iniciar(secao, { trabalhos }) {
    const janela = document.createElement("dialog");
    janela.className = "lupa";
    janela.setAttribute("aria-label", "Foto ampliada");
    janela.innerHTML = `
      <img alt="">
      <p></p>
      <div>
        <button type="button" data-passo="-1" aria-label="Foto anterior">‹</button>
        <a class="btn" target="_blank" rel="noopener">Quero este corte</a>
        <button type="button" data-passo="1" aria-label="Próxima foto">›</button>
      </div>
      <button type="button" class="fechar" aria-label="Fechar">×</button>`;
    secao.append(janela);

    let atual = 0;
    const mostrar = (i) => {
      atual = (i + trabalhos.length) % trabalhos.length;
      const t = trabalhos[atual];
      janela.querySelector("img").src = t.foto;
      janela.querySelector("img").alt = `Corte ${t.nome.toLowerCase()}`;
      janela.querySelector("p").textContent = t.nome;
      janela.querySelector("a").href = linkWhatsApp(`. Quero o corte: ${t.nome}.`);
    };
    secao.querySelectorAll(".ampliar").forEach((b, i) =>
      b.addEventListener("click", () => { mostrar(i); janela.showModal(); })
    );
    janela.addEventListener("click", (e) => {
      const passo = e.target.dataset.passo;
      if (passo) mostrar(atual + Number(passo));
      else if (e.target === janela || e.target.classList.contains("fechar")) janela.close();
    });
    janela.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "ArrowRight") mostrar(atual + 1);
    });
  },
};
