window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

// Polyfill para CanvasRenderingContext2D.roundRect em navegadores antigos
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

  let currentView = 'aulas'; // 'aulas' | 'cola' | 'jogos' | 'prova'
  let activeLessonId = localStorage.getItem('qpro_current_lesson') || 'aula-0-1';
  let doneLessons = JSON.parse(localStorage.getItem('qpro_done_lessons') || '[]');
  let activeGameKey = 'tabela';
  let colaFilter = 'all';
  let memoryHide = false;
  let openDemoKey = null;

  function getAllLessonsFlat() {
    const list = [];
    App.data.modules.forEach(mod => {
      mod.lessons.forEach(les => list.push({ ...les, modTitle: mod.title, modNum: mod.num, modTheme: mod.theme }));
    });
    return list;
  }

  function saveDoneLessons() {
    localStorage.setItem('qpro_done_lessons', JSON.stringify(doneLessons));
    updateProgress();
  }

  function updateProgress() {
    const flat = getAllLessonsFlat();
    const pct = flat.length ? Math.round((doneLessons.length / flat.length) * 100) : 0;
    const fill1 = document.getElementById('course-progress-fill');
    const txt1 = document.getElementById('course-progress-text');
    const ribbonBar = document.getElementById('top-ribbon-progress');
    if (fill1) fill1.style.width = `${pct}%`;
    if (txt1) txt1.textContent = `${doneLessons.length}/${flat.length} aulas (${pct}%)`;
    if (ribbonBar) ribbonBar.style.width = `${pct}%`;
  }

  /* ========================================================================
     1. CURSO GUIADO (SIDEBAR DE AULAS + LEITOR ROBUSTO + DEMOS EM MODAL)
     ======================================================================== */
  function renderCourseSidebar() {
    const toc = document.getElementById('course-toc-scroll');
    toc.innerHTML = App.data.modules.map(mod => {
      const doneMod = mod.lessons.filter(l => doneLessons.includes(l.id)).length;
      return `
        <div class="mod-group">
          <div class="mod-group-title">
            <span>${mod.num} • ${mod.title.split('(')[0].trim()}</span>
            <span>${doneMod}/${mod.lessons.length}</span>
          </div>
          ${mod.lessons.map(les => {
            const isDone = doneLessons.includes(les.id);
            const isActive = les.id === activeLessonId;
            return `
              <button class="lesson-nav-btn ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}" data-lesson="${les.id}">
                <span class="lesson-status-dot">${isDone ? '✓' : les.code}</span>
                <span>${les.title}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    toc.querySelectorAll('[data-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        openLesson(btn.dataset.lesson);
        closeMobileDrawer();
      });
    });
  }

  function openLesson(lessonId) {
    const flat = getAllLessonsFlat();
    let idx = flat.findIndex(l => l.id === lessonId);
    if (idx < 0) idx = 0;

    const les = flat[idx];
    activeLessonId = les.id;
    localStorage.setItem('qpro_current_lesson', les.id);

    const prevLes = idx > 0 ? flat[idx - 1] : null;
    const nextLes = idx < flat.length - 1 ? flat[idx + 1] : null;
    const isDone = doneLessons.includes(les.id);
    const pillCls = les.modTheme === 'if' ? 'pill-if' : les.modTheme === 'lig' ? 'pill-lig' : les.modTheme === 'ele' ? 'pill-ele' : 'pill-est';

    const videosHtml = les.videos && les.videos.length ? `
      <div class="yt-section">
        <h4 class="yt-section-title">🎬 Videoaulas Selecionadas no YouTube (Aprofunde ou Revise Ouvindo)</h4>
        <div class="yt-grid">
          ${les.videos.map(v => `
            <a class="yt-card" href="${v.url}" target="_blank" rel="noopener noreferrer">
              <span class="yt-play-icon">▶</span>
              <span class="yt-meta">
                <div class="yt-title">${v.title}</div>
                <div class="yt-channel">${v.channel} • ⏱️ ${v.dur}</div>
              </span>
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    const reader = document.getElementById('lesson-reader');
    reader.innerHTML = `
      <div class="lesson-header">
        <div class="lesson-meta-row">
          <span class="pill ${pillCls}">${les.modNum} • ${les.modTitle}</span>
          <span class="pill" style="background:#fff;border-color:var(--border-subtle);color:var(--text-muted);">Aula ${idx + 1} de ${flat.length}</span>
          <span class="pill" style="background:#fff;border-color:var(--border-subtle);color:var(--text-muted);">⏱️ ${les.duration}</span>
          ${isDone ? `<span class="pill pill-if">✓ Concluída</span>` : ''}
        </div>
        <h2>${les.code} — ${les.title}</h2>
        <p class="lesson-subtitle">${les.subtitle}</p>
      </div>

      <div class="lesson-body">
        ${les.html}
        ${videosHtml}
      </div>

      <div class="lesson-footer">
        <button class="btn" id="btn-prev-lesson" ${!prevLes ? 'disabled' : ''}>
          ${prevLes ? `← Aula ${prevLes.code}` : '← Início do Curso'}
        </button>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${isDone ? '' : 'btn-emerald'}" id="btn-toggle-lesson-done">
            ${isDone ? '↺ Desmarcar Concluída' : '✓ Marcar Aula como Concluída'}
          </button>
          ${nextLes
            ? `<button class="btn btn-if" id="btn-next-lesson">Concluir e Ir para ${nextLes.code} →</button>`
            : `<button class="btn btn-indigo" id="btn-finish-course">🎮 Ir para os Jogos de Treino →</button>`
          }
        </div>
      </div>
    `;

    // Bind interactive demo cards inside the lesson!
    reader.querySelectorAll('[data-open-demo]').forEach(btn => {
      btn.addEventListener('click', () => {
        openDemoModal(btn.dataset.openDemo, btn.dataset.demoTitle, btn.dataset.demoSub);
      });
    });

    if (prevLes) {
      reader.querySelector('#btn-prev-lesson').addEventListener('click', () => {
        openLesson(prevLes.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    reader.querySelector('#btn-toggle-lesson-done').addEventListener('click', () => {
      if (doneLessons.includes(les.id)) doneLessons = doneLessons.filter(x => x !== les.id);
      else doneLessons.push(les.id);
      saveDoneLessons();
      openLesson(les.id);
    });

    const nextBtn = reader.querySelector('#btn-next-lesson');
    if (nextBtn && nextLes) {
      nextBtn.addEventListener('click', () => {
        if (!doneLessons.includes(les.id)) {
          doneLessons.push(les.id);
          saveDoneLessons();
        }
        openLesson(nextLes.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const finBtn = reader.querySelector('#btn-finish-course');
    if (finBtn) {
      finBtn.addEventListener('click', () => {
        if (!doneLessons.includes(les.id)) {
          doneLessons.push(les.id);
          saveDoneLessons();
        }
        App.navigate('jogos', 'tabela');
      });
    }

    renderCourseSidebar();
  }

  /* ========================================================================
     MODAL AMPLO DE DEMONSTRAÇÃO (ABRE SOBRE A AULA — NUNCA PRENDE O USUÁRIO!)
     ======================================================================== */
  function openDemoModal(labKey, title, subTab) {
    if (!App.labs[labKey]) return;
    closeDemoModal();

    openDemoKey = labKey;
    const backdrop = document.getElementById('demo-modal-backdrop');
    const titleEl = document.getElementById('demo-modal-title');
    const host = document.getElementById('demo-modal-body');

    titleEl.textContent = title || '🔬 Demonstração Interativa';
    host.innerHTML = '';
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    App.labs[labKey].mount(host, subTab);
  }

  function closeDemoModal() {
    if (openDemoKey && App.labs[openDemoKey] && typeof App.labs[openDemoKey].unmount === 'function') {
      App.labs[openDemoKey].unmount();
    }
    openDemoKey = null;
    const backdrop = document.getElementById('demo-modal-backdrop');
    const host = document.getElementById('demo-modal-body');
    if (backdrop) backdrop.classList.remove('open');
    if (host) host.innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ========================================================================
     2. COLA DE PROVA (COM MODO OCULTAR MEMÓRIA + IMPRESSÃO)
     ======================================================================== */
  function renderCola() {
    const grid = document.getElementById('cola-grid');
    const items = App.data.cola.filter(c => colaFilter === 'all' || c.category === colaFilter);

    grid.className = `cola-grid ${memoryHide ? 'hide-memory' : ''}`;
    grid.innerHTML = items.map(c => {
      const pillCls = c.theme === 'if' ? 'pill-if' : c.theme === 'lig' ? 'pill-lig' : c.theme === 'ele' ? 'pill-ele' : c.theme === 'tom' ? 'pill-tom' : 'pill-est';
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

    grid.querySelectorAll('.mem-secret').forEach(el => {
      el.addEventListener('click', () => {
        if (memoryHide) el.classList.toggle('revealed');
      });
    });
  }

  /* ========================================================================
     3. JOGOS DE TREINO (COISA EXTRA DEPOIS DA TEORIA!)
     ======================================================================== */
  function openGame(gameKey) {
    activeGameKey = gameKey || 'tabela';
    document.querySelectorAll('#game-tabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.game === activeGameKey);
    });
    const host = document.getElementById('game-host');
    App.games.minigames.start(host, activeGameKey);
  }

  /* ========================================================================
     4. PROVA FINAL (ETAPA FINAL — SORTEIO DE 10 QUESTÕES!)
     ======================================================================== */
  function openProva() {
    const host = document.getElementById('prova-host');
    App.games.simulado.renderSetup(host);
  }

  /* ========================================================================
     NAVEGAÇÃO GLOBAL (4 ETAPAS CLARAS) & BUSCA RÁPIDA
     ======================================================================== */
  App.navigate = function (view, subTarget) {
    closeDemoModal();
    currentView = view;

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${view}`);
    });
    document.querySelectorAll('.stage-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });

    closeMobileDrawer();

    if (view === 'aulas') {
      if (subTarget) openLesson(subTarget);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'cola') {
      if (subTarget) {
        colaFilter = 'all';
        document.querySelectorAll('[data-cfilter]').forEach(b => b.classList.toggle('active', b.dataset.cfilter === 'all'));
        renderCola();
        setTimeout(() => {
          const el = document.getElementById(subTarget);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.style.boxShadow = '0 0 0 4px rgba(21,128,61,0.35)';
            setTimeout(() => el.style.boxShadow = '', 1800);
          }
        }, 70);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (view === 'jogos') {
      openGame(subTarget || activeGameKey);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'prova') {
      openProva();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function closeMobileDrawer() {
    const sb = document.getElementById('course-sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  function buildSearchIndex() {
    const idx = [];
    getAllLessonsFlat().forEach(l => idx.push({ title: `${l.code} — ${l.title}`, sub: `Aula • ${l.modTitle}`, text: (l.title + ' ' + l.subtitle + ' ' + l.html).toLowerCase(), view: 'aulas', target: l.id }));
    App.data.cola.forEach(c => idx.push({ title: c.title, sub: `Cola de Prova • ${c.tag}`, text: (c.title + ' ' + c.html).toLowerCase(), view: 'cola', target: c.id }));
    App.data.trilha.glossary.forEach(g => idx.push({ title: g.term, sub: `Glossário • ${g.cat}`, text: (g.term + ' ' + g.def).toLowerCase(), view: 'glossary', target: g.term }));
    return idx;
  }

  function renderGlossary(filter = '') {
    const list = document.getElementById('glossary-list');
    const q = filter.trim().toLowerCase();
    const items = App.data.trilha.glossary.filter(g => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
    list.innerHTML = items.map(g => `
      <div class="glossary-item">
        <div class="glossary-term">${g.term} <span class="pill pill-if" style="margin-left:6px;">${g.cat}</span></div>
        <div class="glossary-def">${g.def}</div>
      </div>
    `).join('') || '<p style="color:var(--text-muted);">Nenhum termo encontrado.</p>';
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    renderCourseSidebar();
    openLesson(activeLessonId);
    renderCola();
    renderGlossary();
    updateProgress();

    // Top stage tabs
    document.querySelectorAll('.stage-tab').forEach(btn => {
      btn.addEventListener('click', () => App.navigate(btn.dataset.view));
    });

    // Game tabs
    document.querySelectorAll('#game-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => openGame(btn.dataset.game));
    });

    // Cola toolbar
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
      memBtn.className = memoryHide ? 'btn btn-sm btn-if' : 'btn btn-sm btn-amber';
      renderCola();
    });

    document.getElementById('btn-print-cola').addEventListener('click', () => window.print());

    // Demo modal close
    document.getElementById('btn-close-demo').addEventListener('click', closeDemoModal);
    document.getElementById('demo-modal-backdrop').addEventListener('click', e => {
      if (e.target.id === 'demo-modal-backdrop') closeDemoModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDemoModal();
        document.getElementById('glossary-modal').classList.remove('open');
      }
    });

    // Mobile lesson drawer
    const sb = document.getElementById('course-sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    document.getElementById('btn-mobile-menu').addEventListener('click', () => {
      App.navigate('aulas');
      sb.classList.toggle('open');
      bd.classList.toggle('open');
    });
    bd.addEventListener('click', closeMobileDrawer);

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
        sRes.innerHTML = `<div class="search-item"><div class="search-item-sub">Nenhum conceito encontrado para "${q}"</div></div>`;
      } else {
        sRes.innerHTML = hits.map((h, i) => `
          <div class="search-item" data-sidx="${i}">
            <div class="search-item-title">${h.title}</div>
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
