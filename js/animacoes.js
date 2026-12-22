// Os blocos aparecem ao descer a página e voltam a sumir ao subir.
function iniciarAnimacoes() {
  if (!("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas) => {
    let ordem = 0;
    for (const entrada of entradas) {
      const el = entrada.target;
      if (entrada.isIntersecting && entrada.intersectionRatio >= 0.15) {
        if (!el.classList.contains("vis")) {
          el.style.transitionDelay = `${ordem++ * 0.12}s`;
          el.classList.add("vis");
        }
      } else if (!entrada.isIntersecting && entrada.boundingClientRect.top > 0) {
        el.style.transitionDelay = "0s";
        el.classList.remove("vis");
      }
    }
  }, { threshold: [0, 0.15], rootMargin: "0px 0px -10% 0px" });

  const alvos = ".hero > *, .bloco h2, .intro, .quadro, .gal figure, .topo, .trilho, .duas > *, .cols > div";
  document.querySelectorAll(alvos).forEach((el) => {
    el.classList.add("rev");
    observador.observe(el);
  });
}
