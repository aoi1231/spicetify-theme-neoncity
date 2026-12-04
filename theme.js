// Tema Neon City - comportamentos extras
// 1) Player na barra lateral, embaixo da capa da música
// 2) Estrelas cadentes no topo
(function ncTema() {
  if (!document.body || !document.querySelector(".Root__top-container")) {
    setTimeout(ncTema, 300);
    return;
  }

  /* ========== 1. Player na barra lateral ==========
     O player não é movido de verdade (isso pode quebrar o Spotify).
     Criamos um "espaço reservado" embaixo da capa e o player flutua
     exatamente por cima dele. Se a lateral fechar, o player volta
     para baixo sozinho. */
  const CLASSE = "nc-player-lateral";
  let slot = null;

  function acharCapa() {
    return document.querySelector(".Root__right-sidebar .main-nowPlayingView-coverArtContainer");
  }

  function posicionar() {
    const barra = document.querySelector(".Root__now-playing-bar");
    const lateral = document.querySelector(".Root__right-sidebar");
    const capa = acharCapa();

    if (!barra || !lateral || !capa || lateral.offsetWidth < 200) {
      document.body.classList.remove(CLASSE);
      if (slot) { slot.remove(); slot = null; }
      return requestAnimationFrame(posicionar);
    }

    if (!slot || !slot.isConnected || slot.previousElementSibling !== capa) {
      if (slot) slot.remove();
      slot = document.createElement("div");
      slot.className = "nc-player-slot";
      capa.insertAdjacentElement("afterend", slot);
    }

    document.body.classList.add(CLASSE);

    const altura = barra.offsetHeight;
    if (Math.abs(slot.offsetHeight - altura) > 1) slot.style.height = altura + "px";

    const r = slot.getBoundingClientRect();
    const lim = lateral.getBoundingClientRect();
    // mantém o player dentro da lateral quando você rola a página dela
    const topo = Math.min(Math.max(r.top, lim.top + 8), lim.bottom - altura - 8);

    barra.style.setProperty("--nc-x", r.left + "px");
    barra.style.setProperty("--nc-y", topo + "px");
    barra.style.setProperty("--nc-w", r.width + "px");

    requestAnimationFrame(posicionar);
  }
  requestAnimationFrame(posicionar);

  /* ========== 2. Estrelas cadentes ========== */
  const ceu = document.createElement("div");
  ceu.id = "nc-ceu";
  document.body.appendChild(ceu);

  function estrela() {
    const e = document.createElement("div");
    e.className = "nc-estrela";
    const largura = window.innerWidth;
    e.style.left = (0.3 + Math.random() * 0.8) * largura + "px";
    e.style.top = Math.random() * 0.15 * window.innerHeight + "px";
    const tam = 80 + Math.random() * 90;
    e.style.width = tam + "px";
    ceu.appendChild(e);

    const dist = 350 + Math.random() * 350;
    const dx = -dist * Math.cos(34 * Math.PI / 180);
    const dy = dist * Math.sin(34 * Math.PI / 180);
    const anim = e.animate(
      [
        { transform: "translate(0,0) rotate(-34deg)", opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { opacity: 1, offset: 0.7 },
        { transform: `translate(${dx}px,${dy}px) rotate(-34deg)`, opacity: 0 },
      ],
      { duration: 1400 + Math.random() * 1200, easing: "ease-in" }
    );
    anim.onfinish = () => e.remove();
  }

  (function agendar() {
    if (!document.hidden) estrela();
    setTimeout(agendar, 1500 + Math.random() * 3500);
  })();
})();
