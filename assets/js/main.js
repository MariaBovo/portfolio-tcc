/* =========================================================
   Lógica da UI — monta a página a partir de data.js (conteúdo)
   e pixelart.js (artes), + animações:
   digitação do título e do "FASE X", avatar (piscar),
   partículas do hero, barra de progresso contínua,
   "pixel dissolve" dos painéis e menu da seção atual.
   ========================================================= */
(function () {
  "use strict";
  const D = window.PO_DATA, PX = window.PIXEL;
  const P = D.profile, U = D.ui, L = P.links, BA = D.beforeAfter;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const safeUrl = (u) => (/^(https?:|mailto:)/i.test(u) ? esc(u) : "#");
  // caminho local de imagem (ex.: assets/img/...): só letras, números, / . - _
  const safeImg = (u) => (/^assets\/img\/[\w\/.-]+$/.test(u) ? esc(u) : "");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const chapter = Object.fromEntries(D.chapters.map((c) => [c.id, c]));

  // Links de contato: só os preenchidos aparecem
  const contacts = ["linkedin", "github", "email"]
    .filter((k) => L[k])
    .map((k) => ({ key: k, label: U.contactLabels[k], href: k === "email" ? "mailto:" + L[k] : L[k] }));
  const talkUrl = L.linkedin || "#rev4";
  const talkExternal = !!L.linkedin;
  const newTab = ' target="_blank" rel="noopener"';
  const newTabNote = '<span class="sr-only">(abre em nova aba)</span>';
  const linkAttrs = (c) => `href="${safeUrl(c.href)}"${c.key === "email" ? "" : ' target="_blank" rel="noopener"'}`;

  /* ---------- Topo ---------- */
  $("#logoIcon").innerHTML = PX.sprite("heart");
  $("#logoName").textContent = P.shortName.toUpperCase();
  $("#navDesktop").innerHTML = U.nav.map((n) => `<li><a class="nav-link" href="${esc(n.href)}">${esc(n.label)}</a></li>`).join("");
  $("#navMobile").innerHTML = U.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join("");
  // "Vamos conversar" (topo, hero e fim da trajetória) abre o LinkedIn numa nova aba
  const asTalkLink = (a) => {
    a.setAttribute("href", talkUrl);
    if (talkExternal) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
  };
  const talk = $("#talkCta");
  talk.innerHTML = `${esc(U.talkCta)} <span aria-hidden="true">↗</span>${talkExternal ? newTabNote : ""}`;
  asTalkLink(talk);
  $("#progress").setAttribute("aria-label", U.progressLabel);

  const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  const setMenu = (open) => {
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  menuBtn.addEventListener("click", () => setMenu(mobileMenu.classList.contains("hidden")));
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Hero ---------- */
  $("#heroTitle").setAttribute("aria-label", P.greeting);
  const name = P.shortName.toUpperCase();
  // cada letra vira um <span> para a digitação; espaço vira quebra entre as palavras
  $("#heroName").innerHTML =
    [...name].map((ch) => (ch === " " ? '<span class="ch on"> </span>' : `<span class="ch">${esc(ch)}</span>`)).join("") +
    '<span class="cursor" aria-hidden="true"></span>';
  $$("#heroTitle > span").forEach((s) => s.setAttribute("aria-hidden", "true")); // o h1 é lido pelo aria-label
  $("#heroOpening").textContent = P.opening;
  // ação principal (contato) e secundária (projetos)
  $("#heroCta span:first-child").textContent = P.cta;
  asTalkLink($("#heroCta"));
  if (talkExternal) $("#heroCta").insertAdjacentHTML("beforeend", newTabNote);
  $("#heroCta2 span:first-child").textContent = P.ctaSecondary;
  $("#heroCta2").setAttribute("href", P.ctaSecondaryHref);
  // informações essenciais: ícone pixel + texto curto
  $("#heroInfo").innerHTML = P.essentials
    .map((e) => `<li><span class="info-icon" aria-hidden="true">${PX.sprite(e.icon)}</span>${esc(e.text)}</li>`)
    .join("");
  $("#playerLabel").textContent = P.avatarLabel;

  /* ---------- Avatar: pisca de tempos em tempos (o cabelo balança pelo CSS) ---------- */
  const avatar = $("#avatar");
  avatar.innerHTML = PX.avatar(); // a arte é decorativa; o nome acessível fica no contêiner
  avatar.setAttribute("aria-label", P.avatarAlt);
  if (!reduceMotion) {
    // pisca por 150ms a cada 3–5s (intervalo sorteado, para parecer natural)
    const scheduleBlink = () =>
      setTimeout(() => {
        avatar.classList.add("is-blinking");
        setTimeout(() => { avatar.classList.remove("is-blinking"); scheduleBlink(); }, 150);
      }, 3000 + Math.random() * 2000);
    scheduleBlink();
  }

  /* ---------- Partículas pixeladas flutuando no fundo do hero ---------- */
  // posições "sorteadas" com semente fixa: o desenho é sempre o mesmo a cada visita
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const nParticles = window.innerWidth < 640 ? 6 : 10;
  $("#particles").innerHTML = Array.from({ length: nParticles }, () => {
    const icon = rnd() < 0.55 ? "spark" : "star";
    const size = [8, 10, 12][Math.floor(rnd() * 3)];
    return `<span class="particle" style="--x:${(rnd() * 94).toFixed(1)}%;--y:${(4 + rnd() * 86).toFixed(1)}%;--s:${size}px;--dur:${(7 + rnd() * 7).toFixed(1)}s;--delay:${(-rnd() * 10).toFixed(1)}s">${PX.sprite(icon)}</span>`;
  }).join("");

  // digitação: uma letra a cada 90ms (em degraus, como num terminal de jogo)
  const letters = $$("#heroName .ch:not(.on)");
  const typingMs = letters.length * 90 + 300;
  if (reduceMotion) {
    letters.forEach((l) => l.classList.add("on"));
  } else {
    letters.forEach((l, i) => setTimeout(() => l.classList.add("on"), 300 + i * 90));
  }
  // o texto e o botão entram depois do título
  $("#heroOpening").style.setProperty("--d", `${reduceMotion ? 0 : typingMs}ms`);
  $("#heroCtaWrap").style.setProperty("--d", `${reduceMotion ? 0 : typingMs + 150}ms`);
  $("#heroInfo").style.setProperty("--d", `${reduceMotion ? 0 : typingMs + 300}ms`);
  $(".hero-media").style.setProperty("--d", "150ms");

  /* ---------- Blocos de texto ---------- */
  let levelCount = 0;
  const chapterPhaseNum = ((D.chapters.find((c) => c.blocks && c.blocks.some((b) => b.type === "levels")) || {}).phase || "").replace(/\D/g, "") || "4";
  const renderBlocks = (blocks = []) =>
    blocks
      .map((b) => {
        if (b.type === "list") return `<ul class="story-list">${b.items.map((it) => `<li>${rich(it)}</li>`).join("")}</ul>`;
        if (b.type === "levels") {
          const uid = `lv-${levelCount++}`;
          const status = (it, i) => i === 0 ? `<span class="level-status is-here">▶ ${esc(U.youAreHere)}</span>`
            : it.open ? `<span class="level-status">? ${esc(U.levelOpen)}</span>`
            : `<span class="level-status"><span class="level-lock" aria-hidden="true">${PX.sprite("lock")}</span>${esc(U.levelLocked)}</span>`;
          return `<div class="levels" role="group" aria-label="${esc(U.levelsLabel)}">
            <div class="level-map">${b.items.map((it, i) => `
              <button type="button" class="level-tile${i === 0 ? " is-current" : ""}${it.open ? " is-open" : ""}" style="--i:${i}" aria-pressed="${i === 0}" aria-controls="${uid}-detail" data-level="${i}">
                ${i === 0 ? `<span class="level-avatar" aria-hidden="true">${PX.avatar()}</span>` : ""}
                <span class="level-num">${esc(chapterPhaseNum)}-${i + 1}</span>
                <span class="level-icon" aria-hidden="true">${PX.sprite(it.icon || "star")}</span>
                <span class="level-name">${esc(it.short || it.title)}</span>
                ${status(it, i)}
              </button>`).join("")}
            </div>
            <div id="${uid}-detail" class="level-detail" aria-live="polite">${b.items.map((it, i) => `
              <div class="level-card" data-level="${i}"${i === 0 ? "" : " hidden"}>
                <p class="level-when">${esc(it.when)}</p>
                <p class="level-title">${esc(it.title)}</p>
                <p class="level-text">${rich(it.text)}</p>
              </div>`).join("")}
            </div>
          </div>`;
        }
        if (b.type === "learned") return `<p class="learned"><span class="learned-label">${esc(U.learned)}:</span> ${rich(b.text)}</p>`;
        return `<p>${rich(b.text)}</p>`;
      })
      .join("");
  const renderTags = (tags = []) =>
    tags.length ? `<ul class="chips" aria-label="Tecnologias">${tags.map((t) => `<li class="chip">#${esc(t)}</li>`).join("")}</ul>` : "";

  // faixa de ícones entre as seções (quantidade conforme a largura)
  const divider = () => '<div class="divider" aria-hidden="true"></div>';
  const fillDividers = () => {
    $$(".divider").forEach((d) => {
      const n = Math.max(4, Math.floor(d.clientWidth / 110));
      d.innerHTML = Array.from({ length: n }, (_, i) => PX.sprite(PX.dividerIcons[i % PX.dividerIcons.length])).join("");
    });
  };

  // "FASE X" em letras separadas para a digitação (leitor de tela lê o texto inteiro)
  const typedLabel = (txt) =>
    `<span class="sr-only">${esc(txt)}</span>` +
    [...txt].map((ch) => `<span class="tch" aria-hidden="true">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
  const typeIn = (el) => {
    const chars = $$(".tch", el);
    if (reduceMotion) return chars.forEach((c) => c.classList.add("on"));
    chars.forEach((c, i) => setTimeout(() => c.classList.add("on"), 150 + i * 80));
  };

  const phaseHead = (c) => `
    <p class="phase-tag">
      <span class="phase-num type-on">${typedLabel(c.phase)}</span><span class="phase-sep" aria-hidden="true">·</span>
      <span class="phase-period">${esc(c.period)}</span>
    </p>
    <h2 id="${esc(c.id)}-title" class="phase-title">${esc(c.name)}</h2>`;

  // fotos do projeto: ficam escondidas atrás de um botão e aparecem pixel a pixel
  const renderPhotos = (s) => {
    const items = (s.photos || []).filter((e) => safeImg(e.src));
    if (!items.length) return "";
    const pid = `proj-${esc(s.id)}-photos`;
    return `<button type="button" class="read-more photo-toggle" aria-expanded="false" aria-controls="${pid}">
        <span class="photo-icon" aria-hidden="true">${PX.sprite("camera")}</span><span class="photo-label" data-show="${esc(s.photoButton || U.photoShow)}" data-hide="${esc(s.photoButtonHide || U.photoHide)}">${esc(s.photoButton || U.photoShow)}</span> <span class="read-more-arrow" aria-hidden="true">▼</span>
      </button>
      <div id="${pid}" class="project-photos" hidden>${items.map((e) => `
        <figure class="photo-item">
          <a class="photo-frame" href="${safeImg(e.src)}" target="_blank" rel="noopener"><img src="${safeImg(e.src)}" alt="${esc(e.alt)}" loading="lazy" decoding="async"><span class="photo-cover" aria-hidden="true"></span><span class="sr-only">(abre a foto em tamanho grande, em nova aba)</span></a>
          <figcaption>${esc(e.caption)}</figcaption>
        </figure>`).join("")}
      </div>`;
  };

  const renderProject = (s) => {
    const badges = [
      s.highlight ? `<span class="badge">★ ${esc(U.turningPoint)}</span>` : "",
    ].join("");
    // resumo curto visível; o texto completo (intacto, do data.js) abre no "Ler mais"
    const full = (s.blocks || []).map((b) => b.text).join(" ");
    const summary = s.summary || full;
    const hasMore = summary.trim() !== full.trim();
    const fullId = `proj-${esc(s.id)}-full`;
    return `
      <div class="px-reveal">
        <article id="proj-${esc(s.id)}" class="project panel${s.highlight ? " panel-amber" : ""}" aria-labelledby="proj-${esc(s.id)}-title">
          <div class="project-head">
            <span class="project-icon">${PX.sprite(s.icon)}</span>
            <div>
              <p class="project-sem">${esc(s.semester)}</p>
              <h4 id="proj-${esc(s.id)}-title" class="project-name">${esc(s.name)}${s.fullName ? `<span class="project-fullname"><span class="sr-only"> – </span>${esc(s.fullName)}</span>` : ""}</h4>
              ${s.category ? `<p class="project-cat">${esc(s.category)}</p>` : ""}
            </div>
          </div>
          ${badges ? `<div class="project-badges">${badges}</div>` : ""}
          <div class="project-short">
            <p class="project-summary">${rich(summary)}</p>
            ${s.learning ? `<p class="project-learning"><span class="learn-icon" aria-hidden="true">${PX.sprite("star")}</span><span><strong>${esc(U.learningLabel)}:</strong> ${rich(s.learning)}</span></p>` : ""}
          </div>
          ${s.role ? `<p class="project-learning project-role"><span class="learn-icon" aria-hidden="true">${PX.sprite("person")}</span><span><strong>${esc(U.roleLabel)}:</strong> ${rich(s.role)}</span></p>` : ""}
          ${renderPhotos(s)}
          ${hasMore ? `<div id="${fullId}" class="story project-full" hidden>${renderBlocks(s.blocks)}</div>
          <button type="button" class="read-more" aria-expanded="false" aria-controls="${fullId}"><span>${esc(U.readMore)}</span> <span class="read-more-arrow" aria-hidden="true">▼</span></button>` : ""}
          ${renderTags(s.tags)}
          ${s.repo ? `<a class="repo-link" href="${safeUrl(s.repo)}" target="_blank" rel="noopener"><span class="repo-icon" aria-hidden="true">${PX.sprite("folder")}</span>${esc(U.repo)} <span aria-hidden="true">↗</span><span class="sr-only">(abre em nova aba)</span></a>` : ""}
        </article>
      </div>`;
  };

  // seções alternam grafite e creme (hero escuro → Fase 1 creme → Fase 2 escura → ...)
  const CREAM = new Set(["rev1", "rev3", "rev4"]);

  const renderPhase = (c) => {
    const projects = c.semesters
      ? `<div id="projetos">
           <h3 class="projects-title reveal">${esc(U.projectsTitle)}</h3>
           ${U.projectsNote ? `<p class="projects-note reveal">${rich(U.projectsNote)}</p>` : ""}
           <div class="projects">${c.semesters.map(renderProject).join("")}</div>
           ${c.bridge ? `<div class="bridge reveal"><p class="bridge-label">${esc(U.bridgeLabel)}</p><p class="bridge-flow">${c.bridge.map((b) => `<span>${esc(b)}</span>`).join('<span class="arrow" aria-hidden="true">→</span>')}</p></div>` : ""}
         </div>`
      : "";
    const contact =
      c.id === "rev4" && contacts.length
        ? `<div id="contato" class="contact-block">
             <p class="contact-label">${esc(U.contactNudge)}</p>
             <div class="contact">${contacts.map((k) => `<a class="btn btn-cream" ${linkAttrs(k)}>${esc(k.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>
           </div>`
        : "";
    return `
      <section id="${esc(c.id)}" class="phase ${CREAM.has(c.id) ? "theme-cream" : "theme-dark"}" data-phase="${esc(c.phase)}" aria-labelledby="${esc(c.id)}-title">
        <div class="phase-inner">
          <div class="reveal">${phaseHead(c)}</div>
          <div class="px-reveal">
            <div class="phase-body panel${c.id === "rev3" ? " panel-amber" : ""}">
              <div class="story">${renderBlocks(c.blocks)}</div>
              ${renderTags(c.tags)}
              ${contact}
            </div>
          </div>
          ${projects}
        </div>
      </section>`;
  };

  /* ---------- Status do personagem (Antes × Depois) ---------- */
  const renderStatus = () => {
    const [lvBefore, lvNow] = BA.levels;
    const [colBefore, colNow] = BA.columns;
    const rows = BA.rows
      .map(
        ([b, a]) => `
        <div class="status-row" role="row">
          <div role="cell" class="stat-before"><span class="stat-label" aria-hidden="true">${esc(lvBefore)}</span>${esc(b)}</div>
          <span class="stat-arrow" aria-hidden="true">${PX.sprite("star")}</span>
          <div role="cell" class="stat-after"><span class="stat-label" aria-hidden="true">${esc(lvNow)}</span>${esc(a)}</div>
        </div>`
      )
      .join("");
    return `
      <section id="${esc(BA.id)}" class="phase theme-dark" data-phase="Status" aria-labelledby="statusTitle">
        <div class="phase-inner">
          <h2 id="statusTitle" class="status-title reveal">${esc(BA.title)}</h2>
          <div class="px-reveal">
            <div class="status-board panel" role="table" aria-labelledby="statusTitle">
              <div class="status-head" role="row">
                <span role="columnheader" class="level">${esc(lvBefore)}<small>${esc(colBefore)}</small></span>
                <span aria-hidden="true"></span>
                <span role="columnheader" class="level level-now">${esc(lvNow)}<small>${esc(colNow)}</small></span>
              </div>
              ${rows}
            </div>
          </div>
          <!-- fim da trajetória: CTA de contato discreto -->
          <p class="cta-nudge reveal"><a href="${esc(talkUrl)}"${talkExternal ? newTab : ""}>${esc(U.contactNudge)} <span aria-hidden="true">↗</span>${talkExternal ? newTabNote : ""}</a></p>
        </div>
      </section>`;
  };

  // ordem: Fase 1 → Fase 2 (com projetos) → Fase 3 → Status → Fase 4
  $("#phases").innerHTML = [
    divider(), renderPhase(chapter.rev1),
    divider(), renderPhase(chapter.rev2),
    divider(), renderPhase(chapter.rev3),
    divider(), renderStatus(),
    divider(), renderPhase(chapter.rev4),
  ].join("");
  fillDividers();

  /* ---------- Mapa de fases: surge quando aparece na tela; clicar numa fase mostra os detalhes ---------- */
  $$(".levels").forEach((lv) => {
    const tiles = $$(".level-tile", lv), cards = $$(".level-card", lv);
    tiles.forEach((t) => t.addEventListener("click", () => {
      const n = t.dataset.level;
      tiles.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
      cards.forEach((c) => {
        const show = c.dataset.level === n;
        c.hidden = !show;
        if (show && !reduceMotion) { c.classList.add("is-entering"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.remove("is-entering"))); }
      });
    }));
    if (reduceMotion || !("IntersectionObserver" in window)) { lv.classList.add("is-playing"); return; }
    lv.classList.add("is-armed");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { lv.classList.add("is-playing"); io.disconnect(); } });
    }, { threshold: 0.3 });
    io.observe(lv);
  });

  /* ---------- "Ver foto": mostra a foto e desfaz uma grade de pixels por cima dela ---------- */
  const COLS = 12, ROWS = 8;
  $$(".photo-cover").forEach((cover) => {
    cover.style.setProperty("--cols", COLS);
    cover.style.setProperty("--rows", ROWS);
    cover.innerHTML = Array.from({ length: COLS * ROWS }, () => `<i style="--bd:${Math.round(Math.random() * 520)}ms"></i>`).join("");
  });
  $$(".photo-toggle").forEach((btn) => {
    const box = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      const label = $(".photo-label", btn);
      label.textContent = open ? label.dataset.hide : label.dataset.show;
      box.classList.remove("is-shown");
      box.hidden = !open;
      if (open) {
        if (reduceMotion) box.classList.add("is-shown");
        else requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("is-shown")));
      }
    });
  });

  /* ---------- "Ler mais": troca o resumo pelo texto completo, com entrada suave ---------- */
  $$(".read-more:not(.photo-toggle)").forEach((btn) => {
    const card = btn.closest(".project");
    const full = $(".project-full", card), short = $(".project-short", card);
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      $("span", btn).textContent = open ? U.readLess : U.readMore;
      short.hidden = open;
      full.hidden = !open;
      if (open && !reduceMotion) {
        // começa transparente e um pouco acima; no próximo quadro desliza para o lugar (só opacity/transform)
        full.classList.add("is-entering");
        requestAnimationFrame(() => requestAnimationFrame(() => full.classList.remove("is-entering")));
      }
      // ao fechar, se o cartão ficou acima da tela, volta para o começo dele
      if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      requestAnimationFrame(update); // a página mudou de altura: atualiza a barra de progresso
    });
  });

  let resizeTimer;
  window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fillDividers, 150); });

  /* ---------- Rodapé ---------- */
  $("#footerIcon").innerHTML = PX.sprite("heart");
  $("#footerText").textContent = `${P.name} · ${P.footer} · ${new Date().getFullYear()}`;
  $("#footerLinks").innerHTML = contacts.map((c) => `<a class="btn btn-cream btn-sm" ${linkAttrs(c)}>${esc(c.label)}</a>`).join("");

  /* ---------- "Pixel dissolve": cada painel nasce coberto por blocos da cor do fundo ---------- */
  if (!reduceMotion) {
    $$(".px-reveal").forEach((wrap) => {
      const r = wrap.getBoundingClientRect();
      const cols = 12;
      const rows = Math.max(3, Math.min(16, Math.round(r.height / (r.width / cols)) || 4));
      const cover = document.createElement("div");
      cover.className = "px-cover";
      cover.setAttribute("aria-hidden", "true");
      cover.style.setProperty("--cols", cols);
      cover.style.setProperty("--rows", rows);
      // cada bloco some num instante sorteado entre 0 e 420ms
      cover.innerHTML = Array.from({ length: cols * rows }, () => `<i style="--bd:${Math.round(Math.random() * 420)}ms"></i>`).join("");
      wrap.appendChild(cover);
    });
  }

  /* ---------- Barra de progresso (contínua, com pixel brilhando na ponta) + menu ---------- */
  const clip = $("#progressClip"), fill = $("#progressFill"), tip = $("#progressTip");
  const bar = $("#progress"), phaseLabel = $("#progressPhase");
  const navLinks = $$(".nav-link");
  const sectionFor = { "#top": "hero" };
  // ordem importa: o primeiro que contém o meio da tela vence ("Projetos" antes do resto da Fase 2)
  const navTargets = [
    ...U.nav.map((n) => ({ href: n.href, el: document.getElementById(sectionFor[n.href] || n.href.slice(1)) })),
    // as fases sem item próprio no menu acendem "Fases"
    ...["rev2", "rev3"].map((id) => ({ href: "#rev1", el: document.getElementById(id) })),
  ].filter((t) => t.el);
  const phaseSections = $$("[data-phase]");
  let ticking = false;

  // a barra "corre atrás" da rolagem a cada frame (interpolação suave, sem saltos)
  let progCur = null, progTarget = 0, progRunning = false;
  const paintProgress = () => {
    clip.style.transform = `translateX(${(progCur - 1) * 100}%)`;
    fill.style.transform = `translateX(${(1 - progCur) * 100}%)`;
    tip.style.transform = `translateX(${(progCur - 1) * 100}%)`;
  };
  const stepProgress = () => {
    progCur += (progTarget - progCur) * 0.18;
    if (Math.abs(progTarget - progCur) < 0.0005) { progCur = progTarget; progRunning = false; }
    else requestAnimationFrame(stepProgress);
    paintProgress();
  };

  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progTarget = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.setAttribute("aria-valuenow", String(Math.round(progTarget * 100)));
    if (progCur === null || reduceMotion) { progCur = progTarget; paintProgress(); } // 1ª vez: já na posição certa
    else if (!progRunning) { progRunning = true; requestAnimationFrame(stepProgress); }
    const y = window.innerHeight * 0.45;
    const inView = (el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; };
    const ph = phaseSections.find(inView);
    phaseLabel.textContent = ph ? ph.dataset.phase : U.progressStart;
    const cur = navTargets.find((t) => inView(t.el));
    if (cur) navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === cur.href));
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  window.addEventListener("load", request);
  if (document.fonts) document.fonts.ready.then(request);
  update();

  /* ---------- Entrada ao rolar (deslize + fade em degraus, em cascata) ---------- */
  const STEP = 100;
  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((en, i) => {
          const el = en.target;
          if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(i, 4) * STEP}ms`);
          el.classList.add("is-visible");
          io.unobserve(el);
          // rótulo "FASE X" é digitado quando o cabeçalho da fase aparece
          $$(".type-on", el).forEach((t) => setTimeout(() => typeIn(t), parseInt(el.style.getPropertyValue("--d"), 10) || 0));
          // depois do "pixel dissolve", os blocos saem do DOM
          const cover = $(".px-cover", el);
          if (cover) setTimeout(() => cover.remove(), 1400 + (parseInt(el.style.getPropertyValue("--d"), 10) || 0));
        });
    },
    { threshold: 0, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".reveal, .px-reveal").forEach((el) => io.observe(el));
})();
