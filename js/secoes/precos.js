SECOES.precos = {
  menu: "Tabela de preços",

  render: ({ precos }) => `
    <div class="w precos">
      <h2>Tabela de preços</h2>
      <p class="intro">Toque nos serviços para somar e agendar.</p>
      <div class="quadro">
        <table>
          <thead><tr><th scope="col">Serviço</th><th scope="col">Valor</th></tr></thead>
          <tbody>
            ${precos.map((p) => `
              <tr>
                <th scope="row"><label><input type="checkbox" value="${p.nome}"><span>${p.nome}</span></label></th>
                <td>${dinheiro(p.valor)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
        <div class="soma">
          <div aria-live="polite">
            <span class="resumo"></span>
            <strong class="total"></strong>
          </div>
          ${botaoWhatsApp()}
        </div>
      </div>
    </div>`,

  iniciar(secao, { precos, combo }) {
    const caixas = [...secao.querySelectorAll("input")];
    const caixa = (nome) => caixas.find((c) => c.value === nome);
    const preco = (nome) => precos.find((p) => p.nome === nome)?.valor ?? 0;

    // Evita somar o combo junto com os itens avulsos. Retorna o aviso de desconto.
    function aplicarCombo(marcada) {
      if (!combo || !marcada?.checked) return "";
      const caixaCombo = caixa(combo.nome);
      const avulsas = combo.itens.map(caixa);
      if (!caixaCombo || avulsas.some((c) => !c)) return "";

      if (marcada === caixaCombo) {
        avulsas.forEach((c) => (c.checked = false));
      } else if (avulsas.includes(marcada)) {
        caixaCombo.checked = false;
        if (avulsas.every((c) => c.checked)) {
          avulsas.forEach((c) => (c.checked = false));
          caixaCombo.checked = true;
          const economia = combo.itens.reduce((s, n) => s + preco(n), 0) - preco(combo.nome);
          return economia > 0 ? ` (combo aplicado, ${dinheiro(economia)} a menos)` : "";
        }
      }
      return "";
    }

    function atualizar(marcada) {
      const aviso = aplicarCombo(marcada);
      const escolhidos = caixas.filter((c) => c.checked).map((c) => c.value);
      const total = escolhidos.reduce((s, n) => s + preco(n), 0);
      const nomes = escolhidos.join(", ");

      caixas.forEach((c) => c.closest("tr").classList.toggle("on", c.checked));
      secao.querySelector(".resumo").textContent = nomes ? nomes + aviso : "Nenhum serviço selecionado";
      secao.querySelector(".total").textContent = dinheiro(total);
      secao.querySelector(".soma a").href = linkWhatsApp(
        nomes ? `. Serviço: ${nomes}. Total: ${dinheiro(total)}` : ""
      );
    }

    caixas.forEach((c) => c.addEventListener("change", () => atualizar(c)));
    // A linha inteira marca o serviço.
    secao.querySelectorAll("tbody tr").forEach((linha) =>
      linha.addEventListener("click", (e) => {
        if (!e.target.closest("label")) linha.querySelector("input").click();
      })
    );
    atualizar();
  },
};
