SECOES.local = {
  menu: "Localização",

  render({ endereco, nome }) {
    const mapa = endereco.chaveMaps
      ? `https://www.google.com/maps/embed/v1/place?key=${endereco.chaveMaps}&q=place_id:${endereco.placeId}&zoom=16&language=pt-BR`
      : `https://www.google.com/maps?q=${encodeURIComponent(endereco.busca)}&z=16&hl=pt-BR&output=embed`;

    return `
      <div class="w duas">
        <div>
          <h2>Localização</h2>
          <address>${endereco.linha1}<br>${endereco.linha2}</address>
          <a class="sec" href="${endereco.link}" target="_blank" rel="noopener">Abrir no Google Maps</a>
        </div>
        <iframe class="mapa" title="Mapa da ${nome}" src="${mapa}" loading="lazy" allowfullscreen
                referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>`;
  },
};
