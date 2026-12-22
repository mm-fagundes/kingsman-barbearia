SECOES.trabalhos = {
  menu: "Trabalhos",

  render: ({ trabalhos }) => `
    <div class="w">
      <h2>Trabalhos</h2>
      <p class="intro">Escolha uma referência e envie o nome do corte na mensagem.</p>
      <div class="gal">
        ${trabalhos.map((t) => `
          <figure>
            <img src="${t.foto}" alt="Corte ${t.nome.toLowerCase()}">
            <figcaption>
              <h3>${t.nome}</h3>
              ${botaoWhatsApp("Quero este corte", "link", `. Quero o corte: ${t.nome}.`)}
            </figcaption>
          </figure>`).join("")}
      </div>
    </div>`,
};
