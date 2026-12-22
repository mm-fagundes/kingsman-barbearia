// Funções usadas por várias partes do site.
const SECOES = {};

function linkWhatsApp(complemento = "") {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.mensagem + complemento)}`;
}

function botaoWhatsApp(texto = "Agendar via WhatsApp", classe = "btn", complemento = "") {
  return `<a class="${classe}" href="${linkWhatsApp(complemento)}" target="_blank" rel="noopener">${texto}</a>`;
}

const dinheiro = (valor) => `R$ ${valor.toLocaleString("pt-BR")}`;
