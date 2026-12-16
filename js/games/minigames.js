window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.games.minigames = (function () {
  const BAL_CHALLENGES = [
    { eq: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }]], prod: [['Fe₂O₃', { Fe: 2, O: 3 }]], sol: [4, 3, 2], tip: '4 Fe + 3 O₂ → 2 Fe₂O₃' },
    { eq: [['Al', { Al: 1 }], ['Cl₂', { Cl: 2 }]], prod: [['AlCl₃', { Al: 1, Cl: 3 }]], sol: [2, 3, 2], tip: '2 Al + 3 Cl₂ → 2 AlCl₃' },
    { eq: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], prod: [['H₂O', { H: 2, O: 1 }]], sol: [2, 1, 2], tip: '2 H₂ + 1 O₂ → 2 H₂O' },
    { eq: [['C₃H₈', { C: 3, H: 8 }], ['O₂', { O: 2 }]], prod: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], sol: [1, 5, 3, 4], tip: '1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O' },
    { eq: [['Al₂O₃', { Al: 2, O: 3 }], ['C', { C: 1 }]], prod: [['CO₂', { C: 1, O: 2 }], ['Al', { Al: 1 }]], sol: [2, 3, 3, 4], tip: '2 Al₂O₃ + 3 C → 3 CO₂ + 4 Al' }
  ];

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let current = {
    type: 'tabela',
    deck: [],
    idx: 0,
    score: 0,
    streak: 0,
    answered: false,
    balCoefs: [],
    container: null
  };

  function getBest(type) {
    return Number(localStorage.getItem(`qpro_best_${type}`) || 0);
  }
  function saveBest(type, val) {
    if (val > getBest(type)) localStorage.setItem(`qpro_best_${type}`, String(val));
    const played = JSON.parse(localStorage.getItem('qpro_games_played') || '[]');
    if (!played.includes(type)) {
      played.push(type);
      localStorage.setItem('qpro_games_played', JSON.stringify(played));
    }
  }

  function start(container, type) {
    current.container = container;
    current.type = type || 'tabela';
    current.idx = 0;
    current.score = 0;
    current.streak = 0;
    current.answered = false;

    const qData = window.QuimicaApp.data.questoes;
    if (current.type === 'tabela') current.deck = shuffle(qData.gameTabela).slice(0, 10);
    else if (current.type === 'nox') current.deck = shuffle(qData.gameNox).slice(0, 10);
    else if (current.type === 'redox') current.deck = shuffle(qData.gameRedox);
    else if (current.type === 'match') current.deck = shuffle(qData.gameMatch).slice(0, 10);
    else if (current.type === 'bal') current.deck = shuffle(BAL_CHALLENGES);

    renderCard();
  }

  function renderFinished() {
    saveBest(current.type, current.score);
    const total = current.deck.length;
    const pct = Math.round((current.score / total) * 100);
    const msg = pct >= 80 ? '🔥 Excelente! Quando dominar todos os jogos, encare a Prova Final (10 questões sorteadas)!'
      : pct >= 55 ? '👍 Bom progresso! Jogue mais uma rodada ou dê uma olhada na aula correspondente.'
      : '💡 Vale revisar a aula teórica e a Cola de Prova antes da próxima rodada!';

    current.container.innerHTML = `
      <div class="game-arena" style="text-align:center;">
        <div style="font-size:2.6rem;margin-bottom:8px;">${pct >= 80 ? '🏆' : pct >= 55 ? '🎯' : '📖'}</div>
        <h3 style="margin:0 0 8px;font-size:1.45rem;">Treino Concluído!</h3>
        <p style="color:var(--text-secondary);margin-bottom:18px;">${msg}</p>
        <div class="grid-3" style="max-width:480px;margin:0 auto 22px;">
          <div class="readout-box"><div class="readout-label">Acertos</div><div class="readout-val" style="color:var(--if-green);">${current.score}/${total}</div></div>
          <div class="readout-box"><div class="readout-label">Aproveitamento</div><div class="readout-val" style="color:var(--accent-indigo);">${pct}%</div></div>
          <div class="readout-box"><div class="readout-label">Seu Recorde</div><div class="readout-val" style="color:var(--accent-amber);">${getBest(current.type)}/${total}</div></div>
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-if" id="btn-game-again">🔄 Jogar Novamente</button>
          <button class="btn" id="btn-game-aulas">📖 Voltar às Aulas</button>
          <button class="btn btn-indigo" id="btn-game-prova">📝 Ir para Prova Final</button>
        </div>
      </div>
    `;
    current.container.querySelector('#btn-game-again').addEventListener('click', () => start(current.container, current.type));
    current.container.querySelector('#btn-game-aulas').addEventListener('click', () => window.QuimicaApp.navigate('aulas'));
    current.container.querySelector('#btn-game-prova').addEventListener('click', () => window.QuimicaApp.navigate('prova'));
  }

  function renderCard() {
    if (current.idx >= current.deck.length) {
      renderFinished();
      return;
    }

    const item = current.deck[current.idx];
    const total = current.deck.length;
    current.answered = false;

    const hud = `
      <div class="game-hud">
        <span class="hud-stat">📍 Rodada <strong>${current.idx + 1}/${total}</strong></span>
        <span class="hud-stat" style="color:var(--if-green);">✅ Pontos: <strong>${current.score}</strong></span>
        <span class="hud-stat" style="color:var(--accent-amber);">🔥 Sequência: <strong>${current.streak}</strong></span>
        <span class="hud-stat" style="color:var(--text-muted);">🏆 Recorde: ${getBest(current.type)}</span>
      </div>
    `;

    if (current.type === 'bal') {
      renderBalGame(hud, item);
      return;
    }

    let promptHtml = '';
    if (current.type === 'tabela') {
      promptHtml = `
        <span class="pill pill-if">Tabela Periódica Express — Metal, Ametal (+H) ou Gás Nobre?</span>
        <div class="nox-display" style="font-size:1.65rem;">${item.prompt}</div>
        <p style="text-align:center;color:var(--text-muted);margin:0;">Qual é a classificação e o comportamento correto na Tabela?</p>
      `;
    } else if (current.type === 'nox') {
      promptHtml = `
        <span class="pill pill-ele">NOX Relâmpago</span>
        <p style="text-align:center;color:var(--text-muted);margin:10px 0 0;">Qual é o <strong>NOX</strong> do elemento destacado (<strong style="color:var(--if-red);">${item.target}</strong>)?</p>
        <div class="nox-display">${item.formula}</div>
      `;
    } else if (current.type === 'redox') {
      promptHtml = `
        <span class="pill pill-ele">Radar Redox — Pilha, Eletrólise & CRAO</span>
        <div class="quiz-question-text">${item.prompt}</div>
      `;
    } else {
      promptHtml = `
        <span class="pill pill-lig">Match Molecular — Ligações, VSEPR, TOM & Bandas</span>
        <div class="nox-display" style="font-size:1.5rem;">${item.prompt}</div>
        <p style="text-align:center;color:var(--text-muted);margin:0;">Escolha a classificação exata:</p>
      `;
    }

    const opts = shuffle(item.opts);
    current.container.innerHTML = `
      <div class="game-arena">
        ${hud}
        ${promptHtml}
        <div class="options-grid" id="game-opts">
          ${opts.map(o => `<button class="opt-btn" data-val="${o.replace(/"/g, '&quot;')}">${o}</button>`).join('')}
        </div>
        <div class="feedback-banner" id="game-fb"></div>
        <div style="margin-top:16px;text-align:right;display:none;" id="game-next-wrap">
          <button class="btn btn-if" id="btn-game-next">Próxima →</button>
        </div>
      </div>
    `;

    const fb = current.container.querySelector('#game-fb');
    const nextWrap = current.container.querySelector('#game-next-wrap');
    const allBtns = current.container.querySelectorAll('#game-opts .opt-btn');

    allBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (current.answered) return;
        current.answered = true;
        const chosen = btn.dataset.val;
        const isOk = chosen === item.ans;

        allBtns.forEach(b => {
          b.disabled = true;
          if (b.dataset.val === item.ans) b.classList.add('correct');
        });

        if (isOk) {
          current.score++;
          current.streak++;
          btn.classList.add('correct');
          fb.className = 'feedback-banner show ok';
          fb.innerHTML = `<strong>✅ Mandou bem!</strong> ${item.rule || item.exp}`;
        } else {
          current.streak = 0;
          btn.classList.add('wrong');
          fb.className = 'feedback-banner show err';
          fb.innerHTML = `<strong>❌ Quase!</strong> Resposta correta: <strong>${item.ans}</strong>.<br>${item.rule || item.exp}`;
        }
        nextWrap.style.display = 'block';
      });
    });

    current.container.querySelector('#btn-game-next').addEventListener('click', () => {
      current.idx++;
      renderCard();
    });
  }

  function renderBalGame(hud, item) {
    current.balCoefs = Array(item.eq.length + item.prod.length).fill(1);

    const buildRow = () => {
      let html = '';
      let idx = 0;
      item.eq.forEach((sp, i) => {
        const ci = idx++;
        if (i > 0) html += `<span>+</span>`;
        html += `<span style="display:inline-flex;align-items:center;"><span class="coef-stepper"><button data-bi="${ci}" data-d="-1">−</button><span id="gb-${ci}">${current.balCoefs[ci]}</span><button data-bi="${ci}" data-d="1">+</button></span><span>${sp[0]}</span></span>`;
      });
      html += `<span style="color:var(--if-green);">→</span>`;
      item.prod.forEach((sp, i) => {
        const ci = idx++;
        if (i > 0) html += `<span>+</span>`;
        html += `<span style="display:inline-flex;align-items:center;"><span class="coef-stepper"><button data-bi="${ci}" data-d="-1">−</button><span id="gb-${ci}">${current.balCoefs[ci]}</span><button data-bi="${ci}" data-d="1">+</button></span><span>${sp[0]}</span></span>`;
      });
      return html;
    };

    current.container.innerHTML = `
      <div class="game-arena">
        ${hud}
        <span class="pill pill-if">Balanceamento Express — Lei de Lavoisier</span>
        <p style="color:var(--text-secondary);margin:10px 0 14px;">Ajuste os coeficientes até igualar todos os átomos dos dois lados:</p>
        <div class="bal-eq-row">${buildRow()}</div>
        <div id="gb-counts" style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;"></div>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-if" id="btn-gb-check">⚖️ Verificar Equilíbrio</button>
          <button class="btn" id="btn-gb-skip">Pular / Ver Solução</button>
        </div>
        <div class="feedback-banner" id="gb-fb"></div>
        <div style="margin-top:14px;text-align:right;display:none;" id="gb-next-wrap">
          <button class="btn btn-if" id="btn-gb-next">Próxima Equação →</button>
        </div>
      </div>
    `;

    const calcAtomCounts = () => {
      const L = {}, R = {};
      let i = 0;
      item.eq.forEach(sp => { const c = current.balCoefs[i++]; Object.entries(sp[1]).forEach(([el, n]) => L[el] = (L[el] || 0) + n * c); });
      item.prod.forEach(sp => { const c = current.balCoefs[i++]; Object.entries(sp[1]).forEach(([el, n]) => R[el] = (R[el] || 0) + n * c); });
      const html = Object.keys(L).map(el => {
        const eq = L[el] === R[el];
        return `<span class="hud-stat" style="border:1.5px solid ${eq ? 'var(--if-green)' : 'var(--accent-rose)'};color:${eq ? 'var(--if-green)' : 'var(--accent-rose)'};">${el}: ${L[el]} ${eq ? '=' : '≠'} ${R[el]}</span>`;
      }).join('');
      current.container.querySelector('#gb-counts').innerHTML = html;
      return Object.keys(L).every(el => L[el] === R[el]);
    };

    calcAtomCounts();

    current.container.querySelectorAll('[data-bi]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (current.answered) return;
        const ci = Number(btn.dataset.bi);
        current.balCoefs[ci] = Math.max(1, Math.min(10, current.balCoefs[ci] + Number(btn.dataset.d)));
        current.container.querySelector(`#gb-${ci}`).textContent = current.balCoefs[ci];
        calcAtomCounts();
      });
    });

    const fb = current.container.querySelector('#gb-fb');
    const nextWrap = current.container.querySelector('#gb-next-wrap');

    current.container.querySelector('#btn-gb-check').addEventListener('click', () => {
      if (current.answered) return;
      if (calcAtomCounts()) {
        current.answered = true;
        current.score++;
        current.streak++;
        fb.className = 'feedback-banner show ok';
        fb.innerHTML = `<strong>✅ Equilibrada com perfeição!</strong> ${item.tip}`;
        nextWrap.style.display = 'block';
      } else {
        fb.className = 'feedback-banner show err';
        fb.innerHTML = `<strong>⚖️ Ainda desequilibrada!</strong> Veja quais elementos estão em vermelho acima e ajuste os coeficientes.`;
      }
    });

    current.container.querySelector('#btn-gb-skip').addEventListener('click', () => {
      if (current.answered) return;
      current.answered = true;
      current.streak = 0;
      fb.className = 'feedback-banner show err';
      fb.innerHTML = `<strong>💡 Solução:</strong> <code>${item.tip}</code>`;
      nextWrap.style.display = 'block';
    });

    current.container.querySelector('#btn-gb-next').addEventListener('click', () => {
      current.idx++;
      renderCard();
    });
  }

  return { start };
})();
