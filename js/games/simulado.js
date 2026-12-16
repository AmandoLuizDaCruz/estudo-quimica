window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.games.simulado = (function () {
  let state = {
    container: null,
    scope: 'completa', // 'completa' | 'base' | 'ligacoes' | 'eletroquimica'
    mode: 'prova',     // 'prova' (nota no final) | 'treino' (feedback imediato)
    questions: [],
    idx: 0,
    answers: {},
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

  // Sorteio inteligente: prioriza questões que NÃO caíram na última prova!
  function smartPick(pool, count, recentIds) {
    const fresh = shuffle(pool.filter(q => !recentIds.includes(q.id)));
    const old = shuffle(pool.filter(q => recentIds.includes(q.id)));
    return [...fresh, ...old].slice(0, Math.min(count, pool.length));
  }

  function drawTenQuestions(scope) {
    const all = window.QuimicaApp.data.questoes.simulado;
    const recentIds = JSON.parse(localStorage.getItem('qpro_recent_qids') || '[]');
    let picked = [];

    if (scope === 'completa') {
      // Prova equilibrada de 10 questões: 1 Base/Tabela + 4 Ligações + 4 Eletroquímica + 1 Estequiometria
      const pBase = smartPick(all.filter(q => q.topic === 'base'), 1, recentIds);
      const pLig  = smartPick(all.filter(q => q.topic === 'ligacoes'), 4, recentIds);
      const pEle  = smartPick(all.filter(q => q.topic === 'eletroquimica'), 4, recentIds);
      const pEst  = smartPick(all.filter(q => q.topic === 'estequiometria'), 1, recentIds);
      picked = shuffle([...pBase, ...pLig, ...pEle, ...pEst]);
    } else if (scope === 'base') {
      picked = smartPick(all.filter(q => q.topic === 'base'), 10, recentIds);
    } else if (scope === 'ligacoes') {
      picked = smartPick(all.filter(q => q.topic === 'ligacoes'), 10, recentIds);
    } else if (scope === 'eletroquimica') {
      picked = smartPick(all.filter(q => q.topic === 'eletroquimica'), 10, recentIds);
    }

    // Guarda os últimos 30 IDs sorteados para maximizar variedade entre provas
    const updatedRecent = [...picked.map(q => q.id), ...recentIds].slice(0, 30);
    localStorage.setItem('qpro_recent_qids', JSON.stringify(updatedRecent));
    return picked;
  }

  function renderSetup(container) {
    stopTimer();
    state.container = container;
    const all = window.QuimicaApp.data.questoes.simulado;
    const totalLessons = window.QuimicaApp.data.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const doneLessons = JSON.parse(localStorage.getItem('qpro_done_lessons') || '[]').length;
    const playedGames = JSON.parse(localStorage.getItem('qpro_games_played') || '[]').length;
    const history = JSON.parse(localStorage.getItem('qpro_exam_history') || '[]');

    const ready = doneLessons >= Math.ceil(totalLessons * 0.6) && playedGames >= 2;
    const readinessNote = ready
      ? `<div class="callout solved" style="margin-top:0;"><div class="callout-title">🎓 Você está pronto para a Etapa Final!</div>Você já concluiu <strong>${doneLessons}/${totalLessons} aulas</strong> e praticou em <strong>${playedGames}/5 jogos</strong>. Sorteie 10 questões inéditas e teste seu domínio real!</div>`
      : `<div class="callout tip" style="margin-top:0;"><div class="callout-title">💡 Dica de Estudo — Etapa Final</div>Esta Prova sorteia <strong>10 questões</strong> de um banco de <strong>${all.length} questões</strong>. Se você ainda não passou pelas aulas teóricas (${doneLessons}/${totalLessons}) e pelos mini-jogos (${playedGames}/5), recomendamos estudá-los primeiro — mas você pode testar seu nível agora se quiser!</div>`;

    const historyHtml = history.length ? `
      <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border-subtle);">
        <div style="font-size:.82rem;font-weight:800;color:var(--text-muted);margin-bottom:8px;">📊 SUAS ÚLTIMAS PROVAS (HISTÓRICO):</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${history.slice(0, 5).map(h => `<span class="hud-stat">📝 <strong>${h.score}/10</strong> (${h.scopeLabel}) • ${h.time}</span>`).join('')}
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="game-arena">
        <div class="readiness-bar">
          <div class="readout-box"><div class="readout-label">Aulas Concluídas</div><div class="readout-val" style="color:var(--if-green);">${doneLessons} / ${totalLessons}</div></div>
          <div class="readout-box"><div class="readout-label">Jogos Treinados</div><div class="readout-val" style="color:var(--accent-indigo);">${playedGames} / 5</div></div>
          <div class="readout-box"><div class="readout-label">Banco de Questões</div><div class="readout-val" style="color:var(--accent-amber);">${all.length} questões</div></div>
        </div>

        ${readinessNote}

        <div class="grid-2" style="margin-bottom:18px;">
          <div class="control-group">
            <label>1. Tipo de Sorteio (Sempre 10 Questões!)</label>
            <select id="sim-scope">
              <option value="completa" selected>🎲 Prova Completa — 10 Sorteadas (Base + Ligações + Eletro + Esteq)</option>
              <option value="ligacoes">⚛️ Foco Ligações Químicas — 10 Sorteadas (de 24)</option>
              <option value="eletroquimica">⚡ Foco Eletroquímica — 10 Sorteadas (de 24)</option>
              <option value="base">🗺️ Só Base: Átomo & Tabela Periódica — 10 Questões</option>
            </select>
          </div>
          <div class="control-group">
            <label>2. Modo de Correção</label>
            <select id="sim-mode">
              <option value="prova" selected>⏱️ Modo Prova Real (responde as 10 e recebe nota + diagnóstico no final)</option>
              <option value="treino">🧠 Modo Treino Guiado (explicação imediata após cada questão)</option>
            </select>
          </div>
        </div>

        <button class="btn btn-if" id="btn-sim-start" style="width:100%;padding:14px;font-size:1.02rem;">🎲 Sortear 10 Questões e Iniciar Prova</button>

        ${historyHtml}
      </div>
    `;

    container.querySelector('#btn-sim-start').addEventListener('click', () => {
      state.scope = container.querySelector('#sim-scope').value;
      state.mode = container.querySelector('#sim-mode').value;
      beginQuiz();
    });
  }

  function beginQuiz() {
    state.questions = drawTenQuestions(state.scope);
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
    const topicClass = q.topic === 'base' ? 'pill-if' : q.topic === 'ligacoes' ? 'pill-lig' : q.topic === 'eletroquimica' ? 'pill-ele' : 'pill-est';

    // Mini question navigator dots
    const dotsHtml = state.questions.map((qq, i) => {
      const done = state.answers[qq.id] !== undefined;
      const isCur = i === state.idx;
      return `<button data-qjump="${i}" style="width:28px;height:28px;border-radius:50%;border:1.5px solid ${isCur ? 'var(--if-green)' : (done ? 'var(--accent-indigo)' : 'var(--border-subtle)')};background:${isCur ? 'var(--if-green)' : (done ? 'var(--accent-indigo-bg)' : '#fff')};color:${isCur ? '#fff' : 'var(--text-primary)'};font-weight:800;font-size:.76rem;cursor:pointer;">${i + 1}</button>`;
    }).join('');

    state.container.innerHTML = `
      <div class="game-arena">
        <div class="game-hud">
          <span class="hud-stat">Questão <strong>${state.idx + 1} / ${total}</strong></span>
          <span class="pill ${topicClass}">${q.subtopic}</span>
          <span class="hud-stat">⏱️ <strong id="sim-timer">${fmtTime(state.seconds)}</strong></span>
          <button class="btn btn-sm" id="btn-sim-quit">✕ Encerrar</button>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:16px;">${dotsHtml}</div>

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
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" id="btn-fb-aula">📖 Revisar na Aula</button>
              <button class="btn btn-sm" id="btn-fb-cola">📋 Ver na Cola</button>
            </div>
          ` : ''}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;">
          <button class="btn" id="btn-sim-prev" ${state.idx === 0 ? 'disabled' : ''}>← Anterior</button>
          ${state.idx < total - 1
            ? `<button class="btn btn-if" id="btn-sim-next">Próxima →</button>`
            : `<button class="btn btn-indigo" id="btn-sim-finish">🏁 Entregar Prova e Ver Nota</button>`
          }
        </div>
      </div>
    `;

    state.container.querySelectorAll('[data-qjump]').forEach(btn => {
      btn.addEventListener('click', () => { state.idx = Number(btn.dataset.qjump); renderQuestion(); });
    });

    state.container.querySelectorAll('#sim-opts .quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        state.answers[q.id] = Number(btn.dataset.oi);
        renderQuestion();
      });
    });

    const fbAula = state.container.querySelector('#btn-fb-aula');
    if (fbAula) fbAula.addEventListener('click', () => window.QuimicaApp.navigate('aulas', q.lessonId));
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
    const missed = [];
    const scopeNames = { completa: 'Completa', ligacoes: 'Ligações', eletroquimica: 'Eletroquímica', base: 'Base/Tabela' };

    state.questions.forEach(q => {
      if (state.answers[q.id] === q.ans) hits++;
      else missed.push(q);
    });

    const nota = ((hits / total) * 10).toFixed(1).replace('.', ',');
    const history = JSON.parse(localStorage.getItem('qpro_exam_history') || '[]');
    history.unshift({ score: hits, scopeLabel: scopeNames[state.scope], time: fmtTime(state.seconds) });
    localStorage.setItem('qpro_exam_history', JSON.stringify(history.slice(0, 10)));

    const verdict = hits >= 8
      ? '🏆 Desempenho excelente! Você está pronto para mandar muito bem na prova!'
      : hits >= 6
      ? '👍 Aprovado! Revise as poucas aulas abaixo e sorteie outra prova de 10 questões para ficar 100%.'
      : '📚 Hora de reforçar a base! Clique nos botões abaixo para reler exatamente as aulas dos erros.';

    const letters = ['A', 'B', 'C', 'D'];
    const reviewHtml = missed.length === 0
      ? `<div class="callout solved"><div class="callout-title">🌟 Nota 10,0!</div>Você acertou todas as 10 questões sorteadas! Experimente sortear outra prova com 10 novas questões do banco de ${window.QuimicaApp.data.questoes.simulado.length}.</div>`
      : `
        <h4 style="margin:20px 0 10px;">🔎 Diagnóstico — Onde Revisar (${missed.length} questão(ões) para reforçar):</h4>
        ${missed.map(q => {
          const userAns = state.answers[q.id];
          return `
            <div class="callout trap" style="margin-bottom:12px;">
              <div class="callout-title">${q.subtopic}</div>
              <p style="margin:0 0 6px;font-weight:800;color:var(--text-primary);">${q.q}</p>
              <p style="margin:0 0 4px;font-size:.86rem;"><strong>Sua resposta:</strong> ${userAns !== undefined ? `${letters[userAns]} — ${q.opts[userAns]}` : 'Em branco'}</p>
              <p style="margin:0 0 6px;font-size:.86rem;color:var(--if-green);"><strong>Gabarito (${letters[q.ans]}):</strong> ${q.opts[q.ans]}</p>
              <p style="margin:0 0 10px;font-size:.85rem;">${q.exp}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-sm btn-if" data-goaula="${q.lessonId}">📖 Abrir Aula deste Assunto</button>
                <button class="btn btn-sm" data-gocola="${q.colaId}">📋 Ver na Cola</button>
              </div>
            </div>
          `;
        }).join('')}
      `;

    state.container.innerHTML = `
      <div class="game-arena">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="font-size:2.6rem;">${hits >= 8 ? '🎓' : hits >= 6 ? '📈' : '📖'}</div>
          <h3 style="margin:4px 0;font-size:1.7rem;color:${hits >= 7 ? 'var(--if-green)' : hits >= 5 ? 'var(--accent-amber)' : 'var(--accent-rose)'};">Nota: ${nota} / 10,0</h3>
          <p style="margin:4px 0 8px;font-weight:700;color:var(--text-secondary);">${hits} de ${total} acertos • Tempo: ${fmtTime(state.seconds)}</p>
          <p style="margin:0;color:var(--text-muted);font-size:.9rem;">${verdict}</p>
        </div>

        ${reviewHtml}

        <div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap;">
          <button class="btn btn-if" id="btn-sim-draw-new">🎲 Sortear Outras 10 Questões</button>
          <button class="btn" id="btn-sim-back-setup">⚙️ Mudar Filtros</button>
          <button class="btn" id="btn-sim-to-aulas">📖 Voltar às Aulas</button>
        </div>
      </div>
    `;

    state.container.querySelectorAll('[data-goaula]').forEach(btn => {
      btn.addEventListener('click', () => window.QuimicaApp.navigate('aulas', btn.dataset.goaula));
    });
    state.container.querySelectorAll('[data-gocola]').forEach(btn => {
      btn.addEventListener('click', () => window.QuimicaApp.navigate('cola', btn.dataset.gocola));
    });
    state.container.querySelector('#btn-sim-draw-new').addEventListener('click', beginQuiz);
    state.container.querySelector('#btn-sim-back-setup').addEventListener('click', () => renderSetup(state.container));
    state.container.querySelector('#btn-sim-to-aulas').addEventListener('click', () => window.QuimicaApp.navigate('aulas'));
  }

  return { renderSetup };
})();
