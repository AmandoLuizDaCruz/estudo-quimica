window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.games.simulado = (function () {
  let state = {
    container: null,
    filter: 'all',
    mode: 'treino', // 'treino' | 'prova'
    questions: [],
    idx: 0,
    answers: {}, // qid -> chosen index
    timerId: null,
    seconds: 0
  };

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }

  function fmtTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function renderSetup(container) {
    stopTimer();
    state.container = container;
    const all = window.QuimicaApp.data.questoes.simulado;
    const nLig = all.filter(q => q.topic === 'ligacoes').length;
    const nEle = all.filter(q => q.topic === 'eletroquimica').length;
    const nEst = all.filter(q => q.topic === 'estequiometria').length;
    const lastScore = localStorage.getItem('qpro_last_simulado');

    container.innerHTML = `
      <div class="game-arena">
        <h3 style="margin:0 0 6px;font-size:1.35rem;">📝 Simulado Estilo Prova (Questões dos Slides + Inéditas)</h3>
        <p style="color:var(--text-secondary);margin:0 0 18px;">Treine com explicação imediata ou simule a prova cronometrada e receba um <strong>diagnóstico dos subtemas que você precisa revisar na Cola</strong>.</p>
        ${lastScore ? `<div class="callout note" style="margin-top:0;"><strong>📊 Último resultado salvo:</strong> ${lastScore}</div>` : ''}

        <div class="grid-2" style="margin-bottom:18px;">
          <div class="control-group">
            <label>1. Escolha o Conteúdo</label>
            <select id="sim-filter">
              <option value="sprint">⚡ Sprint Prova (12 questões mistas — 5 Lig + 5 Eletro + 2 Esteq)</option>
              <option value="all" selected>🎯 Prova Completa (${all.length} questões — tudo!)</option>
              <option value="ligacoes">⚛️ Só Ligações Químicas (${nLig} questões)</option>
              <option value="eletroquimica">⚡ Só Eletroquímica (${nEle} questões)</option>
              <option value="estequiometria">⚖️ Só Balanceamento & Estequiometria (${nEst} questões)</option>
            </select>
          </div>
          <div class="control-group">
            <label>2. Escolha o Modo</label>
            <select id="sim-mode">
              <option value="treino" selected>🧠 Modo Treino (feedback + resolução na hora)</option>
              <option value="prova">⏱️ Modo Prova Cronometrada (nota + diagnóstico no final)</option>
            </select>
          </div>
        </div>

        <button class="btn btn-primary" id="btn-sim-start" style="width:100%;padding:13px;font-size:1rem;">▶ Começar Simulado Agora</button>
      </div>
    `;

    container.querySelector('#btn-sim-start').addEventListener('click', () => {
      state.filter = container.querySelector('#sim-filter').value;
      state.mode = container.querySelector('#sim-mode').value;
      beginQuiz();
    });
  }

  function beginQuiz() {
    const all = window.QuimicaApp.data.questoes.simulado;
    if (state.filter === 'sprint') {
      const l = shuffle(all.filter(q => q.topic === 'ligacoes')).slice(0, 5);
      const e = shuffle(all.filter(q => q.topic === 'eletroquimica')).slice(0, 5);
      const s = shuffle(all.filter(q => q.topic === 'estequiometria')).slice(0, 2);
      state.questions = shuffle([...l, ...e, ...s]);
    } else if (state.filter === 'all') {
      state.questions = shuffle(all);
    } else {
      state.questions = shuffle(all.filter(q => q.topic === state.filter));
    }

    state.idx = 0;
    state.answers = {};
    state.seconds = 0;
    stopTimer();
    state.timerId = setInterval(() => {
      state.seconds++;
      const el = state.container.querySelector('#sim-timer');
      if (el) el.textContent = fmtTime(state.seconds);
    }, 1000);

    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.idx];
    const total = state.questions.length;
    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;
    const letters = ['A', 'B', 'C', 'D'];
    const topicClass = q.topic === 'ligacoes' ? 'pill-lig' : q.topic === 'eletroquimica' ? 'pill-ele' : 'pill-est';

    state.container.innerHTML = `
      <div class="game-arena">
        <div class="game-hud">
          <span class="hud-stat">Questão <strong>${state.idx + 1} / ${total}</strong></span>
          <span class="pill ${topicClass}">${q.subtopic}</span>
          <span class="hud-stat">⏱️ <strong id="sim-timer">${fmtTime(state.seconds)}</strong></span>
          <button class="btn btn-sm" id="btn-sim-quit">Sair</button>
        </div>

        <div class="progress-bar-track" style="margin-bottom:16px;">
          <div class="progress-bar-fill" style="width:${((state.idx + 1) / total) * 100}%"></div>
        </div>

        <div class="quiz-question-text">${q.q}</div>

        <div class="quiz-options-list" id="sim-opts">
          ${q.opts.map((text, i) => {
            let cls = 'quiz-opt';
            if (isAnswered) {
              if (state.mode === 'treino') {
                if (i === q.ans) cls += ' correct';
                else if (i === chosen) cls += ' wrong';
              } else if (i === chosen) {
                cls += ' selected';
              }
            }
            return `<button class="${cls}" data-oi="${i}" ${isAnswered && state.mode === 'treino' ? 'disabled' : ''}>
              <span class="quiz-letter">${letters[i]}</span>
              <span>${text}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="feedback-banner ${isAnswered && state.mode === 'treino' ? (chosen === q.ans ? 'show ok' : 'show err') : ''}" id="sim-fb">
          ${isAnswered && state.mode === 'treino' ? `
            <strong>${chosen === q.ans ? '✅ Resposta Correta!' : `❌ Incorreta — Gabarito: ${letters[q.ans]}`}</strong><br>
            ${q.exp}
            <div style="margin-top:8px;">
              <button class="btn btn-sm" id="btn-fb-cola">📋 Ver este conceito na Cola</button>
            </div>
          ` : ''}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;">
          <button class="btn" id="btn-sim-prev" ${state.idx === 0 ? 'disabled' : ''}>← Anterior</button>
          ${state.idx < total - 1
            ? `<button class="btn btn-primary" id="btn-sim-next">Próxima →</button>`
            : `<button class="btn btn-emerald" id="btn-sim-finish">🏁 Finalizar e Ver Diagnóstico</button>`
          }
        </div>
      </div>
    `;

    state.container.querySelectorAll('#sim-opts .quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const oi = Number(btn.dataset.oi);
        state.answers[q.id] = oi;
        renderQuestion();
      });
    });

    const fbCola = state.container.querySelector('#btn-fb-cola');
    if (fbCola) fbCola.addEventListener('click', () => window.QuimicaApp.navigate('cola', q.colaId));

    state.container.querySelector('#btn-sim-quit').addEventListener('click', () => renderSetup(state.container));
    const prev = state.container.querySelector('#btn-sim-prev');
    if (prev) prev.addEventListener('click', () => { state.idx--; renderQuestion(); });
    const next = state.container.querySelector('#btn-sim-next');
    if (next) next.addEventListener('click', () => { state.idx++; renderQuestion(); });
    const fin = state.container.querySelector('#btn-sim-finish');
    if (fin) fin.addEventListener('click', renderResults);
  }

  function renderResults() {
    stopTimer();
    const total = state.questions.length;
    let hits = 0;
    const byTopic = { ligacoes: { ok: 0, tot: 0, label: 'Ligações Químicas' }, eletroquimica: { ok: 0, tot: 0, label: 'Eletroquímica' }, estequiometria: { ok: 0, tot: 0, label: 'Balanceamento & Estequiometria' } };
    const missed = [];

    state.questions.forEach(q => {
      byTopic[q.topic].tot++;
      const ok = state.answers[q.id] === q.ans;
      if (ok) { hits++; byTopic[q.topic].ok++; }
      else missed.push(q);
    });

    const pct = Math.round((hits / total) * 100);
    localStorage.setItem('qpro_last_simulado', `${hits}/${total} (${pct}%) em ${fmtTime(state.seconds)}`);

    const diagRows = Object.values(byTopic).filter(t => t.tot > 0).map(t => {
      const p = Math.round((t.ok / t.tot) * 100);
      const color = p >= 75 ? 'var(--accent-success)' : p >= 50 ? 'var(--accent-ele)' : 'var(--accent-danger)';
      return `
        <div class="readout-box">
          <div class="readout-label">${t.label}</div>
          <div class="readout-val" style="color:${color};">${t.ok}/${t.tot} (${p}%)</div>
        </div>
      `;
    }).join('');

    const letters = ['A', 'B', 'C', 'D'];
    const reviewHtml = missed.length === 0
      ? `<div class="callout solved"><div class="callout-title">🏆 Gabaritou!</div>Você acertou todas as questões deste simulado. Pronto para arrebentar na prova!</div>`
      : `
        <h4 style="margin:20px 0 10px;">🔎 Revisão Focada (Só onde você errou ou deixou em branco — ${missed.length}):</h4>
        ${missed.map(q => `
          <div class="callout trap" style="margin-bottom:12px;">
            <div class="callout-title">${q.subtopic}</div>
            <p style="margin:0 0 6px;font-weight:700;color:var(--text-primary);">${q.q}</p>
            <p style="margin:0 0 6px;font-size:.86rem;"><strong>Gabarito (${letters[q.ans]}):</strong> ${q.opts[q.ans]}</p>
            <p style="margin:0 0 8px;font-size:.84rem;color:var(--text-secondary);">${q.exp}</p>
            <button class="btn btn-sm" data-goc="${q.colaId}">📋 Abrir este tema na Cola</button>
          </div>
        `).join('')}
      `;

    state.container.innerHTML = `
      <div class="game-arena">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="font-size:2.4rem;">${pct >= 75 ? '🎓' : pct >= 55 ? '📈' : '🛠️'}</div>
          <h3 style="margin:6px 0;">Nota Final: ${hits}/${total} (${pct}%)</h3>
          <p style="color:var(--text-muted);margin:0;">Tempo total: ${fmtTime(state.seconds)}</p>
        </div>

        <div class="grid-3" style="margin-bottom:16px;">${diagRows}</div>

        ${reviewHtml}

        <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="btn-sim-new">🔄 Novo Simulado</button>
          <button class="btn" id="btn-sim-cola">📋 Ir para Cola de Prova</button>
        </div>
      </div>
    `;

    state.container.querySelectorAll('[data-goc]').forEach(btn => {
      btn.addEventListener('click', () => window.QuimicaApp.navigate('cola', btn.dataset.goc));
    });
    state.container.querySelector('#btn-sim-new').addEventListener('click', () => renderSetup(state.container));
    state.container.querySelector('#btn-sim-cola').addEventListener('click', () => window.QuimicaApp.navigate('cola'));
  }

  return { renderSetup };
})();
