/* RV Equipo de Montaña · interacciones */
(() => {
  const D = window.RV;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TBC = '<em class="tbc">a completar</em>';

  addEventListener("load", () => document.body.classList.add("is-loaded"));
  setTimeout(() => document.body.classList.add("is-loaded"), 400);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- menú ---------- */
  const burger = $("#burger"), links = $("#navLinks");
  const setMenu = open => {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

  /* ---------- reveal ---------- */
  const revObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); revObs.unobserve(e.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  const observeReveal = root => $$(".reveal", root).forEach(el => revObs.observe(el));
  observeReveal(document);

  /* ---------- sección activa ---------- */
  const navA = $$(".nav__links a[href^='#']");
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navA.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secObs.observe(s));

  /* ---------- años y contadores ---------- */
  const years = new Date().getFullYear() - D.fundado;
  $$("[data-count-years]").forEach(el => el.dataset.count = years);
  const cntObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count; cntObs.unobserve(el);
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => { el.textContent = "0"; cntObs.observe(el); });

  /* ---------- scroll: nav, cordillera de progreso, parallax, sendero ---------- */
  const nav = $("#nav"), ridge = $("#ridgePath"), trail = $("#heroTrail"), hero = $("#hero");
  const mts = $$(".hero__mountains .m");
  const rLen = ridge.getTotalLength(); ridge.style.setProperty("--len", rLen);
  const tLen = trail.getTotalLength(); trail.style.strokeDasharray = `8 10`;
  const mask = document.createElementNS("http://www.w3.org/2000/svg", "path");
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("is-solid", y > innerHeight * .75);
    ridge.style.setProperty("--off", rLen * (1 - y / max));
    if (!reduce && y < hero.offsetHeight) {
      mts.forEach(m => m.style.transform = `translateY(${y * m.dataset.depth}px)`);
      trail.style.opacity = Math.max(0, .9 - y / 500);
    }
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  // el sendero del hero se "camina" solo
  if (!reduce) {
    let off = 0;
    (function walk() { off -= .6; trail.style.strokeDashoffset = off; requestAnimationFrame(walk); })();
  }

  /* ---------- disciplinas (táctil: tocar para abrir) ---------- */
  $$("#discList li").forEach(li => li.addEventListener("click", () => {
    $$("#discList li").forEach(o => o !== li && o.classList.remove("is-on"));
    li.classList.toggle("is-on");
  }));

  /* ---------- tarjetas con inclinación ---------- */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    $$("[data-tilt]").forEach(c => {
      c.addEventListener("mousemove", e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      c.addEventListener("mouseleave", () => c.style.transform = "");
    });
  }

  /* ---------- niveles ---------- */
  const tabs = $("#levelTabs"), panel = $("#levelPanel"), line = $("#levelLine"), dot = $("#levelDot");
  const lineLen = line.getTotalLength(); line.style.strokeDasharray = lineLen;
  const stops = [.33, .66, 1];
  D.niveles.forEach((n, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.role = "tab"; b.textContent = n.tab; b.id = "tab-" + n.id;
    b.addEventListener("click", () => selectLevel(i));
    tabs.appendChild(b);
  });
  function selectLevel(i) {
    const n = D.niveles[i];
    $$("button", tabs).forEach((b, j) => b.setAttribute("aria-selected", i === j));
    $("#levelTitle").textContent = n.titulo;
    $("#levelText").textContent = n.texto;
    $("#levelList").innerHTML = n.puntos.map(p => `<li>${esc(p)}</li>`).join("");
    $("#levelMeta").textContent = n.meta;
    const L = lineLen * stops[i], pt = line.getPointAtLength(L);
    line.style.strokeDashoffset = lineLen - L;
    dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    panel.classList.remove("is-swap"); void panel.offsetWidth; panel.classList.add("is-swap");
  }
  selectLevel(0);

  /* ---------- semana (horarios + filtro por lugar) ---------- */
  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  const today = (new Date().getDay() + 6) % 7;
  if (D.temporada) $("#season").textContent = D.temporada;
  $("#weekGrid").innerHTML = dias.map((d, i) => {
    const slots = D.semana.filter(x => x.dia === i).sort((a, b) => (a.hora || "99").localeCompare(b.hora || "99"));
    const now = i === today ? '<span class="day__today">Hoy</span>' : "";
    const inner = slots.length ? slots.map(s => s.que
      ? `<span class="slot slot--fondo" data-l="all"><b>${esc(s.que)}</b><span>${s.hora ? esc(s.hora) + " · " + esc(D.lugares[s.lugar] || s.lugar) : "Horario y lugar a confirmar"}</span></span>`
      : `<span class="slot slot--${s.lugar}" data-l="${s.lugar}"><b>${esc(s.hora)}</b><span>${esc(D.lugares[s.lugar])}</span></span>`).join("")
      : '<span class="day__rest">Descanso</span>';
    return `<div class="day reveal${i === today ? " is-today" : ""}">${now}<span class="day__name">${d.slice(0, 3)}</span>${inner}</div>`;
  }).join("");
  observeReveal($("#weekGrid"));
  $$("#weekFilter button").forEach(b => b.addEventListener("click", () => {
    const f = b.dataset.f;
    $$("#weekFilter button").forEach(o => o.setAttribute("aria-pressed", o === b));
    $$("#weekGrid .slot").forEach(sl => sl.classList.toggle("is-hidden", f !== "all" && sl.dataset.l !== "all" && sl.dataset.l !== f));
  }));

  /* ---------- calendario ---------- */
  const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const parse = f => f ? new Date(f + "T07:00:00-03:00") : null;
  const feat = D.calendario.find(c => c.destacado);
  if (feat) {
    const d = parse(feat.fecha);
    $("#calFeature").innerHTML = `
      <div class="cal__date"><b>${d.getDate()}</b><span>${MES[d.getMonth()]} ${d.getFullYear()}</span></div>
      <div class="cal__info">
        <h3>${esc(feat.nombre)}</h3>
        <p class="cal__place">${esc(feat.lugar)}</p>
        <p>${esc(feat.detalle)}</p>
        <a class="btn btn--white" href="${esc(feat.link)}" target="_blank" rel="noopener">Ver la carrera ↗</a>
      </div>
      <div class="cal__count" aria-label="Cuenta regresiva">
        <div><b id="cdD">0</b><span>días</span></div><div><b id="cdH">00</b><span>horas</span></div><div><b id="cdM">00</b><span>min</span></div>
      </div>`;
    const tick = () => {
      let ms = Math.max(0, d - Date.now());
      $("#cdD").textContent = Math.floor(ms / 864e5);
      $("#cdH").textContent = String(Math.floor(ms / 36e5) % 24).padStart(2, "0");
      $("#cdM").textContent = String(Math.floor(ms / 6e4) % 60).padStart(2, "0");
    };
    tick(); setInterval(tick, 30000);
  }
  $("#calList").innerHTML = D.calendario.filter(c => !c.destacado).map(c => {
    const d = parse(c.fecha);
    return `<li class="reveal"><span class="cal__d">${d ? d.getDate() + " " + MES[d.getMonth()] : "Fecha"}</span>
      <div><h3>${esc(c.nombre)} ${c.confirmado ? "" : TBC}</h3><p>${esc(c.lugar)} · ${esc(c.detalle)}</p></div>
      ${c.link ? `<a class="btn btn--sm btn--ghost" href="${esc(c.link)}" target="_blank" rel="noopener">Info</a>` : "<span></span>"}</li>`;
  }).join("");
  observeReveal($("#calList"));

  /* ---------- testimonios ---------- */
  const track = $("#quotesTrack"), dots = $("#qDots");
  track.innerHTML = D.testimonios.map(t => `
    <figure class="quote">
      <blockquote>${t.texto ? esc(t.texto) : "Acá va lo que cuenta " + esc(t.nombre) + " de su experiencia en el equipo. " + TBC}</blockquote>
      <figcaption><span class="quote__av">${esc(t.nombre[0])}</span><span>${esc(t.nombre)}<span class="quote__role">${esc(t.rol)}</span></span></figcaption>
    </figure>`).join("");
  dots.innerHTML = D.testimonios.map((_, i) => `<button aria-label="Testimonio ${i + 1}"></button>`).join("");
  let qi = 0, qTimer;
  const showQ = i => {
    qi = (i + D.testimonios.length) % D.testimonios.length;
    track.scrollTo({ left: track.clientWidth * qi });
    $$("button", dots).forEach((b, j) => b.classList.toggle("is-on", j === qi));
  };
  const auto = () => { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => showQ(qi + 1), 7000); };
  $$("button", dots).forEach((b, i) => b.addEventListener("click", () => { showQ(i); auto(); }));
  $("#qPrev").addEventListener("click", () => { showQ(qi - 1); auto(); });
  $("#qNext").addEventListener("click", () => { showQ(qi + 1); auto(); });
  addEventListener("resize", () => showQ(qi));
  showQ(0); auto();

  /* ---------- sumate: arma el mensaje de WhatsApp ---------- */
  $("#levelChips").innerHTML = D.niveles.map((n, i) =>
    `<label><input type="radio" name="nivel" value="${esc(n.tab)}"${i === 0 ? " checked" : ""}><span>${esc(n.tab)}</span></label>`).join("");
  const wa = D.whatsapp ? "https://wa.me/" + D.whatsapp : "";
  const waLink = $("#waLink");
  if (wa) { waLink.href = wa; waLink.target = "_blank"; waLink.rel = "noopener"; }
  else waLink.insertAdjacentHTML("beforeend", ' <em class="tbc">a completar</em>');
  const form = $("#joinForm"), msg = $("#formMsg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form), nombre = (f.get("nombre") || "").trim();
    if (!nombre) { msg.textContent = "Poné tu nombre así sabemos quién sos."; msg.className = "form__msg is-err"; form.nombre.focus(); return; }
    const text = `Hola! Soy ${nombre}${f.get("edad") ? ", tengo " + f.get("edad") + " años" : ""}. Quiero sumarme a RV Equipo de Montaña. Mi nivel: ${f.get("nivel")}.${f.get("objetivo") ? " Me gustaría correr: " + f.get("objetivo") + "." : ""}`;
    if (!wa) { msg.textContent = "Falta cargar el WhatsApp del equipo. Mensaje de prueba: " + text; msg.className = "form__msg is-err"; return; }
    open(wa + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    msg.textContent = "¡Listo! Se abrió WhatsApp con tu mensaje."; msg.className = "form__msg";
  });

  /* ---------- modo boceto: resalta lo que falta ---------- */
  const dt = $("#draftToggle");
  dt.addEventListener("click", () => {
    const on = document.body.classList.toggle("is-draft");
    dt.setAttribute("aria-pressed", on);
    dt.textContent = on ? `Faltan ${$$(".tbc, .tbc-note").length} datos` : "Ver qué falta";
  });
})();
