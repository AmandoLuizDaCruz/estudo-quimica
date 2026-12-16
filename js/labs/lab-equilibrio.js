window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.equilibrio = (function () {
  const EQUATIONS = [
    {
      id: 'fe', title: 'Formação da Hematita (Slide 5)', hint: 'MACHO: acerte Fe primeiro (2 no Fe₂O₃), depois O (MMC de 2 e 3 = 6 → 3 O₂ e 2 Fe₂O₃ → 4 Fe)!',
      reactants: [{ f: 'Fe', atoms: { Fe: 1 }, color: '#94a3b8' }, { f: 'O₂', atoms: { O: 2 }, color: '#f43f5e' }],
      products:  [{ f: 'Fe₂O₃', atoms: { Fe: 2, O: 3 }, color: '#ea580c' }],
      solution: [4, 3, 2]
    },
    {
      id: 'al', title: 'Síntese do AlCl₃ (Slide 10)', hint: 'Cl tem 2 na esquerda e 3 na direita → use 3 Cl₂ e 2 AlCl₃ (6 Cl de cada lado), depois 2 Al!',
      reactants: [{ f: 'Al', atoms: { Al: 1 }, color: '#cbd5e1' }, { f: 'Cl₂', atoms: { Cl: 2 }, color: '#10b981' }],
      products:  [{ f: 'AlCl₃', atoms: { Al: 1, Cl: 3 }, color: '#38bdf8' }],
      solution: [2, 3, 2]
    },
    {
      id: 'propano', title: 'Combustão do Propano (Slide 5)', hint: 'MACHO (C→H→O): 3 C → 3 CO₂; 8 H → 4 H₂O; conte os O na direita = 6 + 4 = 10 → 5 O₂!',
      reactants: [{ f: 'C₃H₈', atoms: { C: 3, H: 8 }, color: '#a78bfa' }, { f: 'O₂', atoms: { O: 2 }, color: '#f43f5e' }],
      products:  [{ f: 'CO₂', atoms: { C: 1, O: 2 }, color: '#64748b' }, { f: 'H₂O', atoms: { H: 2, O: 1 }, color: '#38bdf8' }],
      solution: [1, 5, 3, 4]
    },
    {
      id: 'bauxita', title: 'Eletrólise da Bauxita (Slide 11)', hint: 'O tem 3 em Al₂O₃ e 2 em CO₂ → use 2 Al₂O₃ e 3 CO₂ (6 O), depois 3 C e 4 Al!',
      reactants: [{ f: 'Al₂O₃', atoms: { Al: 2, O: 3 }, color: '#f59e0b' }, { f: 'C', atoms: { C: 1 }, color: '#64748b' }],
      products:  [{ f: 'CO₂', atoms: { C: 1, O: 2 }, color: '#94a3b8' }, { f: 'Al', atoms: { Al: 1 }, color: '#38bdf8' }],
      solution: [2, 3, 3, 4]
    },
    {
      id: 'fosfato', title: 'Ácido Fosfórico + CaO (Slide 10)', hint: 'MACHO: 3 Ca em Ca₃(PO₄)₂ → 3 CaO; 2 P → 2 H₃PO₄; sobram 6 H → 3 H₂O!',
      reactants: [{ f: 'H₃PO₄', atoms: { H: 3, P: 1, O: 4 }, color: '#a78bfa' }, { f: 'CaO', atoms: { Ca: 1, O: 1 }, color: '#f59e0b' }],
      products:  [{ f: 'Ca₃(PO₄)₂', atoms: { Ca: 3, P: 2, O: 8 }, color: '#10b981' }, { f: 'H₂O', atoms: { H: 2, O: 1 }, color: '#38bdf8' }],
      solution: [2, 3, 1, 3]
    }
  ];

  let state = {
    tab: 'balanca', // 'balanca' | 'limitante'
    eqIdx: 0,
    coefs: [1, 1, 1],
    tilt: 0,
    // Limitante: 2 H2 + O2 -> 2 H2O
    molsA: 6,
    molsB: 4,
    yieldPct: 80,
    t: 0,
    active: false,
    rafId: null
  };

  let balCanvas, balCtx, limCanvas, limCtx, hostEl;

  function getCounts(eq, coefs) {
    const left = {}, right = {};
    let idx = 0;
    eq.reactants.forEach(sp => {
      const c = coefs[idx++] || 1;
      Object.entries(sp.atoms).forEach(([el, n]) => { left[el] = (left[el] || 0) + n * c; });
    });
    eq.products.forEach(sp => {
      const c = coefs[idx++] || 1;
      Object.entries(sp.atoms).forEach(([el, n]) => { right[el] = (right[el] || 0) + n * c; });
    });
    const elems = Object.keys(left);
    const balanced = elems.every(el => left[el] === right[el]);
    const totalL = Object.values(left).reduce((a, b) => a + b, 0);
    const totalR = Object.values(right).reduce((a, b) => a + b, 0);
    return { left, right, elems, balanced, totalL, totalR };
  }

  function renderUI(container) {
    hostEl = container;
    container.innerHTML = `
      <div class="tab-bar" style="margin-bottom:16px;">
        <button class="tab-btn active est" data-qtab="balanca">⚖️ Balança de Equilíbrio (Balanceamento Lavoisier)</button>
        <button class="tab-btn est" data-qtab="limitante">🧪 Reagente Limitante, Excesso & Rendimento</button>
      </div>

      <div id="eq-balanca-pane">
        <div class="card" style="margin-bottom:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
            <div class="preset-pills" id="bal-eq-pills">
              ${EQUATIONS.map((eq, i) => `<button class="preset-btn ${i === state.eqIdx ? 'active' : ''}" data-eqidx="${i}">${eq.title.split('(')[0].trim()}</button>`).join('')}
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-sm" id="btn-bal-hint">💡 Dica MACHO</button>
              <button class="btn btn-sm btn-emerald" id="btn-bal-solve">✨ Auto-Equilibrar</button>
            </div>
          </div>

          <div class="bal-eq-row" id="bal-eq-controls"></div>

          <div class="lab-grid">
            <div class="canvas-stage">
              <div class="canvas-overlay-badge" id="bal-badge">Ajuste os coeficientes até nivelar a balança!</div>
              <canvas id="canvas-balanca" width="720" height="350"></canvas>
            </div>
            <div class="lab-controls">
              <div class="readout-box">
                <div class="readout-label">Status de Lavoisier</div>
                <div class="readout-val" id="bal-status" style="color:var(--accent-ele);">Desbalanceada</div>
              </div>
              <div id="bal-table-wrap"></div>
              <div class="lab-explain" id="bal-hint-box" style="display:none;"></div>
            </div>
          </div>
        </div>
      </div>

      <div id="eq-limitante-pane" class="lab-grid" style="display:none;">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge">Síntese da Água: 2 H₂ + 1 O₂ → 2 H₂O</div>
          <canvas id="canvas-limitante" width="720" height="390"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label><span>Mols de H₂ (Reagente A)</span><span class="chem" id="lim-a-val">6 mols</span></label>
            <input type="range" id="lim-a-sl" min="1" max="12" value="6">
          </div>
          <div class="control-group">
            <label><span>Mols de O₂ (Reagente B)</span><span class="chem" id="lim-b-val">4 mols</span></label>
            <input type="range" id="lim-b-sl" min="1" max="10" value="4">
          </div>
          <div class="control-group">
            <label><span>Rendimento Real (η %)</span><span class="chem" id="lim-y-val">80%</span></label>
            <input type="range" id="lim-y-sl" min="20" max="100" step="5" value="80">
          </div>
          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Reagente Limitante</div>
              <div class="readout-val" id="lim-who" style="color:var(--accent-danger);">H₂ (acaba 1º!)</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Excesso que Sobra</div>
              <div class="readout-val" id="lim-exc" style="color:var(--accent-ele);">1 mol de O₂</div>
            </div>
          </div>
          <div class="readout-box">
            <div class="readout-label">H₂O Formada (Teórico vs Real)</div>
            <div class="readout-val" id="lim-prod" style="font-size:.9rem;color:var(--accent-success);"></div>
          </div>
          <div class="lab-explain" id="lim-explain"></div>
        </div>
      </div>
    `;

    balCanvas = container.querySelector('#canvas-balanca'); balCtx = balCanvas.getContext('2d');
    limCanvas = container.querySelector('#canvas-limitante'); limCtx = limCanvas.getContext('2d');

    loadEquation(state.eqIdx);
    bindEvents(container);
    updateLimitante();
  }

  function loadEquation(idx) {
    state.eqIdx = idx;
    const eq = EQUATIONS[idx];
    state.coefs = Array(eq.reactants.length + eq.products.length).fill(1);
    const hintBox = hostEl.querySelector('#bal-hint-box');
    hintBox.style.display = 'none';
    hintBox.textContent = eq.hint;
    renderEqControls();
    updateBalanceReadout();
  }

  function renderEqControls() {
    const eq = EQUATIONS[state.eqIdx];
    const row = hostEl.querySelector('#bal-eq-controls');
    let html = '';
    let idx = 0;

    eq.reactants.forEach((sp, i) => {
      const ci = idx++;
      if (i > 0) html += `<span style="color:var(--text-muted);">+</span>`;
      html += `
        <span style="display:inline-flex;align-items:center;">
          <span class="coef-stepper">
            <button data-cidx="${ci}" data-delta="-1">−</button>
            <span id="cval-${ci}">${state.coefs[ci]}</span>
            <button data-cidx="${ci}" data-delta="1">+</button>
          </span>
          <span style="color:${sp.color};">${sp.f}</span>
        </span>
      `;
    });

    html += `<span style="color:var(--accent-est);font-size:1.3rem;margin:0 4px;">→</span>`;

    eq.products.forEach((sp, i) => {
      const ci = idx++;
      if (i > 0) html += `<span style="color:var(--text-muted);">+</span>`;
      html += `
        <span style="display:inline-flex;align-items:center;">
          <span class="coef-stepper">
            <button data-cidx="${ci}" data-delta="-1">−</button>
            <span id="cval-${ci}">${state.coefs[ci]}</span>
            <button data-cidx="${ci}" data-delta="1">+</button>
          </span>
          <span style="color:${sp.color};">${sp.f}</span>
        </span>
      `;
    });

    row.innerHTML = html;
    row.querySelectorAll('[data-cidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ci = Number(btn.dataset.cidx);
        const delta = Number(btn.dataset.delta);
        state.coefs[ci] = Math.max(1, Math.min(12, state.coefs[ci] + delta));
        hostEl.querySelector(`#cval-${ci}`).textContent = state.coefs[ci];
        updateBalanceReadout();
      });
    });
  }

  function updateBalanceReadout() {
    const eq = EQUATIONS[state.eqIdx];
    const res = getCounts(eq, state.coefs);
    const st = hostEl.querySelector('#bal-status');
    const badge = hostEl.querySelector('#bal-badge');

    if (res.balanced) {
      st.textContent = '⚖️ EQUILIBRADA! (Lavoisier ✓)';
      st.style.color = 'var(--accent-success)';
      badge.textContent = `✓ ${eq.title} — Equilíbrio de átomos atingido!`;
    } else {
      st.textContent = 'Desequilibrada — ajuste os coeficientes';
      st.style.color = 'var(--accent-ele)';
      badge.textContent = `${eq.title} — Iguale os dois pratos!`;
    }

    const rows = res.elems.map(el => {
      const ok = res.left[el] === res.right[el];
      return `<tr>
        <td><strong>${el}</strong></td>
        <td style="text-align:center;font-family:var(--font-mono);">${res.left[el]}</td>
        <td style="text-align:center;">${ok ? '<span style="color:var(--accent-success);">= ✓</span>' : '<span style="color:var(--accent-danger);">≠</span>'}</td>
        <td style="text-align:center;font-family:var(--font-mono);">${res.right[el]}</td>
      </tr>`;
    }).join('');

    hostEl.querySelector('#bal-table-wrap').innerHTML = `
      <table class="chem-table">
        <thead><tr><th>Átomo</th><th style="text-align:center;">Reagentes</th><th></th><th style="text-align:center;">Produtos</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  function updateLimitante() {
    const a = state.molsA; // H2 (coef 2)
    const b = state.molsB; // O2 (coef 1)
    const y = state.yieldPct;

    hostEl.querySelector('#lim-a-val').textContent = `${a} mols`;
    hostEl.querySelector('#lim-b-val').textContent = `${b} mols`;
    hostEl.querySelector('#lim-y-val').textContent = `${y}%`;

    const ratioA = a / 2;
    const ratioB = b / 1;
    const cycles = Math.min(ratioA, ratioB); // each cycle: 2 H2 + 1 O2 -> 2 H2O
    const theoH2O = cycles * 2;
    const realH2O = theoH2O * (y / 100);
    const excessA = +(a - cycles * 2).toFixed(1);
    const excessB = +(b - cycles * 1).toFixed(1);

    const who = hostEl.querySelector('#lim-who');
    const exc = hostEl.querySelector('#lim-exc');
    if (ratioA < ratioB) {
      who.textContent = 'H₂ (acaba 1º!)'; who.style.color = 'var(--accent-danger)';
      exc.textContent = `${excessB} mol de O₂`;
    } else if (ratioB < ratioA) {
      who.textContent = 'O₂ (acaba 1º!)'; who.style.color = 'var(--accent-danger)';
      exc.textContent = `${excessA} mol de H₂`;
    } else {
      who.textContent = 'Proporção Exata!'; who.style.color = 'var(--accent-success)';
      exc.textContent = 'Zero excesso';
    }

    hostEl.querySelector('#lim-prod').textContent = `Teórico: ${theoH2O.toFixed(1)} mol (${(theoH2O * 18).toFixed(0)} g)  |  Real (${y}%): ${realH2O.toFixed(2)} mol (${(realH2O * 18).toFixed(1)} g)`;
    hostEl.querySelector('#lim-explain').innerHTML = `
      <strong>Macete da divisão pelo coeficiente:</strong><br>
      H₂: ${a} ÷ 2 = <strong>${ratioA.toFixed(1)}</strong> &nbsp;|&nbsp; O₂: ${b} ÷ 1 = <strong>${ratioB.toFixed(1)}</strong>.<br>
      O menor número (${cycles.toFixed(1)}) limita a reação! Com rendimento de ${y}%, obtemos ${realH2O.toFixed(2)} mols reais de H₂O.
    `;
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-qtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-qtab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.tab = btn.dataset.qtab;
        container.querySelector('#eq-balanca-pane').style.display = state.tab === 'balanca' ? 'block' : 'none';
        container.querySelector('#eq-limitante-pane').style.display = state.tab === 'limitante' ? 'grid' : 'none';
      });
    });

    container.querySelectorAll('[data-eqidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-eqidx]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        loadEquation(Number(btn.dataset.eqidx));
      });
    });

    container.querySelector('#btn-bal-hint').addEventListener('click', () => {
      const box = container.querySelector('#bal-hint-box');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    container.querySelector('#btn-bal-solve').addEventListener('click', () => {
      state.coefs = [...EQUATIONS[state.eqIdx].solution];
      renderEqControls();
      updateBalanceReadout();
    });

    const slA = container.querySelector('#lim-a-sl');
    const slB = container.querySelector('#lim-b-sl');
    const slY = container.querySelector('#lim-y-sl');
    const syncLim = () => {
      state.molsA = Number(slA.value);
      state.molsB = Number(slB.value);
      state.yieldPct = Number(slY.value);
      updateLimitante();
    };
    slA.addEventListener('input', syncLim);
    slB.addEventListener('input', syncLim);
    slY.addEventListener('input', syncLim);
  }

  function drawBalanca() {
    const W = balCanvas.width, H = balCanvas.height;
    const c = balCtx;
    c.clearRect(0, 0, W, H);

    const eq = EQUATIONS[state.eqIdx];
    const res = getCounts(eq, state.coefs);

    // Target tilt angle based on total atoms difference (or slight tilt if total equal but individual wrong)
    let targetTilt = 0;
    if (!res.balanced) {
      const diff = res.totalR - res.totalL;
      targetTilt = diff === 0 ? 0.08 : Math.max(-0.24, Math.min(0.24, diff * 0.032));
    }
    state.tilt += (targetTilt - state.tilt) * 0.1;

    const pivotX = W / 2, pivotY = 238;
    const armLen = 195;

    // Stand base & pillar
    c.fillStyle = '#334155';
    c.beginPath(); c.moveTo(pivotX - 55, H - 22); c.lineTo(pivotX + 55, H - 22); c.lineTo(pivotX + 12, pivotY); c.lineTo(pivotX - 12, pivotY); c.closePath(); c.fill();

    // Rotating beam
    const lx = pivotX - Math.cos(state.tilt) * armLen;
    const ly = pivotY - Math.sin(state.tilt) * armLen;
    const rx = pivotX + Math.cos(state.tilt) * armLen;
    const ry = pivotY + Math.sin(state.tilt) * armLen;

    c.strokeStyle = res.balanced ? '#22c55e' : '#94a3b8';
    c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(lx, ly); c.lineTo(rx, ry); c.stroke();

    // Pivot circle
    c.beginPath(); c.arc(pivotX, pivotY, 12, 0, Math.PI * 2);
    c.fillStyle = res.balanced ? '#22c55e' : '#f59e0b'; c.fill();

    // Left Pan (Reactants) & Right Pan (Products)
    const drawPan = (px, py, label, atomMap) => {
      // Pan plate
      c.fillStyle = '#475569';
      c.fillRect(px - 88, py - 4, 176, 8);
      c.fillStyle = '#cbd5e1'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText(label, px, py + 22);

      // Draw atom spheres stacked cleanly on pan
      const colors = { Fe: '#94a3b8', O: '#f43f5e', Al: '#38bdf8', Cl: '#10b981', C: '#a78bfa', H: '#e2e8f0', P: '#c084fc', Ca: '#f59e0b' };
      const allAtoms = [];
      Object.entries(atomMap).forEach(([el, count]) => {
        for (let i = 0; i < Math.min(count, 24); i++) allAtoms.push({ el, col: colors[el] || '#38bdf8' });
      });

      const cols = 8;
      allAtoms.forEach((a, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const ax = px - 68 + col * 19.5;
        const ay = py - 15 - row * 19;
        c.beginPath(); c.arc(ax, ay, 8.5, 0, Math.PI * 2);
        c.fillStyle = a.col; c.fill();
        c.fillStyle = '#090e1a'; c.font = '800 8px sans-serif'; c.textBaseline = 'middle';
        c.fillText(a.el, ax, ay);
      });
      c.textBaseline = 'alphabetic';
    };

    drawPan(lx, ly, `REAGENTES (${res.totalL} átomos)`, res.left);
    drawPan(rx, ry, `PRODUTOS (${res.totalR} átomos)`, res.right);

    if (res.balanced) {
      c.fillStyle = '#4ade80'; c.font = '800 16px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('✓ BALANÇA NIVELADA — MASSA CONSERVADA!', W / 2, 54);
    }
  }

  function drawLimitante() {
    const W = limCanvas.width, H = limCanvas.height;
    const c = limCtx;
    c.clearRect(0, 0, W, H);

    const a = state.molsA;
    const b = state.molsB;
    const cycles = Math.min(a / 2, b);
    const fullCycles = Math.floor(cycles);
    const waterMols = Math.floor(cycles * 2);
    const leftH2 = Math.max(0, a - waterMols);
    const leftO2 = Math.max(0, b - fullCycles);

    // Titles for 3 columns: Inputs -> Formed H2O -> Excess
    c.fillStyle = '#94a3b8'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('REAGENTES INICIAIS', 140, 48);
    c.fillText(`PRODUTO FORMADO (${(cycles * 2).toFixed(1)} H₂O)`, 425, 48);
    c.fillText('SOBRA (EXCESSO)', 630, 48);

    // Dividers
    c.strokeStyle = 'rgba(148,163,184,0.2)'; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(275, 40); c.lineTo(275, H - 30); c.moveTo(555, 40); c.lineTo(555, H - 30); c.stroke();
    c.setLineDash([]);

    const drawH2 = (x, y, dim) => {
      c.save(); if (dim) c.globalAlpha = 0.45;
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.arc(x - 7, y, 8, 0, Math.PI * 2); c.arc(x + 7, y, 8, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#090e1a'; c.font = '800 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('H', x - 7, y); c.fillText('H', x + 7, y);
      c.restore();
    };
    const drawO2 = (x, y, dim) => {
      c.save(); if (dim) c.globalAlpha = 0.45;
      c.fillStyle = '#f43f5e';
      c.beginPath(); c.arc(x - 9, y, 10, 0, Math.PI * 2); c.arc(x + 9, y, 10, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.font = '800 9px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('O', x - 9, y); c.fillText('O', x + 9, y);
      c.restore();
    };
    const drawH2O = (x, y, real) => {
      c.save();
      if (!real) c.globalAlpha = 0.25;
      c.fillStyle = '#f43f5e'; c.beginPath(); c.arc(x, y, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.arc(x - 12, y + 8, 7, 0, Math.PI * 2); c.arc(x + 12, y + 8, 7, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.font = '800 9px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('O', x, y);
      c.restore();
    };

    // Draw initial H2 (top-left) and O2 (bottom-left)
    for (let i = 0; i < a; i++) drawH2(55 + (i % 4) * 52, 85 + Math.floor(i / 4) * 34, false);
    for (let i = 0; i < b; i++) drawO2(60 + (i % 4) * 54, 235 + Math.floor(i / 4) * 38, false);

    // Draw formed H2O (bright = real yield, faded = lost to impurity/yield!)
    const realCount = Math.round((cycles * 2) * (state.yieldPct / 100));
    const totalDraw = Math.round(cycles * 2);
    for (let i = 0; i < totalDraw; i++) {
      const bob = Math.sin(state.t * 2 + i) * 2.5;
      drawH2O(320 + (i % 4) * 65, 95 + Math.floor(i / 4) * 52 + bob, i < realCount);
    }

    // Draw Excess molecules on right
    let ey = 100;
    for (let i = 0; i < Math.round(leftH2); i++) {
      drawH2(630, ey, false); ey += 34;
    }
    for (let i = 0; i < Math.round(leftO2); i++) {
      drawO2(630, ey, false); ey += 38;
    }
    if (Math.round(leftH2) === 0 && Math.round(leftO2) === 0) {
      c.fillStyle = '#4ade80'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('Nenhum!', 630, 180);
    }

    c.textBaseline = 'alphabetic';
    c.fillStyle = '#cbd5e1'; c.font = '600 11px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText(`Moléculas sólidas = Rendimento Real (${state.yieldPct}%) • Transparentes = Perdas industriais`, W / 2, H - 14);
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (state.tab === 'balanca' && balCtx) drawBalanca();
    if (state.tab === 'limitante' && limCtx) drawLimitante();
    state.rafId = requestAnimationFrame(loop);
  }

  return {
    mount(container, initialSub) {
      if (initialSub && ['balanca', 'limitante'].includes(initialSub)) {
        state.tab = initialSub;
      } else {
        state.tab = 'balanca';
      }
      renderUI(container);
      container.querySelectorAll('[data-qtab]').forEach(b => b.classList.toggle('active', b.dataset.qtab === state.tab));
      container.querySelector('#eq-balanca-pane').style.display = state.tab === 'balanca' ? 'block' : 'none';
      container.querySelector('#eq-limitante-pane').style.display = state.tab === 'limitante' ? 'grid' : 'none';
      state.active = true;
      loop();
    },
    unmount() {
      state.active = false;
      if (state.rafId) cancelAnimationFrame(state.rafId);
    }
  };
})();
