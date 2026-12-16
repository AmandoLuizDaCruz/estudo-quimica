window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.eletrolise = (function () {
  const FARADAY_METALS = {
    Cu: { sym: 'Cu', ion: 'Cu²⁺', n: 2, mm: 63.0, color: '#d97706', desc: 'Slide 27 (Q2): 6,3 g de Cu²⁺ com 2 A levam 9.650 s!' },
    Fe: { sym: 'Fe', ion: 'Fe²⁺', n: 2, mm: 56.0, color: '#94a3b8', desc: 'Slide 27 (Q1): 28 g de Fe²⁺ (0,5 mol) exigem 1 Faraday (96.500 C)!' },
    Ag: { sym: 'Ag', ion: 'Ag⁺',  n: 1, mm: 108.0, color: '#f1f5f9', desc: 'Prata exige apenas 1 mol de e⁻ por mol depositado (108 g/F).' },
    Au: { sym: 'Au', ion: 'Au³⁺', n: 3, mm: 197.0, color: '#facc15', desc: 'Slide 31: Eletrodeposição de Ouro em chips e contatos (3 e⁻ por átomo).' },
    Al: { sym: 'Al', ion: 'Al³⁺', n: 3, mm: 27.0, color: '#cbd5e1', desc: 'Eletrólise da bauxita (Al₂O₃): exige 3 F por mol (27 g) — alto gasto energético!' }
  };

  const SACRIFICE_METALS = {
    none: { name: 'Sem Proteção', E: null, color: null, ok: false, explain: '<strong>Sem proteção:</strong> na presença de umidade e O₂ no solo, o Ferro (−0,44 V) atua como ânodo e oxida lentamente formando ferrugem (Fe₂O₃·xH₂O).' },
    Mg:   { name: 'Bloco de Magnésio (E° = −2,30 V)', E: -2.30, color: '#e2e8f0', ok: true, explain: '<strong>PROTEGIDO (Slide 33)!</strong> Como −2,30 V &lt; −0,44 V, o Magnésio é muito mais redutor que o Ferro. O bloco de Mg vira o <strong>ânodo de sacrifício</strong>, oxida no lugar da tubulação e envia elétrons pelo fio de cobre!' },
    Zn:   { name: 'Bloco de Zinco (E° = −0,76 V)', E: -0.76, color: '#94a3b8', ok: true, explain: '<strong>PROTEGIDO (Slide 33)!</strong> Como −0,76 V &lt; −0,44 V, o Zinco oxida preferencialmente, transformando a tubulação de aço em cátodo protegido!' },
    Cu:   { name: 'Bloco de Cobre (E° = +0,34 V) — ERRO!', E: +0.34, color: '#d97706', ok: 'worse', explain: '<strong>PERIGO! PIORA A CORROSÃO!</strong> Como o Cobre (+0,34 V) tem potencial MAIOR que o Ferro (−0,44 V), o Cobre vira cátodo e <strong>arranca elétrons do Ferro</strong>, acelerando a destruição da tubulação!' }
  };

  let state = {
    tab: 'cell', // 'cell' | 'faraday' | 'corrosao'
    cellMode: 'ignea', // 'ignea' | 'aquosa'
    powerOn: true,
    metal: 'Cu',
    currentA: 2,
    timeS: 9650,
    sacKey: 'Mg',
    t: 0,
    active: false,
    rafId: null,
    bubbles: []
  };

  let cellCanvas, cellCtx, farCanvas, farCtx, corCanvas, corCtx;

  function initBubbles() {
    state.bubbles = [];
    for (let i = 0; i < 22; i++) {
      state.bubbles.push({ side: i % 2 === 0 ? 'L' : 'R', y: 150 + Math.random() * 190, dx: (Math.random() - 0.5) * 24, r: 3 + Math.random() * 4, spd: 0.7 + Math.random() * 1.1 });
    }
  }

  function renderUI(container) {
    container.innerHTML = `
      <div class="tab-bar" style="margin-bottom:16px;">
        <button class="tab-btn active ele" data-etab="cell">⚡ Eletrólise (Ígnea vs Aquosa)</button>
        <button class="tab-btn ele" data-etab="faraday">🧮 Bancada de Faraday (Q = i·t)</button>
        <button class="tab-btn ele" data-etab="corrosao">🛡️ Corrosão & Proteção Catódica</button>
      </div>

      <!-- SUB-ABA 1: ELETRÓLISE ÍGNEA VS AQUOSA -->
      <div id="el-cell-pane" class="lab-grid">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="el-cell-badge">Eletrólise Ígnea: NaCl fundido</div>
          <canvas id="canvas-eletrolise" width="720" height="400"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Tipo de Eletrólise do NaCl</label>
            <div class="preset-pills">
              <button class="preset-btn active" data-cmode="ignea">🔥 Ígnea (Fundido — Slide 22)</button>
              <button class="preset-btn" data-cmode="aquosa">💧 Aquosa (Com Água — Slide 23)</button>
            </div>
          </div>
          <button class="btn btn-amber" id="btn-el-power">⚡ Desligar Fonte C.C.</button>
          <div class="readout-box">
            <div class="readout-label">Sinais dos Polos (INVERTIDOS da Pilha!)</div>
            <div class="readout-val" style="font-size:.86rem;">
              <span style="color:var(--accent-rose);">Ânodo (+) = Oxida ânions</span> &nbsp;|&nbsp; <span style="color:var(--accent-cyan);">Cátodo (−) = Reduz cátions</span>
            </div>
          </div>
          <div class="lab-explain" id="el-cell-explain"></div>
        </div>
      </div>

      <!-- SUB-ABA 2: BANCADA DE FARADAY -->
      <div id="el-faraday-pane" class="lab-grid" style="display:none;">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="far-badge">Eletrodeposição Quantitativa (1 F = 96.500 C)</div>
          <canvas id="canvas-faraday" width="720" height="400"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Exercícios do Slide 27 (Presets Rápidos)</label>
            <div class="preset-pills">
              <button class="preset-btn" data-fpreset="Fe,10,9650">Slide 27 Q1 (Fe²⁺ → 1 F)</button>
              <button class="preset-btn active" data-fpreset="Cu,2,9650">Slide 27 Q2 (Cu²⁺, 2 A, 9650 s)</button>
              <button class="preset-btn" data-fpreset="Au,5,5790">Ouro em Chip (Au³⁺)</button>
            </div>
          </div>
          <div class="control-group">
            <label>Íon em Solução</label>
            <select id="sel-far-metal">
              ${Object.keys(FARADAY_METALS).map(k => `<option value="${k}">${FARADAY_METALS[k].ion} → ${k} (${FARADAY_METALS[k].n} e⁻ | MM = ${FARADAY_METALS[k].mm} g/mol)</option>`).join('')}
            </select>
          </div>
          <div class="control-group">
            <label><span>Corrente Elétrica (i)</span><span class="chem" id="far-i-val">2 A</span></label>
            <input type="range" id="far-i-slider" min="1" max="20" step="0.5" value="2">
          </div>
          <div class="control-group">
            <label><span>Tempo (t em segundos)</span><span class="chem" id="far-t-val">9.650 s</span></label>
            <input type="range" id="far-t-slider" min="500" max="25000" step="50" value="9650">
          </div>
          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Carga Total (Q = i·t)</div>
              <div class="readout-val" id="far-q-val" style="color:var(--accent-ele);font-size:.92rem;">19.300 C (0,20 F)</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Massa Depositada</div>
              <div class="readout-val" id="far-m-val" style="color:var(--accent-success);">6,30 g</div>
            </div>
          </div>
          <div class="lab-explain" id="far-steps" style="font-family:var(--font-mono);font-size:.78rem;"></div>
        </div>
      </div>

      <!-- SUB-ABA 3: CORROSÃO & PROTEÇÃO CATÓDICA -->
      <div id="el-corrosao-pane" class="lab-grid" style="display:none;">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="cor-badge">Proteção Catódica — Tubulação de Ferro (−0,44 V)</div>
          <canvas id="canvas-corrosao" width="720" height="400"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha o Metal Conectado à Tubulação de Ferro</label>
            <div class="preset-pills" id="cor-presets">
              <button class="preset-btn" data-sac="none">Sem Bloco</button>
              <button class="preset-btn active" data-sac="Mg">Magnésio (−2,30 V)</button>
              <button class="preset-btn" data-sac="Zn">Zinco (−0,76 V)</button>
              <button class="preset-btn" data-sac="Cu">Cobre (+0,34 V) ⚠️</button>
            </div>
          </div>
          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Status da Tubulação (Fe)</div>
              <div class="readout-val" id="cor-status" style="font-size:.88rem;color:var(--accent-success);">PROTEGIDA (Cátodo)</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Quem Oxida (Ânodo)?</div>
              <div class="readout-val" id="cor-anode" style="font-size:.88rem;color:var(--accent-ele);">Magnésio (Mg)</div>
            </div>
          </div>
          <div class="lab-explain" id="cor-explain"></div>
        </div>
      </div>
    `;

    cellCanvas = container.querySelector('#canvas-eletrolise'); cellCtx = cellCanvas.getContext('2d');
    farCanvas = container.querySelector('#canvas-faraday'); farCtx = farCanvas.getContext('2d');
    corCanvas = container.querySelector('#canvas-corrosao'); corCtx = corCanvas.getContext('2d');

    initBubbles();
    bindEvents(container);
    updateCellUI(container);
    updateFaradayUI(container);
    updateCorrosaoUI(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-etab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-etab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.tab = btn.dataset.etab;
        container.querySelector('#el-cell-pane').style.display = state.tab === 'cell' ? 'grid' : 'none';
        container.querySelector('#el-faraday-pane').style.display = state.tab === 'faraday' ? 'grid' : 'none';
        container.querySelector('#el-corrosao-pane').style.display = state.tab === 'corrosao' ? 'grid' : 'none';
      });
    });

    container.querySelectorAll('[data-cmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-cmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.cellMode = btn.dataset.cmode;
        updateCellUI(container);
      });
    });

    container.querySelector('#btn-el-power').addEventListener('click', () => {
      state.powerOn = !state.powerOn;
      updateCellUI(container);
    });

    const selM = container.querySelector('#sel-far-metal');
    const slI = container.querySelector('#far-i-slider');
    const slT = container.querySelector('#far-t-slider');

    const syncF = () => {
      state.metal = selM.value;
      state.currentA = Number(slI.value);
      state.timeS = Number(slT.value);
      updateFaradayUI(container);
    };
    selM.addEventListener('change', syncF);
    slI.addEventListener('input', syncF);
    slT.addEventListener('input', syncF);

    container.querySelectorAll('[data-fpreset]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-fpreset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const [m, i, t] = btn.dataset.fpreset.split(',');
        state.metal = m; state.currentA = Number(i); state.timeS = Number(t);
        selM.value = m; slI.value = i; slT.value = t;
        updateFaradayUI(container);
      });
    });

    container.querySelectorAll('[data-sac]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-sac]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.sacKey = btn.dataset.sac;
        updateCorrosaoUI(container);
      });
    });
  }

  function updateCellUI(container) {
    const pBtn = container.querySelector('#btn-el-power');
    pBtn.textContent = state.powerOn ? '⏸ Desligar Fonte C.C.' : '⚡ Ligar Fonte C.C.';
    pBtn.className = state.powerOn ? 'btn btn-danger' : 'btn btn-emerald';

    const badge = container.querySelector('#el-cell-badge');
    const exp = container.querySelector('#el-cell-explain');
    if (state.cellMode === 'ignea') {
      badge.textContent = 'Eletrólise ÍGNEA — NaCl fundido (~801 °C, sem água)';
      exp.innerHTML = `
        <strong>Ânodo (+) — Oxidação:</strong> 2 Cl⁻ → <strong>Cl₂(g)</strong> + 2 e⁻ (bolhas verdes)<br>
        <strong>Cátodo (−) — Redução:</strong> 2 Na⁺ + 2 e⁻ → <strong>2 Na(l)</strong> (sódio metálico!)<br>
        <small>Como NÃO há água, o Na⁺ é obrigado a receber elétrons da fonte e vira sódio metálico puro.</small>
      `;
    } else {
      badge.textContent = 'Eletrólise AQUOSA — NaCl(aq) (Água compete na descarga!)';
      exp.innerHTML = `
        <strong>Ânodo (+) — Oxidação:</strong> 2 Cl⁻(aq) → <strong>Cl₂(g)</strong> + 2 e⁻ (Cl⁻ vence OH⁻!)<br>
        <strong>Cátodo (−) — Redução:</strong> 2 H₂O + 2 e⁻ → <strong>H₂(g)</strong> + 2 OH⁻(aq) (Água vence Na⁺!)<br>
        <strong>Global:</strong> 2 H₂O + 2 Cl⁻ → Cl₂(g) + H₂(g) + 2 OH⁻ (sobra <strong>NaOH</strong> na solução!).
      `;
    }
  }

  function updateFaradayUI(container) {
    const m = FARADAY_METALS[state.metal];
    const Q = state.currentA * state.timeS;
    const F = Q / 96500;
    const molsMetal = F / m.n;
    const massG = molsMetal * m.mm;

    container.querySelector('#far-i-val').textContent = `${state.currentA} A`;
    container.querySelector('#far-t-val').textContent = `${state.timeS.toLocaleString('pt-BR')} s`;
    container.querySelector('#far-q-val').textContent = `${Math.round(Q).toLocaleString('pt-BR')} C (${F.toFixed(2)} F)`;
    container.querySelector('#far-m-val').textContent = `${massG.toFixed(2).replace('.', ',')} g de ${m.sym}`;
    container.querySelector('#far-badge').textContent = `Eletrodeposição de ${m.sym} (${m.ion} + ${m.n}e⁻ → ${m.sym})`;

    container.querySelector('#far-steps').innerHTML = `
      1) Q = i · t = ${state.currentA} × ${state.timeS} = <strong>${Math.round(Q)} C</strong><br>
      2) Mols de e⁻ = ${Math.round(Q)} / 96.500 = <strong>${F.toFixed(3)} F</strong><br>
      3) Semirreação (${m.n} e⁻/mol): mols de ${m.sym} = ${F.toFixed(3)} / ${m.n} = <strong>${molsMetal.toFixed(3)} mol</strong><br>
      4) Massa = ${molsMetal.toFixed(3)} × ${m.mm} g/mol = <strong>${massG.toFixed(2)} g</strong><br>
      <span style="color:var(--accent-lig);font-family:var(--font-sans);">${m.desc}</span>
    `;
  }

  function updateCorrosaoUI(container) {
    const s = SACRIFICE_METALS[state.sacKey];
    const st = container.querySelector('#cor-status');
    const an = container.querySelector('#cor-anode');
    container.querySelector('#cor-explain').innerHTML = s.explain;

    if (s.ok === true) {
      st.textContent = 'PROTEGIDA (Cátodo ✓)'; st.style.color = 'var(--accent-success)';
      an.textContent = `${state.sacKey} (Sacrifica-se)`; an.style.color = 'var(--accent-ele)';
    } else if (s.ok === 'worse') {
      st.textContent = 'CORROSÃO ACELERADA!'; st.style.color = 'var(--accent-danger)';
      an.textContent = 'Ferro da Tubulação!'; an.style.color = 'var(--accent-danger)';
    } else {
      st.textContent = 'Enferrujando lentamente'; st.style.color = 'var(--accent-ele)';
      an.textContent = 'Ferro (micro-pilhas)'; an.style.color = 'var(--accent-danger)';
    }
  }

  function drawCellScene() {
    const W = cellCanvas.width, H = cellCanvas.height;
    const c = cellCtx;
    c.clearRect(0, 0, W, H);

    // Tank
    const tx = 140, ty = 155, tw = 440, th = 210;
    c.fillStyle = state.cellMode === 'ignea' ? 'rgba(245, 158, 11, 0.22)' : 'rgba(56, 189, 248, 0.22)';
    c.fillRect(tx + 4, ty + 32, tw - 8, th - 36);
    c.strokeStyle = 'rgba(203,213,225,0.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty + th); c.lineTo(tx + tw, ty + th); c.lineTo(tx + tw, ty); c.stroke();

    // Anode (+) left, Cathode (-) right
    const ax = 210, cx = 482, ew = 28, eh = 185;
    c.fillStyle = '#334155'; c.fillRect(ax, ty - 16, ew, eh);
    c.strokeStyle = '#f43f5e'; c.lineWidth = 2; c.strokeRect(ax, ty - 16, ew, eh);
    c.fillStyle = '#94a3b8'; c.fillRect(cx, ty - 16, ew, eh);
    c.strokeStyle = '#38bdf8'; c.strokeRect(cx, ty - 16, ew, eh);

    // Plus / Minus signs inside electrodes
    c.fillStyle = '#fda4af'; c.font = '800 14px JetBrains Mono, monospace'; c.textAlign = 'center';
    for (let i = 0; i < 4; i++) c.fillText('+', ax + ew / 2, ty + 45 + i * 32);
    c.fillStyle = '#7dd3fc';
    for (let i = 0; i < 4; i++) c.fillText('−', cx + ew / 2, ty + 45 + i * 32);

    // Wires to DC Power Source
    c.strokeStyle = '#94a3b8'; c.lineWidth = 4;
    c.beginPath();
    c.moveTo(ax + ew / 2, ty - 16); c.lineTo(ax + ew / 2, 62);
    c.lineTo(cx + ew / 2, 62); c.lineTo(cx + ew / 2, ty - 16);
    c.stroke();

    // DC Source Box
    c.fillStyle = '#0f172a';
    c.strokeStyle = state.powerOn ? '#f59e0b' : '#475569';
    c.lineWidth = 3;
    c.beginPath(); c.roundRect(W / 2 - 64, 38, 128, 48, 10); c.fill(); c.stroke();
    c.fillStyle = state.powerOn ? '#fbbf24' : '#64748b';
    c.font = '800 12px Inter, sans-serif';
    c.fillText('FONTE C.C.', W / 2, 57);
    c.font = '700 11px JetBrains Mono, monospace';
    c.fillText(state.powerOn ? '(+) ←──  ──► (−)' : 'DESLIGADA', W / 2, 74);

    // Pole Labels
    c.fillStyle = '#fda4af'; c.font = '800 12px Inter, sans-serif';
    c.fillText('ÂNODO (+) • Oxidação', ax + ew / 2, ty - 30);
    c.fillStyle = '#7dd3fc';
    c.fillText('CÁTODO (−) • Redução', cx + ew / 2, ty - 30);

    if (state.powerOn) {
      // Electrons forced from Anode (+) -> Source -> Cathode (-)
      for (let i = 0; i < 6; i++) {
        const p = (state.t * 0.5 + i / 6) % 1;
        const ex = (ax + ew / 2) + p * ((cx + ew / 2) - (ax + ew / 2));
        if (Math.abs(ex - W / 2) < 66) continue;
        c.beginPath(); c.arc(ex, 62, 5, 0, Math.PI * 2);
        c.fillStyle = '#38bdf8'; c.fill();
      }

      // Ions migrating! Cl- goes left (+), Na+ goes right (-)
      for (let i = 0; i < 3; i++) {
        const p = (state.t * 0.4 + i / 3) % 1;
        const clX = 430 - p * 175;
        const clY = 225 + i * 42;
        c.beginPath(); c.arc(clX, clY, 13, 0, Math.PI * 2);
        c.fillStyle = '#10b981'; c.fill();
        c.fillStyle = '#090e1a'; c.font = '800 10px JetBrains Mono, monospace'; c.textBaseline = 'middle';
        c.fillText('Cl⁻', clX, clY);

        const naX = 290 + p * 175;
        const naY = 245 + i * 38;
        c.beginPath(); c.arc(naX, naY, 13, 0, Math.PI * 2);
        c.fillStyle = '#f59e0b'; c.fill();
        c.fillStyle = '#090e1a';
        c.fillText('Na⁺', naX, naY);
      }

      // Bubbles & deposits
      state.bubbles.forEach(b => {
        b.y -= b.spd;
        if (b.y < ty + 34) b.y = ty + th - 15;
        if (b.side === 'L') {
          // Cl2(g) bubbles on Anode (+) always!
          c.beginPath(); c.arc(ax + ew + 8 + b.dx * 0.4, b.y, b.r, 0, Math.PI * 2);
          c.fillStyle = 'rgba(74, 222, 128, 0.75)'; c.fill();
        } else if (state.cellMode === 'aquosa') {
          // H2(g) bubbles on Cathode (-) in aqueous mode!
          c.beginPath(); c.arc(cx - 8 + b.dx * 0.4, b.y, b.r, 0, Math.PI * 2);
          c.fillStyle = 'rgba(226, 232, 240, 0.85)'; c.fill();
        }
      });

      // Product callouts
      c.textBaseline = 'alphabetic';
      c.fillStyle = '#4ade80'; c.font = '800 12px JetBrains Mono, monospace';
      c.fillText('↑ Cl₂(g)', ax + ew + 26, ty + 20);

      if (state.cellMode === 'ignea') {
        // Metallic Na deposit glowing on cathode
        c.fillStyle = '#e2e8f0';
        for (let i = 0; i < 6; i++) {
          c.beginPath(); c.arc(cx - 4, ty + 55 + i * 20, 6, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#fbbf24';
        c.fillText('Depósito: Na(l)', cx - 10, ty + th + 22);
      } else {
        c.fillStyle = '#f8fafc';
        c.fillText('↑ H₂(g)', cx - 22, ty + 20);
        c.fillStyle = '#38bdf8';
        c.fillText('Solução básica: NaOH(aq) (OH⁻ sobra)', W / 2, ty + th + 22);
      }
    }
  }

  function drawFaradayScene() {
    const W = farCanvas.width, H = farCanvas.height;
    const c = farCtx;
    c.clearRect(0, 0, W, H);

    const m = FARADAY_METALS[state.metal];
    const Q = state.currentA * state.timeS;
    const massG = (Q / 96500 / m.n) * m.mm;
    const thickness = Math.min(22, 2 + massG * 0.45);

    // Bath
    const bx = 170, by = 145, bw = 380, bh = 215;
    c.fillStyle = 'rgba(56,189,248,0.18)';
    c.fillRect(bx + 4, by + 35, bw - 8, bh - 39);
    c.strokeStyle = 'rgba(203,213,225,0.65)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();

    // Anode bar (source metal) left
    c.fillStyle = m.color; c.fillRect(230, by - 12, 28, 175);
    c.fillStyle = '#fda4af'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText(`Ânodo (+) ${m.sym}`, 244, by - 24);

    // Cathode target piece (ring/chip) right with plated thickness!
    const rx = 465, ry = 258, rad = 36;
    c.strokeStyle = '#94a3b8'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(rx, by - 12); c.lineTo(rx, ry - rad); c.stroke();
    // Base ring
    c.beginPath(); c.arc(rx, ry, rad, 0, Math.PI * 2);
    c.lineWidth = 8; c.strokeStyle = '#475569'; c.stroke();
    // Deposited layer!
    c.beginPath(); c.arc(rx, ry, rad, 0, Math.PI * 2);
    c.lineWidth = thickness; c.strokeStyle = m.color; c.stroke();

    c.fillStyle = '#7dd3fc'; c.font = '800 12px Inter, sans-serif';
    c.fillText(`Cátodo (−) Peça`, rx, by - 24);

    // Top wire + Ammeter
    c.strokeStyle = '#94a3b8'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(244, by - 12); c.lineTo(244, 62); c.lineTo(rx, 62); c.lineTo(rx, by - 12); c.stroke();

    c.fillStyle = '#0f172a'; c.strokeStyle = '#f59e0b'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(W / 2 - 58, 40, 116, 44, 10); c.fill(); c.stroke();
    c.fillStyle = '#fbbf24'; c.font = '800 14px JetBrains Mono, monospace';
    c.fillText(`i = ${state.currentA} A`, W / 2, 67);

    // Flowing ions proportional to current speed
    const spd = 0.25 + state.currentA * 0.05;
    for (let i = 0; i < 4; i++) {
      const p = (state.t * spd + i / 4) % 1;
      const ix = 266 + p * 155;
      const iy = 225 + i * 24;
      c.beginPath(); c.arc(ix, iy, 12, 0, Math.PI * 2);
      c.fillStyle = m.color; c.fill();
      c.fillStyle = '#090e1a'; c.font = '800 9px JetBrains Mono, monospace'; c.textBaseline = 'middle';
      c.fillText(m.ion, ix, iy);
    }
    c.textBaseline = 'alphabetic';

    c.fillStyle = '#86efac'; c.font = '800 14px JetBrains Mono, monospace';
    c.fillText(`Depósito calculado: ${massG.toFixed(2)} g de ${m.sym}`, W / 2, H - 15);
  }

  function drawCorrosaoScene() {
    const W = corCanvas.width, H = corCanvas.height;
    const c = corCtx;
    c.clearRect(0, 0, W, H);

    const s = SACRIFICE_METALS[state.sacKey];

    // Sky & Soil layers (Slide 33 layout!)
    c.fillStyle = 'rgba(56,189,248,0.12)'; c.fillRect(0, 0, W, 92);
    c.fillStyle = 'rgba(120, 82, 48, 0.26)'; c.fillRect(0, 92, W, H - 92);
    c.strokeStyle = '#10b981'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, 92); c.lineTo(W, 92); c.stroke();
    c.fillStyle = '#86efac'; c.font = '700 11px Inter, sans-serif'; c.textAlign = 'left';
    c.fillText('NÍVEL DO SOLO', 16, 84);

    // Buried Steel/Iron Pipe on right
    const px = 500, py = 245, pr = 64;
    const pipeRusting = s.ok !== true;
    c.beginPath(); c.arc(px, py, pr, 0, Math.PI * 2);
    c.lineWidth = 18;
    c.strokeStyle = s.ok === 'worse' ? '#dc2626' : (pipeRusting ? '#b45309' : '#94a3b8');
    c.stroke();

    // Rust spots if not protected
    if (pipeRusting) {
      const rustCount = s.ok === 'worse' ? 14 : 7;
      for (let i = 0; i < rustCount; i++) {
        const a = i * (Math.PI * 2 / rustCount) + Math.sin(state.t) * 0.05;
        c.beginPath();
        c.arc(px + Math.cos(a) * pr, py + Math.sin(a) * pr, s.ok === 'worse' ? 9 : 6, 0, Math.PI * 2);
        c.fillStyle = 'rgba(234, 88, 12, 0.85)'; c.fill();
      }
    }

    c.fillStyle = '#f8fafc'; c.font = '800 13px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('TUBULAÇÃO', px, py - 5);
    c.fillText('DE FERRO', px, py + 12);
    c.fillStyle = '#cbd5e1'; c.font = '700 11px JetBrains Mono, monospace';
    c.fillText('E° = −0,44 V', px, py + 30);

    if (state.sacKey !== 'none') {
      // Conductive backfill + Sacrificial Anode block on left
      const bx = 145, by = 185, bw = 42, bh = 125;
      c.fillStyle = 'rgba(148,163,184,0.16)';
      c.strokeStyle = 'rgba(148,163,184,0.4)'; c.setLineDash([4, 4]);
      c.strokeRect(bx - 18, by - 14, bw + 36, bh + 28); c.setLineDash([]);

      // Metal block (corrodes when protecting!)
      const shrink = s.ok === true ? Math.abs(Math.sin(state.t * 0.7)) * 6 : 0;
      c.fillStyle = s.color;
      c.fillRect(bx + shrink / 2, by, bw - shrink, bh);
      c.fillStyle = '#090e1a'; c.font = '800 14px JetBrains Mono, monospace';
      c.fillText(state.sacKey, bx + bw / 2, by + bh / 2);

      c.fillStyle = '#e2e8f0'; c.font = '700 12px Inter, sans-serif';
      c.fillText(`Bloco de ${state.sacKey} (${s.E >= 0 ? '+' : ''}${s.E.toFixed(2)} V)`, bx + bw / 2, by + bh + 34);

      // Copper connecting wire
      c.strokeStyle = '#f59e0b'; c.lineWidth = 4;
      c.beginPath();
      c.moveTo(bx + bw / 2, by); c.lineTo(bx + bw / 2, 128);
      c.lineTo(px, 128); c.lineTo(px, py - pr - 8);
      c.stroke();

      // Electron flow along copper wire!
      const toPipe = s.ok === true;
      for (let i = 0; i < 6; i++) {
        const p = (state.t * 0.45 + i / 6) % 1;
        const ex = toPipe ? (bx + bw / 2 + p * (px - (bx + bw / 2))) : (px - p * (px - (bx + bw / 2)));
        c.beginPath(); c.arc(ex, 128, 5.5, 0, Math.PI * 2);
        c.fillStyle = toPipe ? '#38bdf8' : '#f43f5e'; c.fill();
      }
      c.fillStyle = toPipe ? '#7dd3fc' : '#fda4af';
      c.font = '800 12px Inter, sans-serif';
      c.fillText(toPipe ? 'e⁻ protegendo o Ferro ──────►' : '◄────── e⁻ FUGINDO do Ferro (oxida rápido!)', 330, 118);

      // Ionic current arrows through soil
      c.strokeStyle = 'rgba(250,204,21,0.45)'; c.lineWidth = 2;
      for (let row = 0; row < 3; row++) {
        const y = 215 + row * 30;
        c.beginPath(); c.moveTo(220, y); c.lineTo(410, y); c.stroke();
      }
      c.fillStyle = '#fde047'; c.font = '600 11px Inter, sans-serif';
      c.fillText('Fluxo iônico pelo solo úmido (eletrólito)', 315, 305);
    }
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (state.tab === 'cell' && cellCtx) drawCellScene();
    if (state.tab === 'faraday' && farCtx) drawFaradayScene();
    if (state.tab === 'corrosao' && corCtx) drawCorrosaoScene();
    state.rafId = requestAnimationFrame(loop);
  }

  return {
    mount(container, initialSub) {
      if (initialSub && ['cell', 'faraday', 'corrosao'].includes(initialSub)) {
        state.tab = initialSub;
      } else {
        state.tab = 'cell';
      }
      renderUI(container);
      // Sync visible subtab
      container.querySelectorAll('[data-etab]').forEach(b => b.classList.toggle('active', b.dataset.etab === state.tab));
      container.querySelector('#el-cell-pane').style.display = state.tab === 'cell' ? 'grid' : 'none';
      container.querySelector('#el-faraday-pane').style.display = state.tab === 'faraday' ? 'grid' : 'none';
      container.querySelector('#el-corrosao-pane').style.display = state.tab === 'corrosao' ? 'grid' : 'none';
      state.active = true;
      loop();
    },
    unmount() {
      state.active = false;
      if (state.rafId) cancelAnimationFrame(state.rafId);
    }
  };
})();
