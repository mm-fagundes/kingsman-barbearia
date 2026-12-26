// Animações e detalhes de interação.
function iniciarEfeitos() {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calmo) abertura();
  revelar(calmo);
  rolagem(calmo);
  if (!calmo) luzDaVitrine();
}

// A logo é desenhada traço a traço na primeira visita.
function abertura() {
  let vista = false;
  try { vista = sessionStorage.getItem("abertura"); sessionStorage.setItem("abertura", "1"); } catch {}
  if (vista || location.hash) return;

  const tela = document.createElement("div");
  tela.className = "abertura";
  tela.innerHTML = logoCompleta("logo-abertura");
  document.body.append(tela);

  tela.querySelectorAll("path").forEach((path) => {
    const cheio = path.cloneNode();
    cheio.classList.add("cheio");
    // Um traço por contorno, para todos se desenharem ao mesmo tempo.
    path.getAttribute("d").split("Z").filter(Boolean).forEach((d) => {
      const traco = path.cloneNode();
      traco.setAttribute("d", `${d}Z`);
      traco.setAttribute("pathLength", "1");
      traco.classList.add("traco");
      path.before(traco);
    });
    path.replaceWith(cheio);
  });

  const sair = () => {
    tela.classList.add("saindo");
    setTimeout(() => tela.remove(), 800);
  };
  tela.addEventListener("click", sair);
  setTimeout(sair, 2400);
}

// Blocos surgem ao descer e voltam ao subir. Fotos entram com um "corte de navalha".
function revelar(calmo) {
  if (calmo || !("IntersectionObserver" in window)) return;
  const observador = new IntersectionObserver((entradas) => {
    let ordem = 0;
    for (const { target, isIntersecting, intersectionRatio, boundingClientRect } of entradas) {
      if (isIntersecting && intersectionRatio >= 0.1) {
        if (!target.classList.contains("vis")) {
          target.style.transitionDelay = `${ordem++ * 0.12}s`;
          target.classList.add("vis");
        }
      } else if (!isIntersecting && boundingClientRect.top > 0) {
        target.style.transitionDelay = "0s";
        target.classList.remove("vis");
      }
    }
  }, { threshold: [0, 0.1], rootMargin: "0px 0px -8% 0px" });

  const observar = (seletor, classe) =>
    document.querySelectorAll(seletor).forEach((el) => { el.classList.add(classe); observador.observe(el); });
  observar(".bloco:not(#topo) h2, .intro, .cardapio li, .topo, .trilho, .duas > *, .assinatura, .cols > div", "rev");
  observar(".precos-emblema, .precos-kicker, .precos-nota, .cardapio-cabecalho, .cardapio", "rev");
  observar(".gal figure", "navalha");
  observar(".floreio", "abrir");
  observar(".agenda-emblema .emblema-k", "rev");
}

// Barra de progresso, cabeçalho compacto, link ativo, parallax e botão flutuante.
function rolagem(calmo) {
  const cabecalho = document.getElementById("cabecalho");
  const barra = cabecalho.querySelector(".progresso");
  const foto = document.querySelector(".janela img");
  const flutuante = document.createElement("div");
  flutuante.className = "flutuante";
  flutuante.innerHTML = botaoWhatsApp();
  document.body.append(flutuante);

  let pendente = false;
  const atualizar = () => {
    pendente = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    cabecalho.classList.toggle("compacto", scrollY > 40);
    flutuante.classList.toggle("visivel", scrollY > innerHeight * 0.8 && scrollY < max - 300);
    if (foto && !calmo) foto.style.transform = `translateY(${Math.min(scrollY * 0.08, 40)}px) scale(1.12)`;

    let ativa = "";
    document.querySelectorAll("main > section").forEach((s) => {
      if (s.getBoundingClientRect().top < innerHeight * 0.4) ativa = s.id;
    });
    cabecalho.querySelectorAll("nav a:not(.btn)").forEach((a) => a.classList.toggle("ativo", a.hash === `#${ativa}`));
  };
  addEventListener("scroll", () => {
    if (!pendente) { pendente = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  atualizar();
}

// Um brilho dourado acompanha o mouse no topo, como luz na vidraça.
function luzDaVitrine() {
  const topo = document.getElementById("topo");
  topo?.addEventListener("pointermove", (e) => {
    const r = topo.getBoundingClientRect();
    topo.style.setProperty("--x", `${e.clientX - r.left}px`);
    topo.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
}
