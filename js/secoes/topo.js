SECOES.topo = {
  render: ({ topo, nome }) => `
    <div class="w hero">
      <div class="hero-marca">
        ${logoCompleta("logo-grande")}
        <h1>${topo.titulo}</h1>
        <p>${topo.texto}</p>
        <div class="acoes">
          ${botaoWhatsApp()}
          <a class="sec" href="#estilos">Ver estilos</a>
        </div>
        <p class="status"></p>
      </div>
      <div class="vitrine">
        <div class="janela"><img src="${topo.foto}" alt="Fachada da ${nome}"></div>
        <div class="selo" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <path id="roda" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" fill="none"/>
            <text><textPath href="#roda" textLength="278">KINGSMAN ◆ BARBEARIA ◆ SJC ◆ </textPath></text>
          </svg>
          ${desenho(["k"], "200 292 50 50", "selo-k")}
        </div>
      </div>
      <a class="scroll-cue" href="#estilos" aria-label="Rolar para ver nossos estilos">
        <span>Role para explorar</span>
        <i aria-hidden="true"></i>
      </a>
    </div>
    <div class="faixa" aria-hidden="true">
      <div>${"<span>Cabelo</span><i></i><span>Barba</span><i></i><span>Sobrancelha</span><i></i>".repeat(6)}</div>
    </div>`,

  // Mostra se a barbearia está aberta agora.
  iniciar(secao, { horarios }) {
    const { dia, hora } = agoraNaBarbearia();
    const hoje = horarios.find((h) => h.dias.includes(dia) && h.abre !== undefined);
    const aberto = hoje && hora >= hoje.abre && hora < hoje.fecha;
    const status = secao.querySelector(".status");
    status.classList.toggle("aberto", Boolean(aberto));
    status.textContent = aberto ? `Aberto agora, até as ${hoje.fecha}h` : "Fechado agora. Você pode deixar sua mensagem.";
  },
};
