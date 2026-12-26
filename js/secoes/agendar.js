SECOES.agendar = {
  menu: "Horários",

  render({ horarios, precos }) {
    const campo = (nome, opcoes) => `
      <fieldset>
        <legend>${nome}</legend>
        <div class="fichas">
          ${opcoes.map((o) => `<label><input type="radio" name="${nome}" value="${o}"><span>${o}</span></label>`).join("")}
        </div>
      </fieldset>`;
    const semana = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    const diasAbertos = horarios.filter((h) => h.abre !== undefined).flatMap((h) => h.dias);

    return `
      <div class="w duas">
        <div>
          ${emblema("enfeite")}
          <h2>Horários</h2>
          <dl>
            ${horarios.map((h) => `
              <dt class="${h.dias.includes(agoraNaBarbearia().dia) ? "hoje" : ""}">${h.rotulo}</dt>
              <dd>${h.abre === undefined ? "Fechado" : `${h.abre}h às ${h.fecha}h`}</dd>`).join("")}
          </dl>
        </div>
        <div>
          <h2>Agendamento</h2>
          <p class="intro">Indique sua preferência. A confirmação é feita na conversa.</p>
          <form>
            ${campo("Serviço", precos.map((p) => p.nome))}
            ${campo("Dia", diasAbertos.map((d) => semana[d]))}
            ${campo("Período", ["Manhã", "Tarde"])}
            ${botaoWhatsApp()}
          </form>
        </div>
      </div>`;
  },

  iniciar(secao) {
    const form = secao.querySelector("form");
    form.addEventListener("change", () => {
      const escolhas = [...new FormData(form)]
        .filter(([, valor]) => valor)
        .map(([campo, valor]) => `. ${campo}: ${valor}`)
        .join("");
      form.querySelector("a").href = linkWhatsApp(escolhas);
    });
  },
};
