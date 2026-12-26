# Kingsman Barbearia

Site institucional estático da Kingsman Barbearia, em São José dos Campos. O projeto usa HTML, CSS e JavaScript puro, sem framework, dependências ou etapa de build.

## Visão geral

O conteúdo da página é montado dinamicamente a partir de `js/config.js`. A página inclui:

- topo com logo vetorizada, fachada, status de funcionamento e chamada para rolar a página;
- galeria de **Estilos**, com as fotos dos cortes e visualização ampliada;
- tabela de preços com cálculo interativo e aplicação automática do combo;
- avaliações e link para o Google Maps;
- horários e formulário de preferências de agendamento;
- localização com mapa incorporado;
- navegação responsiva, rodapé e botões de contato pelo WhatsApp.

## Como executar

Não é necessário instalar nada.

### Abrir diretamente

Abra `index.html` no navegador.

### Usar um servidor local

Um servidor local é útil para testar a página como ela será publicada:

```bash
python3 -m http.server 8000
```

Depois, acesse <http://localhost:8000>.

## Configuração do cliente

As informações específicas da barbearia ficam em `js/config.js`:

| Campo | O que controla |
|---|---|
| `secoes` | Ordem e fundo visual de cada seção |
| `nome` | Nome usado na marca, título e rodapé |
| `whatsapp` | Número usado nos links do WhatsApp, somente com DDI e DDD |
| `telefone` | Telefone exibido no rodapé |
| `mensagem` | Mensagem inicial dos links de agendamento |
| `topo` | Título, texto e foto da fachada |
| `estilos` | Nome e foto de cada corte da galeria |
| `precos` | Serviços e valores da tabela de preços |
| `combo` | Itens que formam o combo e nome do combo |
| `avaliacoes` | Nota, total, data e avaliações exibidas |
| `horarios` | Dias, horários de funcionamento e períodos fechados |
| `fusoHorario` | Fuso usado para calcular o status de funcionamento |
| `endereco` | Endereço, mapa e link do Google Maps |

### Formato dos horários

Os dias usam a convenção JavaScript: `0` é domingo e `6` é sábado.

```js
{
  rotulo: "Terça a sexta",
  dias: [2, 3, 4, 5],
  abre: 10,
  fecha: 19,
}
```

Para um período fechado, omita `abre` e `fecha`:

```js
{
  rotulo: "Domingo e segunda",
  dias: [0, 1],
}
```

## Fotos

- Foto da fachada: `img/fachada.jpg`.
- Imagens dos estilos: `img/cortes/`.
- Cada foto da galeria é cadastrada em `CONFIG.estilos` com `nome` e `foto`.
- Os nomes exibidos não precisam ser iguais ao nome físico do arquivo; use a grafia final desejada, incluindo acentos.

Exemplo:

```js
{
  nome: "Infantil Clássico",
  foto: "img/cortes/infantil-classico.jpeg",
}
```

## Estrutura do projeto

```text
.
├── index.html                 # Ponto de entrada da página
├── js/
│   ├── config.js              # Dados configuráveis do cliente
│   ├── layout.js              # Cabeçalho, navegação e rodapé
│   ├── main.js                # Montagem das seções
│   ├── utils.js               # Links, logo e funções compartilhadas
│   ├── logo.js                # Caminhos SVG da identidade visual
│   ├── efeitos.js             # Revelações, rolagem e animações globais
│   └── secoes/                # Módulos individuais das seções
├── css/
│   ├── base.css               # Reset, fontes, cores e componentes base
│   ├── cabecalho-rodape.css   # Cabeçalho e rodapé
│   ├── secoes.css             # Layout das seções e responsividade
│   └── efeitos.css            # Animações de entrada e interação
├── fonts/                     # Fontes locais do projeto
└── img/                       # Fotos e imagens do site
```

## Seções e módulos

A ordem atual é definida em `CONFIG.secoes`:

1. `topo` — apresentação e chamada para explorar o site;
2. `estilos` — galeria de cortes;
3. `precos` — tabela interativa de serviços;
4. `avaliacoes` — avaliações e nota;
5. `agendar` — horários e preferências de agendamento;
6. `local` — endereço e mapa.

Cada módulo de seção fica em `js/secoes/` e pode expor:

- `menu`: texto do link de navegação;
- `render(config)`: HTML da seção;
- `iniciar(secao, config)`: comportamento interativo após a renderização.

Para criar uma nova seção:

1. crie `js/secoes/minha-secao.js` com `SECOES["minha-secao"]`;
2. inclua o script em `index.html`, antes de `js/layout.js`;
3. adicione `{ nome: "minha-secao", fundo: "escuro" }` em `CONFIG.secoes`;
4. adicione estilos em `css/secoes.css` ou em um arquivo próprio carregado pelo HTML.

## Identidade visual e animações

- A logo é desenhada com SVG em `js/logo.js`; não depende de uma imagem para renderizar seus elementos principais.
- As cores principais estão em `:root`, em `css/base.css`.
- As fontes são locais e ficam em `fonts/`.
- As animações de entrada e rolagem são coordenadas por `js/efeitos.js` e `css/efeitos.css`.
- O site respeita `prefers-reduced-motion` e reduz animações quando essa preferência está ativa.
- O indicador “Role para explorar” aponta para a seção `#estilos` e possui uma animação sutil própria.

## Publicação no GitHub Pages

Em **Settings > Pages**:

1. escolha **Deploy from a branch**;
2. selecione o branch `main`;
3. selecione a pasta `/ (root)`;
4. salve e aguarde a publicação.

Como não há build, o GitHub Pages pode publicar diretamente a raiz do repositório.

## Adaptar para outra barbearia

1. Atualize os dados em `js/config.js`.
2. Substitua as fotos em `img/` e atualize os caminhos correspondentes.
3. Atualize a identidade vetorial em `js/logo.js`, se necessário.
4. Revise o `<title>`, a meta description e o link de fallback do WhatsApp em `index.html`.
5. Confira endereço, `placeId`, busca e chave opcional do Google Maps.
