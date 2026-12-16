window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

// Polyfill para CanvasRenderingContext2D.roundRect em navegadores mais antigos
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    const rad = Math.min(Array.isArray(r) ? r[0] : (r || 0), w / 2, h / 2);
    this.moveTo(x + rad, y);
    this.arcTo(x + w, y, x + w, y + h, rad);
    this.arcTo(x + w, y + h, x, y + h, rad);
    this.arcTo(x, y + h, x, y, rad);
    this.arcTo(x, y, x + w, y, rad);
    this.closePath();
    return this;
  };
}

(function () {
  const App = window.QuimicaApp;

  let currentView = 'trilha';
  let activeLabKey = null;
  let activeGameKey = 'nox';
  let currentSprintMode = 'sprint';
  let colaFilter = 'all';
  let memoryHide = false;
  let completedNodes = JSON.parse(localStorage.getItem('qpro_done_nodes') || '[]');

  /* ========================================================================
     PROGRESSO (localStorage)
     ======================================================================== */
  function saveProgress() {
    localStorage.setItem('qpro_done_nodes', JSON.stringify(completedNodes));
    updateProgressBar();
  }

  function updateProgressBar() {
    const allBranches = App.data.trilha.modules.flatMap(m => m.branches);
    const pct = allBranches.length ? Math.round((completedNodes.length / allBranches.length) * 100) : 0;
    const fill = document.getElementById('global-progress-fill');
    const txt = document.getElementById('global-progress-text');
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `${completedNodes.length}/${allBranches.length} (${pct}%)`;
  }

  /* ========================================================================
     1. TRILHA CONSTRUÍDA (MÉTODO MENDEL -> RAMIFICAÇÕES)
     ======================================================================== */
  function renderTrilha() {
    const container = document.getElementById('trilha-content');
    const sprint = App.data.trilha.sprints[currentSprintMode];

    const sprintHtml = `
      <div class="sprint-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:1.08rem;">🧭 ${sprint.title}</h3>
            <p style="margin:4px 0 0;font-size:.86rem;color:var(--text-secondary);">${sprint.desc}</p>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${currentSprintMode === 'sprint' ? 'btn-amber' : ''}" data-smode="sprint">⚡ Sprint 1h30</button>
            <button class="btn btn-sm ${currentSprintMode === 'completo' ? 'btn-primary' : ''}" data-smode="completo">🧱 Completo 4h+</button>
          </div>
        </div>
        <div class="sprint-steps">
          ${sprint.steps.map((st, i) => `
            <div class="sprint-step" data-sstep="${i}">
              <div class="sprint-step-num">${st.num}</div>
              <h4>${st.title}</h4>
              <p>${st.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const modulesHtml = App.data.trilha.modules.map(mod => {
      const doneInMod = mod.branches.filter(b => completedNodes.includes(b.id)).length;
      const pillCls = mod.theme === 'lig' ? 'pill-lig' : mod.theme === 'ele' ? 'pill-ele' : 'pill-est';
      const rootCls = mod.theme === 'lig' ? '' : mod.theme;

      return `
        <div class="tree-module">
          <div class="card-header">
            <div>
              <span class="pill ${pillCls}" style="margin-bottom:6px;">${mod.badge}</span>
              <h3 style="margin:0;font-size:1.25rem;">${mod.title}</h3>
            </div>
            <span class="hud-stat">✓ ${doneInMod}/${mod.branches.length} dominados</span>
          </div>

          <div class="tree-root ${rootCls}">
            <div class="tree-root-tag" style="color:var(--accent-${mod.theme});">🌱 ${mod.rootTag}</div>
            <h4 style="margin:0 0 6px;font-size:1.05rem;">${mod.rootTitle}</h4>
            <p style="margin:0;font-size:.88rem;color:var(--text-secondary);">${mod.rootText}</p>
          </div>

          <div class="tree-branches">
            ${mod.branches.map(br => {
              const isDone = completedNodes.includes(br.id);
              return `
                <div class="branch-node ${isDone ? 'done' : ''}" id="node-${br.id}">
                  <div class="branch-top">
                    <h4>${br.title}</h4>
                    <button class="check-btn" data-toggle-done="${br.id}" title="Marcar tópico como estudado">${isDone ? '✓' : ''}</button>
                  </div>
                  <p>${br.summary}</p>
                  <div class="branch-why"><strong>🔗 Da base:</strong> ${br.why}</div>
                  <div class="branch-actions">
                    <button class="btn btn-sm" data-go="teoria:${br.theoryId}">📖 Ler</button>
                    <button class="btn btn-sm btn-primary" data-go="labs:${br.labId}">🔬 Animar</button>
                    <button class="btn btn-sm" data-go="cola:${br.colaId}">📋 Cola</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = sprintHtml + modulesHtml;

    container.querySelectorAll('[data-smode]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentSprintMode = btn.dataset.smode;
        renderTrilha();
      });
    });

    container.querySelectorAll('[data-sstep]').forEach(el => {
      el.addEventListener('click', () => {
        const st = sprint.steps[Number(el.dataset.sstep)];
        App.navigate(st.action.view, st.action.sub);
      });
    });

    container.querySelectorAll('[data-toggle-done]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleDone;
        if (completedNodes.includes(id)) completedNodes = completedNodes.filter(x => x !== id);
        else completedNodes.push(id);
        saveProgress();
        renderTrilha();
      });
    });

    container.querySelectorAll('[data-go]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [view, sub] = btn.dataset.go.split(':');
        App.navigate(view, sub);
      });
    });
  }

  /* ========================================================================
     2. COLA DE PROVA (COM MODO OCULTAR MEMÓRIA + IMPRESSÃO)
     ======================================================================== */
  function renderCola() {
    const grid = document.getElementById('cola-grid');
    const items = App.data.cola.filter(c => colaFilter === 'all' || c.category === colaFilter);

    grid.className = `cola-grid ${memoryHide ? 'hide-memory' : ''}`;
    grid.innerHTML = items.map(c => {
      const pillCls = c.theme === 'lig' ? 'pill-lig' : c.theme === 'ele' ? 'pill-ele' : c.theme === 'tom' ? 'pill-tom' : 'pill-est';
      return `
        <article class="cola-card ${c.theme} ${c.fullSpan ? 'full-span' : ''}" id="${c.id}">
          <h3>
            <span>${c.title}</span>
            <span class="pill ${pillCls}">${c.tag}</span>
          </h3>
          <div>${c.html}</div>
        </article>
      `;
    }).join('');

    // Click to reveal individual secret in memory mode
    grid.querySelectorAll('.mem-secret').forEach(el => {
      el.addEventListener('click', () => {
        if (memoryHide) el.classList.toggle('revealed');
      });
    });
  }

  /* ========================================================================
     3. APOSTILA ENXUTA (TEORIA SÉRIA)
     ======================================================================== */
  function renderTeoria() {
    const toc = document.getElementById('theory-toc');
    const body = document.getElementById('theory-body');
    const chapters = App.data.teoria.chapters;

    toc.innerHTML = `<h4>Índice Rápido</h4>` + chapters.map(ch => `
      <div style="font-size:.74rem;font-weight:800;color:var(--accent-${ch.theme});margin:12px 0 4px;padding:0 6px;">${ch.title}</div>
      ${ch.sections.map(s => `<button class="toc-link" data-sec="${s.id}">${s.title}</button>`).join('')}
    `).join('');

    body.innerHTML = chapters.map(ch => `
      <div style="margin-bottom:28px;">
        <h2 style="margin:0 0 14px;font-size:1.45rem;border-bottom:2px solid var(--border);padding-bottom:8px;color:var(--accent-${ch.theme});">${ch.title}</h2>
        ${ch.sections.map(s => `
          <article class="theory-article" id="${s.id}">
            <h3>
              <span>${s.title}</span>
              <span class="pill pill-${ch.theme}">${s.badge}</span>
              ${s.labLink ? `<button class="btn btn-sm btn-primary" style="margin-left:auto;" data-openlab="${s.labLink}">🔬 Abrir Animação</button>` : ''}
            </h3>
            ${s.html}
          </article>
        `).join('')}
      </div>
    `).join('');

    toc.querySelectorAll('[data-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.sec);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    body.querySelectorAll('[data-openlab]').forEach(btn => {
      btn.addEventListener('click', () => App.navigate('labs', btn.dataset.openlab));
    });
  }

  /* ========================================================================
     4. LABORATÓRIOS ANIMADOS (MOUNT / UNMOUNT LIMPO)
     ======================================================================== */
  function openLab(labKey) {
    if (!App.labs[labKey]) labKey = 'ligacoes';
    if (activeLabKey && App.labs[activeLabKey] && activeLabKey !== labKey) {
      App.labs[activeLabKey].unmount();
    }
    activeLabKey = labKey;

    document.querySelectorAll('#lab-tabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lab === labKey);
    });

    const host = document.getElementById('lab-host');
    App.labs[labKey].mount(host);
  }

  function unmountActiveLab() {
    if (activeLabKey && App.labs[activeLabKey]) {
      App.labs[activeLabKey].unmount();
      activeLabKey = null;
    }
  }

  /* ========================================================================
     5. JOGOS & SIMULADO
     ======================================================================== */
  function openGame(gameKey) {
    activeGameKey = gameKey || 'nox';
    document.querySelectorAll('#game-tabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.game === activeGameKey);
    });
    const host = document.getElementById('game-host');
    if (activeGameKey === 'simulado') {
      App.games.simulado.renderSetup(host);
    } else {
      App.games.minigames.start(host, activeGameKey);
    }
  }

  /* ========================================================================
     NAVEGAÇÃO GLOBAL & BUSCA RÁPIDA
     ======================================================================== */
  App.navigate = function (view, subTarget) {
    if (currentView === 'labs' && view !== 'labs') {
      unmountActiveLab();
    }
    currentView = view;

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${view}`);
    });
    document.querySelectorAll('.sidebar .nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');

    if (view === 'labs') {
      openLab(subTarget || activeLabKey || 'ligacoes');
    } else if (view === 'jogos') {
      openGame(subTarget || activeGameKey || 'nox');
    } else if (view === 'cola') {
      if (subTarget) {
        colaFilter = 'all';
        document.querySelectorAll('[data-cfilter]').forEach(b => b.classList.toggle('active', b.dataset.cfilter === 'all'));
        renderCola();
        setTimeout(() => {
          const el = document.getElementById(subTarget);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.style.boxShadow = '0 0 0 3px var(--accent-ele)';
            setTimeout(() => el.style.boxShadow = '', 1800);
          }
        }, 80);
      }
    } else if (view === 'teoria' && subTarget) {
      setTimeout(() => {
        const el = document.getElementById(subTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function buildSearchIndex() {
    const idx = [];
    App.data.cola.forEach(c => idx.push({ title: c.title, sub: `Cola de Prova • ${c.tag}`, text: (c.title + ' ' + c.html).toLowerCase(), view: 'cola', target: c.id }));
    App.data.teoria.chapters.forEach(ch => {
      ch.sections.forEach(s => idx.push({ title: s.title, sub: `Apostila • ${ch.title}`, text: (s.title + ' ' + s.html).toLowerCase(), view: 'teoria', target: s.id }));
    });
    App.data.trilha.glossary.forEach(g => idx.push({ title: g.term, sub: `Glossário • ${g.cat}`, text: (g.term + ' ' + g.def).toLowerCase(), view: 'glossary', target: g.term }));
    return idx;
  }

  function renderGlossary(filter = '') {
    const list = document.getElementById('glossary-list');
    const q = filter.trim().toLowerCase();
    const items = App.data.trilha.glossary.filter(g => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
    list.innerHTML = items.map(g => `
      <div class="glossary-item">
        <div class="glossary-term">${g.term} <span class="pill pill-lig" style="margin-left:6px;">${g.cat}</span></div>
        <div class="glossary-def">${g.def}</div>
      </div>
    `).join('') || '<p style="color:var(--text-muted);">Nenhum termo encontrado.</p>';
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    // Theme restore
    if (localStorage.getItem('qpro_theme') === 'light') {
      document.body.classList.add('theme-light');
      document.getElementById('btn-theme').textContent = '🌙 Escuro';
    }

    renderTrilha();
    renderCola();
    renderTeoria();
    renderGlossary();
    updateProgressBar();

    // Sidebar nav
    document.querySelectorAll('.sidebar .nav-btn').forEach(btn => {
      btn.addEventListener('click', () => App.navigate(btn.dataset.view, btn.dataset.sub));
    });

    // Lab tabs
    document.querySelectorAll('#lab-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => openLab(btn.dataset.lab));
    });

    // Game tabs
    document.querySelectorAll('#game-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => openGame(btn.dataset.game));
    });

    // Cola toolbar controls
    document.querySelectorAll('[data-cfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-cfilter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        colaFilter = btn.dataset.cfilter;
        renderCola();
      });
    });

    const memBtn = document.getElementById('btn-toggle-memory');
    memBtn.addEventListener('click', () => {
      memoryHide = !memoryHide;
      memBtn.textContent = memoryHide ? '👁️ Mostrar Tudo' : '🧠 Modo Testar Memória (Ocultar)';
      memBtn.className = memoryHide ? 'btn btn-sm btn-emerald' : 'btn btn-sm btn-amber';
      renderCola();
    });

    document.getElementById('btn-print-cola').addEventListener('click', () => window.print());

    // Theme toggle
    document.getElementById('btn-theme').addEventListener('click', (e) => {
      document.body.classList.toggle('theme-light');
      const isLight = document.body.classList.contains('theme-light');
      localStorage.setItem('qpro_theme', isLight ? 'light' : 'dark');
      e.target.textContent = isLight ? '🌙 Escuro' : '☀️ Claro';
    });

    // Mobile sidebar
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    document.getElementById('btn-mobile-menu').addEventListener('click', () => {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });
    backdrop.addEventListener('click', () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    });

    // Glossary modal
    const modal = document.getElementById('glossary-modal');
    const gInput = document.getElementById('glossary-search');
    document.getElementById('btn-glossary').addEventListener('click', () => {
      modal.classList.add('open');
      gInput.value = '';
      renderGlossary();
      setTimeout(() => gInput.focus(), 50);
    });
    document.getElementById('btn-close-glossary').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
    gInput.addEventListener('input', () => renderGlossary(gInput.value));

    // Global Search
    const searchIdx = buildSearchIndex();
    const sInput = document.getElementById('global-search');
    const sRes = document.getElementById('search-results');

    sInput.addEventListener('input', () => {
      const q = sInput.value.trim().toLowerCase();
      if (q.length < 2) { sRes.classList.remove('open'); return; }
      const hits = searchIdx.filter(it => it.text.includes(q)).slice(0, 8);
      if (!hits.length) {
        sRes.innerHTML = `<div class="search-item"><span class="search-item-sub">Nenhum conceito encontrado para "${q}"</span></div>`;
      } else {
        sRes.innerHTML = hits.map((h, i) => `
          <div class="search-item" data-sidx="${i}">
            <div class="search-item-title"><span>${h.title}</span></div>
            <div class="search-item-sub">${h.sub}</div>
          </div>
        `).join('');
        sRes.querySelectorAll('.search-item').forEach(el => {
          el.addEventListener('click', () => {
            const hit = hits[Number(el.dataset.sidx)];
            sRes.classList.remove('open');
            sInput.value = '';
            if (hit.view === 'glossary') {
              modal.classList.add('open');
              gInput.value = hit.target;
              renderGlossary(hit.target);
            } else {
              App.navigate(hit.view, hit.target);
            }
          });
        });
      }
      sRes.classList.add('open');
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.search-wrap')) sRes.classList.remove('open');
    });
  });
})();
