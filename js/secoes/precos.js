// Faz o total "correr" até o novo valor.
function contar(el, destino) {
  const inicio = Number(el.dataset.valor || 0);
  el.dataset.valor = destino;
  const t0 = performance.now();
  const passo = (t) => {
    if (Number(el.dataset.valor) !== destino) return;
    const k = Math.min(1, (t - t0) / 400);
    el.textContent = dinheiro(Math.round(inicio + (destino - inicio) * (1 - (1 - k) ** 3)));
    if (k < 1) requestAnimationFrame(passo);
  };
  el.textContent = dinheiro(inicio);
  requestAnimationFrame(passo);
}

SECOES.precos = {
  menu: "Tabela de preços",

  render: ({ precos }) => `
    <div class="w precos">
      <div class="precos-intro">
        ${emblema("precos-emblema")}
        <p class="precos-kicker">Cuidado nos detalhes</p>
        <h2>Tabela de preços</h2>
        <div class="precos-nota">
          <span class="precos-nota-linha"></span>
          <p>Um bom corte começa antes da tesoura.</p>
        </div>
      </div>
      <div class="cardapio">
        <div class="cardapio-cabecalho">
          <span>Serviço</span>
          <span>Valor</span>
        </div>
        <ul>
          ${precos.map((p) => `
            <li>
              <label>
                <input type="checkbox" value="${p.nome}">
                <span class="item">${p.nome}</span>
                <span class="pontos"></span>
                <span class="valor">${dinheiro(p.valor)}</span>
              </label>
            </li>`).join("")}
        </ul>
        <div class="soma">
          <span class="resumo" aria-live="polite"></span>
          <strong class="total"></strong>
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

      caixas.forEach((c) => c.closest("li").classList.toggle("on", c.checked));
      secao.querySelector(".resumo").textContent = nomes ? nomes + aviso : "Nenhum serviço selecionado";
      contar(secao.querySelector(".total"), total);
      secao.querySelector(".soma a").href = linkWhatsApp(
        nomes ? `. Serviço: ${nomes}. Total: ${dinheiro(total)}` : ""
      );
    }

    caixas.forEach((c) => c.addEventListener("change", () => atualizar(c)));
    atualizar();
  },
};
