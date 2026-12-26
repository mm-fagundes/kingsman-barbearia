// Funções usadas por várias partes do site.
const SECOES = {};

function linkWhatsApp(complemento = "") {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem + complemento)}`;
}

function botaoWhatsApp(texto = "Agendar via WhatsApp", classe = "btn", complemento = "") {
  return `<a class="${classe}" href="${linkWhatsApp(complemento)}" target="_blank" rel="noopener">${texto}</a>`;
}

const dinheiro = (valor) => `R$ ${valor.toLocaleString("pt-BR")}`;

// Peças da identidade visual, desenhadas a partir da logo (js/logo.js).
const OURO = ["florao", "base"];
function desenho(partes, viewBox, classe = "", rotulo = "") {
  const caminhos = partes
    .map((p) => `<path class="${OURO.includes(p) ? "de-ouro" : "de-giz"}" fill-rule="evenodd" d="${LOGO[p]}"/>`)
    .join("");
  const aria = rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"';
  return `<svg class="${classe}" viewBox="${viewBox}" ${aria}>${caminhos}</svg>`;
}
const logoCompleta = (classe) => desenho(["arco", "florao", "barbearia", "base", "k"], "15 35 417 332", classe, CONFIG.nome);
const floreio = () => desenho(["florao"], "32 148 386 58", "floreio");
const emblema = (classe) => desenho(["base", "k"], "78 258 292 108", classe);

function agoraNaBarbearia() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: CONFIG.fusoHorario, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(new Date()).map((x) => [x.type, x.value])
  );
  return {
    dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday),
    hora: Number(p.hour) + Number(p.minute) / 60,
  };
}
