// Tudo o que muda de um cliente para outro fica neste arquivo.
const CONFIG = {
  // Ordem das seções na página: mova as linhas para reordenar.
  // Fundos disponíveis: "escuro", "grafite", "claro" e "dourado".
  secoes: [
    { nome: "topo",       fundo: "escuro" },
    { nome: "trabalhos",  fundo: "grafite" },
    { nome: "precos",     fundo: "claro" },
    { nome: "avaliacoes", fundo: "dourado" },
    { nome: "agendar",    fundo: "claro" },
    { nome: "local",      fundo: "escuro" },
  ],

  nome: "Kingsman Barbearia",
  logo: "img/logo.jpg",
  whatsapp: "5512981497117",
  telefone: "(12) 98149-7117",
  mensagem: "Olá! Gostaria de agendar um horário",

  topo: {
    titulo: "Cabelo e barba no Jardim Satélite",
    texto: "Agende pelo WhatsApp e venha até a Av. Perseu, 883, em São José dos Campos.",
    foto: "img/fachada.jpg",
  },

  trabalhos: [
    { nome: "Degradê com barba",    foto: "img/corte-degrade-barba.jpg" },
    { nome: "Social penteado",      foto: "img/corte-social.jpg" },
    { nome: "Degradê texturizado",  foto: "img/corte-degrade-texturizado.jpg" },
    { nome: "Degradê alto",         foto: "img/corte-degrade-alto.jpg" },
  ],

  precos: [
    { nome: "Corte",         valor: 45 },
    { nome: "Barba",         valor: 45 },
    { nome: "Corte + barba", valor: 80 },
    { nome: "Sobrancelha",   valor: 20 },
  ],
  // Ao marcar os itens separados, o site troca pelo combo.
  combo: { itens: ["Corte", "Barba"], nome: "Corte + barba" },

  avaliacoes: {
    nota: "4,8",
    total: 167,
    data: "dezembro de 2026",
    // Só avaliações reais. Exemplo de item:
    // { nome: "...", estrelas: 5, texto: "...", foto: "img/pessoa.jpg" }
    itens: [],
  },

  // dias: 0 = domingo ... 6 = sábado
  horarios: [
    { rotulo: "Terça a sexta",     dias: [2, 3, 4, 5], abre: 10, fecha: 19 },
    { rotulo: "Sábado",            dias: [6],          abre: 9,  fecha: 16 },
    { rotulo: "Domingo e segunda", dias: [0, 1] },
  ],
  fusoHorario: "America/Sao_Paulo",

  endereco: {
    linha1: "Av. Perseu, 883, Jardim Satélite",
    linha2: "São José dos Campos, SP, 12230-470",
    link: "https://www.google.com/maps/search/?api=1&query=Kingsman+Barbearia&query_place_id=ChIJx3NYdENKzJQR6slgbcgtpmo",
    placeId: "ChIJx3NYdENKzJQR6slgbcgtpmo",
    busca: "Kingsman Barbearia, Av. Perseu, 883, São José dos Campos",
    // Chave da Maps Embed API (opcional). Restrinja por domínio no Google Cloud.
    chaveMaps: "",
  },
};
