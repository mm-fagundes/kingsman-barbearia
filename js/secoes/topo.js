SECOES.topo = {
  render: ({ topo, nome }) => `
    <div class="w hero">
      <div>
        <h1>${topo.titulo}</h1>
        <p>${topo.texto}</p>
        <div class="acoes">
          ${botaoWhatsApp()}
          <a class="sec" href="#trabalhos">Ver trabalhos</a>
        </div>
        <p class="status"></p>
      </div>
      <img class="foto" src="${topo.foto}" alt="Fachada da ${nome}">
    </div>`,

  // Mostra se a barbearia está aberta agora.
  iniciar(secao, { horarios, fusoHorario }) {
    const partes = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        timeZone: fusoHorario, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
      }).formatToParts(new Date()).map((p) => [p.type, p.value])
    );
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(partes.weekday);
    const hora = Number(partes.hour) + Number(partes.minute) / 60;
    const hoje = horarios.find((h) => h.dias.includes(dia) && h.abre !== undefined);
    const aberto = hoje && hora >= hoje.abre && hora < hoje.fecha;

    secao.querySelector(".status").textContent = aberto
      ? `Aberto agora, até as ${hoje.fecha}h`
      : "Fechado agora. Você pode deixar sua mensagem.";
  },
};
