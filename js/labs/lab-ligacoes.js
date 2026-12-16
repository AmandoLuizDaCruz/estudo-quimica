window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.ligacoes = (function () {
  const PRESETS = {
    LiF: {
      name: 'LiF — Fluoreto de Lítio',
      type: 'ionica',
      badge: 'Ligação Iônica (Transferência 1 e⁻)',
      formula: 'Li + F → Li⁺ + F⁻',
      energy: 'Energia de rede: 1.030 kJ/mol | Born-Haber ΔH° = −594,1 kJ',
      explain: 'O Lítio (1A, 1 e⁻ de valência) transfere seu elétron para o Flúor (7A, 7 e⁻). Li⁺ fica como o Hélio (2 e⁻) e F⁻ completa 8 e⁻ (Neônio). A forte atração eletrostática organiza os íons num cristal 3D.',
      atoms: [
        { sym: 'Li', z: 3, shells: [2, 1], color: '#f59e0b', r: 30, donate: 1, chargeAfter: '+1', rAfter: 20 },
        { sym: 'F', z: 9, shells: [2, 7], color: '#38bdf8', r: 24, accept: 1, chargeAfter: '−1', rAfter: 30 }
      ]
    },
    CaCl2: {
      name: 'CaCl₂ — Cloreto de Cálcio',
      type: 'ionica-3',
      badge: 'Ligação Iônica (Transferência 2 e⁻)',
      formula: 'Ca + 2 Cl → Ca²⁺ + 2 Cl⁻',
      energy: 'Cálcio (2A) doa 1 e⁻ para cada Cloro (7A)',
      explain: 'Exemplo direto do slide 7! O Cálcio tem 2 elétrons na valência e cada Cloro precisa de apenas 1 para fechar o octeto. Por isso a fórmula é CaCl₂ (1 cátion Ca²⁺ para 2 ânions Cl⁻).',
      center: { sym: 'Ca', color: '#f59e0b', r: 32, chargeAfter: '2+', rAfter: 22 },
      sides: [
        { sym: 'Cl', color: '#10b981', r: 26, chargeAfter: '−', rAfter: 30 },
        { sym: 'Cl', color: '#10b981', r: 26, chargeAfter: '−', rAfter: 30 }
      ]
    },
    H2: {
      name: 'H₂ — Gás Hidrogênio',
      type: 'covalente',
      order: 1,
      badge: 'Covalente Simples (1 par = 1 σ)',
      formula: 'H · + · H → H—H',
      energy: 'Comprimento: 74 pm | Força: 436 kJ/mol',
      explain: 'Dois átomos de H compartilham 1 par de elétrons com spins opostos (↑↓). Os elétrons passam a maior parte do tempo entre os núcleos positivos, atraindo ambos e baixando a energia.',
      a1: { sym: 'H', color: '#38bdf8', val: 1, r: 22 },
      a2: { sym: 'H', color: '#38bdf8', val: 1, r: 22 }
    },
    O2: {
      name: 'O₂ — Gás Oxigênio',
      type: 'covalente',
      order: 2,
      badge: 'Covalente Dupla (2 pares = 1 σ + 1 π)',
      formula: ':Ö=Ö:',
      energy: 'Comprimento: 121 pm | Força: 498 kJ/mol',
      explain: 'Cada Oxigênio (6A) tem 6 elétrons de valência e precisa de 2 para completar 8. Compartilham 2 pares (dupla ligação) — mais curta e mais forte que uma ligação simples!',
      a1: { sym: 'O', color: '#f43f5e', val: 6, r: 27 },
      a2: { sym: 'O', color: '#f43f5e', val: 6, r: 27 }
    },
    N2: {
      name: 'N₂ — Gás Nitrogênio',
      type: 'covalente',
      order: 3,
      badge: 'Covalente Tripla (3 pares = 1 σ + 2 π)',
      formula: ':N≡N:',
      energy: 'Comprimento: 110 pm (1,10 Å) | Força: 945 kJ/mol',
      explain: 'Slide 27! Cada Nitrogênio (5A) precisa de 3 elétrons → compartilham 3 pares (1 σ + 2 π). Repare na distância: N–N = 1,47 Å, N=N = 1,24 Å e N≡N cai para apenas 1,10 Å!',
      a1: { sym: 'N', color: '#a78bfa', val: 5, r: 26 },
      a2: { sym: 'N', color: '#a78bfa', val: 5, r: 26 }
    },
    Cu: {
      name: 'Cu — Cobre Metálico (Mar de e⁻)',
      type: 'metalica',
      badge: 'Ligação Metálica (Elétrons Deslocalizados)',
      formula: 'Cu(s): cátions fixos + mar de elétrons livres',
      energy: 'Banda de Valência e Condução sobrepostas!',
      explain: 'Nos metais, os elétrons de valência não pertencem a nenhum átomo específico — ficam deslocalizados por todo o cristal. Clique em "Reagir / Ligar Campo" para ver a corrente fluir instantaneamente!',
      metalSym: 'Cu⁺'
    }
  };

  let state = {
    mode: 'bond', // 'bond' | 'curve'
    preset: 'LiF',
    bonded: false,
    progress: 0, // 0 -> 1 animation
    t: 0,
    distPm: 74, // for H2 curve
    rafId: null,
    active: false,
    electronsMetal: []
  };

  let canvas, ctx, curveCanvas, curveCtx;

  function initMetalElectrons() {
    state.electronsMetal = [];
    for (let i = 0; i < 34; i++) {
      state.electronsMetal.push({
        x: Math.random() * 640 + 40,
        y: Math.random() * 280 + 50,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4
      });
    }
  }

  function renderUI(container) {
    container.innerHTML = `
      <div class="tab-bar" style="margin-bottom:16px;">
        <button class="tab-btn active" data-ligmode="bond">⚡ Formação de Ligações (Iônica / Covalente / Metálica)</button>
        <button class="tab-btn" data-ligmode="curve">📈 Curva Interativa de Energia do H₂ (Slide 16)</button>
      </div>

      <div id="lig-mode-bond" class="lab-grid">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="lig-badge">Ligação Iônica</div>
          <canvas id="canvas-ligacoes" width="720" height="390"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha o Par / Substância</label>
            <div class="preset-pills" id="lig-presets">
              ${Object.keys(PRESETS).map(k => `<button class="preset-btn ${k === state.preset ? 'active' : ''}" data-preset="${k}">${k}</button>`).join('')}
            </div>
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-primary" id="btn-lig-react" style="flex:1;">▶ Formar Ligação</button>
            <button class="btn" id="btn-lig-reset">↺ Separar</button>
          </div>

          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Representação</div>
              <div class="readout-val" id="lig-formula" style="font-size:.9rem;"></div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Status</div>
              <div class="readout-val" id="lig-status" style="font-size:.9rem;color:var(--accent-ele);">Isolados</div>
            </div>
          </div>

          <div class="readout-box">
            <div class="readout-label">Dado Energético / Estrutural</div>
            <div class="readout-val" id="lig-energy" style="font-size:.82rem;font-weight:600;color:var(--accent-lig);"></div>
          </div>

          <div class="lab-explain" id="lig-explain"></div>
        </div>
      </div>

      <div id="lig-mode-curve" class="lab-grid" style="display:none;">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge">Curva de Energia Potencial: H + H → H₂</div>
          <canvas id="canvas-h2-curve" width="720" height="390"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>
              <span>Distância Internuclear (d)</span>
              <span class="chem" id="h2-dist-val" style="color:var(--accent-lig);">74 pm</span>
            </label>
            <input type="range" id="h2-dist-slider" min="36" max="240" value="74">
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-h2jump="42">💥 Muito Perto (Repulsão)</button>
            <button class="btn btn-sm btn-emerald" data-h2jump="74">🎯 Equilíbrio (74 pm)</button>
            <button class="btn btn-sm" data-h2jump="210">🌌 Muito Longe (0)</button>
          </div>
          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Energia Potencial</div>
              <div class="readout-val" id="h2-e-val">−436 kJ/mol</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Regime de Força</div>
              <div class="readout-val" id="h2-regime" style="font-size:.86rem;color:var(--accent-success);">Estável (Mínimo)</div>
            </div>
          </div>
          <div class="lab-explain" id="h2-explain">
            Em <strong>74 pm</strong>, a atração entre os núcleos positivos e a nuvem eletrônica compartilhada se equilibra perfeitamente com a repulsão núcleo–núcleo. É o <strong>comprimento da ligação</strong> e a energia mínima (<strong>−436 kJ/mol</strong>).
          </div>
        </div>
      </div>
    `;

    canvas = container.querySelector('#canvas-ligacoes');
    ctx = canvas.getContext('2d');
    curveCanvas = container.querySelector('#canvas-h2-curve');
    curveCtx = curveCanvas.getContext('2d');

    initMetalElectrons();
    bindEvents(container);
    updatePresetInfo(container);
    updateH2Readout(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-ligmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-ligmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.mode = btn.dataset.ligmode;
        container.querySelector('#lig-mode-bond').style.display = state.mode === 'bond' ? 'grid' : 'none';
        container.querySelector('#lig-mode-curve').style.display = state.mode === 'curve' ? 'grid' : 'none';
        if (state.mode === 'curve') drawH2Curve();
      });
    });

    container.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-preset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.preset = btn.dataset.preset;
        state.bonded = false;
        state.progress = 0;
        updatePresetInfo(container);
      });
    });

    container.querySelector('#btn-lig-react').addEventListener('click', () => {
      state.bonded = !state.bonded;
      updatePresetInfo(container);
    });

    container.querySelector('#btn-lig-reset').addEventListener('click', () => {
      state.bonded = false;
      state.progress = 0;
      updatePresetInfo(container);
    });

    const slider = container.querySelector('#h2-dist-slider');
    slider.addEventListener('input', () => {
      state.distPm = Number(slider.value);
      updateH2Readout(container);
      drawH2Curve();
    });

    container.querySelectorAll('[data-h2jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.distPm = Number(btn.dataset.h2jump);
        slider.value = state.distPm;
        updateH2Readout(container);
        drawH2Curve();
      });
    });
  }

  function updatePresetInfo(container) {
    const p = PRESETS[state.preset];
    container.querySelector('#lig-badge').textContent = `${p.name} • ${p.badge}`;
    container.querySelector('#lig-formula').textContent = p.formula;
    container.querySelector('#lig-energy').textContent = p.energy;
    container.querySelector('#lig-explain').innerHTML = p.explain;

    const btn = container.querySelector('#btn-lig-react');
    const st = container.querySelector('#lig-status');
    if (p.type === 'metalica') {
      btn.textContent = state.bonded ? '⏸ Desligar Tensão (Campo)' : '⚡ Ligar Tensão (Ver Corrente)';
      st.textContent = state.bonded ? 'Conduzindo Corrente!' : 'Elétrons livres aleatórios';
      st.style.color = state.bonded ? 'var(--accent-success)' : 'var(--accent-lig)';
    } else {
      btn.textContent = state.bonded ? '↺ Separar Átomos' : '▶ Formar Ligação';
      st.textContent = state.bonded ? 'Ligação Formada (Estável!)' : 'Átomos Isolados (Alta Energia)';
      st.style.color = state.bonded ? 'var(--accent-success)' : 'var(--accent-ele)';
    }
  }

  function morseEnergy(pm) {
    // Morse potential calibrated: min = -436 kJ/mol at 74 pm
    const De = 436;
    const re = 74;
    const a = 0.022;
    const term = 1 - Math.exp(-a * (pm - re));
    return De * (term * term - 1);
  }

  function updateH2Readout(container) {
    const pm = state.distPm;
    const E = Math.round(morseEnergy(pm));
    container.querySelector('#h2-dist-val').textContent = `${pm} pm`;
    container.querySelector('#h2-e-val').textContent = `${E > 0 ? '+' : ''}${E} kJ/mol`;
    const reg = container.querySelector('#h2-regime');
    const exp = container.querySelector('#h2-explain');

    if (pm < 58) {
      reg.textContent = 'REPULSÃO FORTE!';
      reg.style.color = 'var(--accent-danger)';
      exp.innerHTML = 'Abaixo de <strong>74 pm</strong>, os dois núcleos positivos ficam próximos demais! A <strong>repulsão próton–próton</strong> domina e a energia potencial dispara para valores positivos (sistema instável).';
    } else if (pm <= 92) {
      reg.textContent = 'ATRACÃO MÁXIMA (Estável)';
      reg.style.color = 'var(--accent-success)';
      exp.innerHTML = 'Perto de <strong>74 pm</strong> atingimos o vale mínimo (<strong>−436 kJ/mol</strong>): a nuvem compartilhada entre os núcleos equilibra perfeitamente atrações e repulsões, formando a molécula estável de <strong>H₂</strong>!';
    } else if (pm <= 165) {
      reg.textContent = 'Alguma Sobreposição';
      reg.style.color = 'var(--accent-ele)';
      exp.innerHTML = 'Os orbitais 1s começam a se tocar. Já existe <strong>alguma atração eletrostática</strong> diminuindo a energia, puxando os dois átomos para mais perto.';
    } else {
      reg.textContent = 'Sem Interação (E ≈ 0)';
      reg.style.color = 'var(--text-muted)';
      exp.innerHTML = 'Os átomos estão longe demais para suas eletrosferas de valência se sobreporem: <strong>nenhuma atração</strong> e energia potencial próxima de zero.';
    }
  }

  function drawElectron(c, x, y, color = '#38bdf8', glow = true) {
    c.save();
    if (glow) {
      c.shadowColor = color;
      c.shadowBlur = 10;
    }
    c.beginPath();
    c.arc(x, y, 5.2, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
    c.fillStyle = '#fff';
    c.font = 'bold 9px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('−', x, y - 0.5);
    c.restore();
  }

  function drawAtomShell(c, x, y, radius, sym, color, chargeText) {
    // Glow
    const grad = c.createRadialGradient(x - radius * 0.25, y - radius * 0.25, 3, x, y, radius);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, color);
    grad.addColorStop(1, '#0f172a');
    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2);
    c.fillStyle = grad;
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = 'rgba(255,255,255,0.4)';
    c.stroke();

    c.fillStyle = '#090e1a';
    c.font = '800 16px Inter, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(sym, x, y);

    if (chargeText) {
      c.fillStyle = chargeText.includes('+') ? '#fbbf24' : '#38bdf8';
      c.font = '800 15px JetBrains Mono, monospace';
      c.fillText(chargeText, x + radius + 12, y - radius + 4);
    }
  }

  function drawBondScene() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Subtle lab grid
    ctx.strokeStyle = 'rgba(56,189,248,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const target = state.bonded ? 1 : 0;
    state.progress += (target - state.progress) * 0.055;
    const pVal = state.progress;
    const preset = PRESETS[state.preset];

    if (preset.type === 'ionica') {
      const a1 = preset.atoms[0];
      const a2 = preset.atoms[1];
      const x1 = 190 + pVal * 95;
      const x2 = 530 - pVal * 95;
      const cy = 205;

      // Electrostatic attraction lines when bonded
      if (pVal > 0.65) {
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${(pVal - 0.65) * 2})`;
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x1 + 35, cy);
        ctx.lineTo(x2 - 42, cy);
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = '700 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Atração Eletrostática (+ / −)', (x1 + x2) / 2, cy - 115);
        ctx.restore();
      }

      // Orbit rings
      const r1Outer = 74 - pVal * 26;
      const r2Outer = 78 + pVal * 8;

      ctx.strokeStyle = 'rgba(245,158,11,0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x1, cy, 46, 0, Math.PI * 2); ctx.stroke();
      if (pVal < 0.7) {
        ctx.strokeStyle = `rgba(245,158,11,${0.35 * (1 - pVal / 0.7)})`;
        ctx.beginPath(); ctx.arc(x1, cy, r1Outer, 0, Math.PI * 2); ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(56,189,248,0.35)';
      ctx.beginPath(); ctx.arc(x2, cy, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x2, cy, r2Outer, 0, Math.PI * 2); ctx.stroke();

      // Inner shell electrons (2 each)
      for (let i = 0; i < 2; i++) {
        const ang = state.t * 1.4 + i * Math.PI;
        drawElectron(ctx, x1 + Math.cos(ang) * 46, cy + Math.sin(ang) * 46, '#fbbf24', false);
        drawElectron(ctx, x2 + Math.cos(-ang) * 46, cy + Math.sin(-ang) * 46, '#94a3b8', false);
      }

      // F valence electrons (7)
      for (let i = 0; i < 7; i++) {
        const ang = state.t * 0.9 + (i * Math.PI * 2) / 8;
        drawElectron(ctx, x2 + Math.cos(ang) * r2Outer, cy + Math.sin(ang) * r2Outer, '#38bdf8', true);
      }

      // The transferred valence electron from Li -> F!
      const startX = x1 + Math.cos(state.t * 1.1) * 74;
      const startY = cy + Math.sin(state.t * 1.1) * 74;
      const endAng = state.t * 0.9 + (7 * Math.PI * 2) / 8;
      const endX = x2 + Math.cos(endAng) * r2Outer;
      const endY = cy + Math.sin(endAng) * r2Outer;
      const arcY = -Math.sin(pVal * Math.PI) * 90;
      const ex = startX + (endX - startX) * pVal;
      const ey = startY + (endY - startY) * pVal + arcY;
      drawElectron(ctx, ex, ey, '#f43f5e', true);

      if (pVal > 0.1 && pVal < 0.9) {
        ctx.fillStyle = '#fda4af';
        ctx.font = '700 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1 elétron transferido! →', (x1 + x2) / 2, cy - 115);
      }

      const r1 = a1.r + (a1.rAfter - a1.r) * pVal;
      const r2 = a2.r + (a2.rAfter - a2.r) * pVal;
      drawAtomShell(ctx, x1, cy, r1, a1.sym, a1.color, pVal > 0.6 ? a1.chargeAfter : '');
      drawAtomShell(ctx, x2, cy, r2, a2.sym, a2.color, pVal > 0.6 ? a2.chargeAfter : '');

      // Caption below
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pVal > 0.6 ? 'Li⁺ (2 e⁻, estável como He)  +  F⁻ (8 e⁻ na valência, estável como Ne)' : 'Li (valência: 1 e⁻)  +  F (valência: 7 e⁻)', W / 2, H - 24);

    } else if (preset.type === 'ionica-3') {
      const cy = 205;
      const cx = W / 2;
      const lx = 135 + pVal * 95;
      const rx = W - 135 - pVal * 95;

      [lx, rx].forEach((sx, idx) => {
        ctx.strokeStyle = 'rgba(16,185,129,0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(sx, cy, 66, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 7; i++) {
          const ang = state.t * 0.9 + (i * Math.PI * 2) / 8 + idx;
          drawElectron(ctx, sx + Math.cos(ang) * 66, cy + Math.sin(ang) * 66, '#10b981', true);
        }
      });

      // Ca valence shell fading
      if (pVal < 0.75) {
        ctx.strokeStyle = `rgba(245,158,11,${0.4 * (1 - pVal / 0.75)})`;
        ctx.beginPath(); ctx.arc(cx, cy, 68, 0, Math.PI * 2); ctx.stroke();
      }

      // Two transferred electrons (one left, one right)
      const targets = [lx, rx];
      targets.forEach((tx, idx) => {
        const sAng = state.t * 1.1 + idx * Math.PI;
        const sx = cx + Math.cos(sAng) * 68;
        const sy = cy + Math.sin(sAng) * 68;
        const eAng = state.t * 0.9 + (7 * Math.PI * 2) / 8 + idx;
        const ex = tx + Math.cos(eAng) * 66;
        const ey = cy + Math.sin(eAng) * 66;
        const arc = -Math.sin(pVal * Math.PI) * 85;
        drawElectron(ctx, sx + (ex - sx) * pVal, sy + (ey - sy) * pVal + arc, '#f43f5e', true);
      });

      drawAtomShell(ctx, cx, cy, 32 - pVal * 9, 'Ca', '#f59e0b', pVal > 0.6 ? '2+' : '');
      drawAtomShell(ctx, lx, cy, 26 + pVal * 4, 'Cl', '#10b981', pVal > 0.6 ? '−' : '');
      drawAtomShell(ctx, rx, cy, 26 + pVal * 4, 'Cl', '#10b981', pVal > 0.6 ? '−' : '');

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pVal > 0.6 ? 'Cl⁻ (8 e⁻)  ◄──  Ca²⁺ (doou 2 e⁻)  ──►  Cl⁻ (8 e⁻)' : 'Ca precisa doar 2 elétrons → precisa de 2 átomos de Cloro!', W / 2, H - 24);

    } else if (preset.type === 'covalente') {
      const cy = 205;
      const minGap = preset.order === 3 ? 64 : preset.order === 2 ? 74 : 84;
      const halfDist = 175 - pVal * (175 - minGap);
      const x1 = W / 2 - halfDist;
      const x2 = W / 2 + halfDist;

      // Overlapping electron cloud glow when bonded
      if (pVal > 0.25) {
        const cloudGrad = ctx.createRadialGradient(W / 2, cy, 10, W / 2, cy, 130);
        cloudGrad.addColorStop(0, `rgba(56, 189, 248, ${0.32 * pVal})`);
        cloudGrad.addColorStop(0.6, `rgba(167, 139, 250, ${0.14 * pVal})`);
        cloudGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.ellipse(W / 2, cy, halfDist + 80, 92, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Valence shells
      const orbitR = 72;
      ctx.strokeStyle = 'rgba(148,163,184,0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x1, cy, orbitR, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x2, cy, orbitR, 0, Math.PI * 2); ctx.stroke();

      // Bond lines (1, 2, or 3)
      if (pVal > 0.55) {
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${(pVal - 0.55) * 1.8})`;
        ctx.lineWidth = 4;
        const offsets = preset.order === 1 ? [0] : preset.order === 2 ? [-10, 10] : [-16, 0, 16];
        offsets.forEach((dy, i) => {
          ctx.strokeStyle = i === 0 && preset.order !== 2 ? '#38bdf8' : (preset.order === 2 && i === 0 ? '#38bdf8' : '#a78bfa');
          ctx.beginPath();
          ctx.moveTo(x1 + 25, cy + dy);
          ctx.lineTo(x2 - 25, cy + dy);
          ctx.stroke();
        });
        ctx.restore();
      }

      // Shared pairs (figure-8 lemniscate motion when bonded!)
      const sharedCount = preset.order;
      for (let pair = 0; pair < sharedCount; pair++) {
        const yOff = sharedCount === 1 ? 0 : sharedCount === 2 ? (pair === 0 ? -24 : 24) : (pair - 1) * 28;
        for (let side = 0; side < 2; side++) {
          // Isolated position
          const isoX = (side === 0 ? x1 : x2) + (side === 0 ? 1 : -1) * Math.cos(state.t + pair) * orbitR;
          const isoY = cy + Math.sin(state.t + pair) * orbitR;
          // Shared position (figure-8 between nuclei)
          const phase = state.t * 2.1 + pair * 1.1 + side * Math.PI;
          const figX = W / 2 + Math.sin(phase) * (halfDist + 16);
          const figY = cy + yOff + Math.sin(phase * 2) * 14;
          const ex = isoX + (figX - isoX) * pVal;
          const ey = isoY + (figY - isoY) * pVal;
          drawElectron(ctx, ex, ey, pair === 0 ? '#38bdf8' : '#c084fc', true);
        }
      }

      // Unshared valence electrons
      const unshared = preset.a1.val - sharedCount;
      for (let i = 0; i < unshared; i++) {
        const angL = Math.PI + ((i - (unshared - 1) / 2) * 0.72) + Math.sin(state.t) * 0.1;
        const angR = 0 + ((i - (unshared - 1) / 2) * 0.72) - Math.sin(state.t) * 0.1;
        drawElectron(ctx, x1 + Math.cos(angL) * orbitR, cy + Math.sin(angL) * orbitR, '#94a3b8', false);
        drawElectron(ctx, x2 + Math.cos(angR) * orbitR, cy + Math.sin(angR) * orbitR, '#94a3b8', false);
      }

      drawAtomShell(ctx, x1, cy, preset.a1.r, preset.a1.sym, preset.a1.color);
      drawAtomShell(ctx, x2, cy, preset.a2.r, preset.a2.sym, preset.a2.color);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      const label = preset.order === 1 ? '1 par compartilhado (1 σ)' : preset.order === 2 ? '2 pares compartilhados (1 σ + 1 π)' : '3 pares compartilhados (1 σ + 2 π) — mais curta e mais forte!';
      ctx.fillText(pVal > 0.5 ? label : 'Clique em "Formar Ligação" para ver a sobreposição e o compartilhamento!', W / 2, H - 24);

    } else if (preset.type === 'metalica') {
      // Metallic lattice + sea of electrons
      const cols = 6, rows = 3;
      const startX = 110, startY = 105, dx = 100, dy = 85;

      // Battery terminals when tension ON
      if (state.bonded) {
        ctx.fillStyle = 'rgba(244,63,94,0.18)';
        ctx.fillRect(0, 0, 42, H);
        ctx.fillStyle = 'rgba(56,189,248,0.18)';
        ctx.fillRect(W - 42, 0, 42, H);
        ctx.fillStyle = '#fda4af';
        ctx.font = '800 22px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('−', 21, H / 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('+', W - 21, H / 2);
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = Math.sin(state.t * 4 + r * 2 + c) * 2;
          const jitterY = Math.cos(state.t * 3.5 + c * 2 + r) * 2;
          drawAtomShell(ctx, startX + c * dx + jitterX, startY + r * dy + jitterY, 21, 'Cu⁺', '#f59e0b');
        }
      }

      state.electronsMetal.forEach(e => {
        if (state.bonded) {
          e.x += 3.2;
          e.y += Math.sin(state.t * 4 + e.x * 0.04) * 0.8;
        } else {
          e.x += e.vx;
          e.y += e.vy;
          if (e.x < 55 || e.x > W - 55) e.vx *= -1;
          if (e.y < 50 || e.y > H - 55) e.vy *= -1;
        }
        if (e.x > W - 40) e.x = 45;
        if (e.x < 40) e.x = W - 45;
        drawElectron(ctx, e.x, e.y, '#38bdf8', true);
      });

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.bonded ? '⚡ Tensão aplicada: o mar de elétrons deslocalizados flui em direção ao polo (+)!' : 'Cátions metálicos organizados em rede + elétrons de valência livres em todo o sólido', W / 2, H - 18);
    }
  }

  function drawH2Curve() {
    if (!curveCtx) return;
    const W = curveCanvas.width, H = curveCanvas.height;
    const c = curveCtx;
    c.clearRect(0, 0, W, H);

    // Top atoms visual
    const topY = 72;
    const pxGap = Math.max(22, (state.distPm - 30) * 1.45);
    const ax1 = W / 2 - pxGap / 2;
    const ax2 = W / 2 + pxGap / 2;

    // Clouds
    const cloudColor = state.distPm < 58 ? 'rgba(244,63,94,0.38)' : state.distPm <= 92 ? 'rgba(34,197,94,0.38)' : 'rgba(56,189,248,0.28)';
    [ax1, ax2].forEach(ax => {
      const g = c.createRadialGradient(ax, topY, 4, ax, topY, 38);
      g.addColorStop(0, cloudColor);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(ax, topY, 38, 0, Math.PI * 2); c.fill();
      // Nucleus
      c.beginPath(); c.arc(ax, topY, 9, 0, Math.PI * 2);
      c.fillStyle = '#f8fafc'; c.fill();
      c.fillStyle = '#0f172a'; c.font = '800 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('+', ax, topY);
    });

    // Force arrows
    if (state.distPm < 60) {
      c.fillStyle = '#f43f5e'; c.font = '800 12px Inter, sans-serif';
      c.fillText('◄ REPULSÃO ►', W / 2, topY - 42);
    } else if (state.distPm <= 92) {
      c.fillStyle = '#22c55e'; c.font = '800 12px Inter, sans-serif';
      c.fillText('✓ EQUILÍBRIO ESTÁVEL (74 pm)', W / 2, topY - 42);
    } else if (state.distPm <= 165) {
      c.fillStyle = '#fbbf24'; c.font = '800 12px Inter, sans-serif';
      c.fillText('► ATRAÇÃO ◄', W / 2, topY - 42);
    }

    // Axes for potential energy curve
    const gx0 = 85, gx1 = W - 40, gyTop = 140, gyBot = H - 42;
    const mapX = pm => gx0 + ((pm - 30) / (250 - 30)) * (gx1 - gx0);
    const mapY = E => {
      // E range: +320 (top) to -500 (bot)
      const norm = (320 - Math.max(-500, Math.min(320, E))) / (320 - (-500));
      return gyTop + norm * (gyBot - gyTop);
    };

    const zeroY = mapY(0);
    // Dashed zero line
    c.strokeStyle = 'rgba(148,163,184,0.45)';
    c.setLineDash([5, 5]);
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(gx0, zeroY); c.lineTo(gx1, zeroY); c.stroke();
    c.setLineDash([]);

    // Axes lines
    c.strokeStyle = '#64748b';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(gx0, gyTop - 10); c.lineTo(gx0, gyBot); c.lineTo(gx1, gyBot);
    c.stroke();

    // Axis labels
    c.fillStyle = '#94a3b8';
    c.font = '700 11px Inter, sans-serif';
    c.textAlign = 'right';
    c.fillText('0 kJ', gx0 - 8, zeroY + 4);
    c.fillText('−436', gx0 - 8, mapY(-436) + 4);
    c.fillText('+E', gx0 - 8, gyTop + 6);
    c.textAlign = 'center';
    c.fillText('Distância Internuclear (pm)', (gx0 + gx1) / 2, H - 12);

    // Minimum guide lines (74 pm, -436)
    const minX = mapX(74), minY = mapY(-436);
    c.strokeStyle = 'rgba(34,197,94,0.4)';
    c.setLineDash([4, 4]);
    c.beginPath();
    c.moveTo(minX, minY); c.lineTo(minX, gyBot);
    c.moveTo(gx0, minY); c.lineTo(minX, minY);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#22c55e';
    c.fillText('74 pm', minX, gyBot + 15);

    // Curve
    c.beginPath();
    for (let pm = 38; pm <= 245; pm += 2) {
      const E = morseEnergy(pm);
      const px = mapX(pm), py = mapY(E);
      if (pm === 38) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.strokeStyle = '#38bdf8';
    c.lineWidth = 3;
    c.stroke();

    // Current point
    const curE = morseEnergy(state.distPm);
    const curX = mapX(state.distPm);
    const curY = mapY(curE);
    c.beginPath();
    c.arc(curX, curY, 8, 0, Math.PI * 2);
    c.fillStyle = state.distPm < 58 ? '#f43f5e' : state.distPm <= 92 ? '#22c55e' : '#fbbf24';
    c.fill();
    c.lineWidth = 2.5;
    c.strokeStyle = '#ffffff';
    c.stroke();
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (state.mode === 'bond' && ctx) drawBondScene();
    state.rafId = requestAnimationFrame(loop);
  }

  return {
    mount(container) {
      renderUI(container);
      state.active = true;
      loop();
    },
    unmount() {
      state.active = false;
      if (state.rafId) cancelAnimationFrame(state.rafId);
    }
  };
})();
