window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.tom = (function () {
  const TOM_PRESETS = {
    H2:  { name: 'H₂ (Hidrogênio)', totalVal: 2,  shell: '1s', desc: 'Slide 37: 2 elétrons entram no orbital ligante σ1s. OL = (2−0)/2 = 1 → ligação simples estável e diamagnética.' },
    He2: { name: 'He₂ (Hélio — Não existe!)', totalVal: 4,  shell: '1s', desc: 'Slide 38: 2 elétrons em σ1s e 2 em σ*1s. O efeito antiligante cancela o ligante: OL = (2−2)/2 = 0 → He₂ NÃO EXISTE!' },
    N2:  { name: 'N₂ (Nitrogênio)', totalVal: 10, shell: '2sp', desc: '10 elétrons de valência (8 ligantes, 2 antiligantes) → OL = (8−2)/2 = 3 (ligação tripla fortíssima!). Todos os spins emparelhados → Diamagnético.' },
    O2:  { name: 'O₂ (Oxigênio — Paramagnético!)', totalVal: 12, shell: '2sp', desc: 'Slide 39: 12 elétrons de valência → os 2 últimos ocupam π*2py e π*2pz separados (Regra de Hund)! OL = (8−4)/2 = 2 e 2 e⁻ desemparelhados → PARAMAGNÉTICO (atraído por ímã!).' },
    F2:  { name: 'F₂ (Flúor)', totalVal: 14, shell: '2sp', desc: '14 elétrons de valência → preenche completamente π*2p. OL = (8−6)/2 = 1 (ligação simples) e Diamagnético.' }
  };

  // Levels in filling order (for O2/F2 standard ordering from slide 39)
  const LEVELS_1S = [
    { id: 's1', name: 'σ1s', type: 'bond', deg: 1, y: 270 },
    { id: 's1a', name: 'σ*1s', type: 'anti', deg: 1, y: 120 }
  ];
  const LEVELS_2SP = [
    { id: 's2', name: 'σ2s', type: 'bond', deg: 1, y: 342 },
    { id: 's2a', name: 'σ*2s', type: 'anti', deg: 1, y: 292 },
    { id: 'sp', name: 'σ2px', type: 'bond', deg: 1, y: 232 },
    { id: 'pi', name: 'π2p (y,z)', type: 'bond', deg: 2, y: 180 },
    { id: 'pia', name: 'π*2p (y,z)', type: 'anti', deg: 2, y: 118 },
    { id: 'spa', name: 'σ*2px', type: 'anti', deg: 1, y: 62 }
  ];

  const BAND_MATERIALS = {
    metal: {
      name: 'Metal (Cu / Li)', gapKj: 0, gapEv: '0 eV (Sobreposição)', color: '#f59e0b',
      explain: '<strong>Metal:</strong> Banda de Valência e Banda de Condução estão <strong>sobrepostas</strong>! Conduz super bem. Ao <strong>aumentar a temperatura</strong>, os átomos vibram mais e espalham os elétrons → a condutividade <strong>DIMINUI</strong>!'
    },
    ge: {
      name: 'Semicondutor — Germânio (Ge)', gapKj: 64, gapEv: '0,66 eV (≤ 3 eV)', color: '#38bdf8',
      explain: '<strong>Germânio (Slide 46):</strong> Band gap estreito (64 kJ/mol). A 0 K é isolante, mas ao <strong>aquecer</strong>, muitos elétrons ganham energia térmica e saltam para a Banda de Condução → condutividade <strong>AUMENTA</strong>!'
    },
    si: {
      name: 'Semicondutor — Silício (Si)', gapKj: 106, gapEv: '1,10 eV (≤ 3 eV)', color: '#a78bfa',
      explain: '<strong>Silício (Slide 46 — base dos chips!):</strong> Band gap de 106 kJ/mol (~1,1 eV). Suba a temperatura no slider para ver os elétrons cruzando a Banda Proibida e deixando "buracos" na Banda de Valência!'
    },
    diamond: {
      name: 'Isolante — Diamante (C)', gapKj: 530, gapEv: '5,50 eV (> 3 eV)', color: '#f43f5e',
      explain: '<strong>Diamante (Slide 46):</strong> Band gap imenso (530 kJ/mol)! Mesmo aquecendo bastante, praticamente nenhum elétron consegue saltar para a Banda de Condução → excelente isolante elétrico.'
    }
  };

  let state = {
    tab: 'tom', // 'tom' | 'bandas'
    molKey: 'O2',
    customElec: 12,
    matKey: 'si',
    tempK: 300,
    t: 0,
    active: false,
    rafId: null,
    bandElectrons: []
  };

  let tomCanvas, tomCtx, bandCanvas, bandCtx;

  function initBandElectrons() {
    state.bandElectrons = [];
    for (let i = 0; i < 28; i++) {
      state.bandElectrons.push({
        x: 75 + (i % 7) * 40 + Math.random() * 14,
        yOffset: Math.floor(i / 7) * 20,
        vx: (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.2),
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function fillOrbitals(levels, totalE) {
    let rem = totalE;
    let bondE = 0, antiE = 0, unpaired = 0;
    const filled = levels.map(lv => {
      const slots = Array(lv.deg).fill(0); // 0, 1 (up), 2 (up+down)
      // Hund's rule: fill 1 per degenerate orbital first, then pair!
      for (let i = 0; i < lv.deg && rem > 0; i++) { slots[i] = 1; rem--; }
      for (let i = 0; i < lv.deg && rem > 0; i++) { slots[i] = 2; rem--; }
      const count = slots.reduce((a, b) => a + b, 0);
      if (lv.type === 'bond') bondE += count; else antiE += count;
      slots.forEach(s => { if (s === 1) unpaired++; });
      return { ...lv, slots };
    });
    return { filled, bondE, antiE, ol: (bondE - antiE) / 2, unpaired };
  }

  function renderUI(container) {
    container.innerHTML = `
      <div class="tab-bar" style="margin-bottom:16px;">
        <button class="tab-btn active tom" data-tomtab="tom">🧲 Teoria do Orbital Molecular (TOM) & Magnetismo</button>
        <button class="tab-btn tom" data-tomtab="bandas">💻 Teoria de Bandas: Metal, Semicondutor & Temperatura</button>
      </div>

      <div id="tom-pane" class="lab-grid">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="tom-badge">Diagrama TOM — O₂</div>
          <canvas id="canvas-tom" width="720" height="410"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha a Molécula Diatômica</label>
            <div class="preset-pills" id="tom-presets">
              ${Object.keys(TOM_PRESETS).map(k => `<button class="preset-btn ${k === state.molKey ? 'active' : ''}" data-mol="${k}">${k}</button>`).join('')}
            </div>
          </div>

          <div class="control-group">
            <label>
              <span>Testar Íons (Adicionar/Remover e⁻)</span>
              <span class="chem" id="tom-ecount" style="color:var(--accent-tom);">12 e⁻</span>
            </label>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-sm" id="btn-e-minus" style="flex:1;">− 1 Elétron</button>
              <button class="btn btn-sm" id="btn-e-plus" style="flex:1;">+ 1 Elétron</button>
            </div>
          </div>

          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Ordem de Ligação</div>
              <div class="readout-val" id="tom-ol" style="color:var(--accent-lig);">2,0</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Magnetismo</div>
              <div class="readout-val" id="tom-mag" style="font-size:.88rem;color:var(--accent-ele);">Paramagnético</div>
            </div>
          </div>

          <div class="readout-box">
            <div class="readout-label">Cálculo Instantâneo</div>
            <div class="readout-val" id="tom-calc" style="font-size:.84rem;">OL = (8 − 4) / 2 = 2</div>
          </div>

          <div class="lab-explain" id="tom-explain"></div>
        </div>
      </div>

      <div id="bandas-pane" class="lab-grid" style="display:none;">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="band-badge">Teoria de Bandas — Silício (Si)</div>
          <canvas id="canvas-bandas" width="720" height="410"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha o Sólido (Slide 46)</label>
            <div class="preset-pills" id="band-presets">
              <button class="preset-btn" data-mat="metal">Metal (Cu)</button>
              <button class="preset-btn" data-mat="ge">Germânio (Ge)</button>
              <button class="preset-btn active" data-mat="si">Silício (Si)</button>
              <button class="preset-btn" data-mat="diamond">Diamante</button>
            </div>
          </div>

          <div class="control-group">
            <label>
              <span>Temperatura (T)</span>
              <span class="chem" id="band-temp-val" style="color:var(--accent-ele);">300 K (Ambiente)</span>
            </label>
            <input type="range" id="band-temp-slider" min="0" max="1000" step="10" value="300">
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm" data-tjump="0">❄️ 0 K (Fermi)</button>
            <button class="btn btn-sm" data-tjump="300">🌡️ 300 K</button>
            <button class="btn btn-sm btn-amber" data-tjump="850">🔥 850 K</button>
          </div>

          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Band Gap</div>
              <div class="readout-val" id="band-gap" style="font-size:.86rem;">106 kJ/mol</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Condutividade</div>
              <div class="readout-val" id="band-cond" style="font-size:.86rem;">Moderada</div>
            </div>
          </div>

          <div class="lab-explain" id="band-explain"></div>
        </div>
      </div>
    `;

    tomCanvas = container.querySelector('#canvas-tom');
    tomCtx = tomCanvas.getContext('2d');
    bandCanvas = container.querySelector('#canvas-bandas');
    bandCtx = bandCanvas.getContext('2d');

    initBandElectrons();
    bindEvents(container);
    updateTomUI(container);
    updateBandUI(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-tomtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-tomtab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.tab = btn.dataset.tomtab;
        container.querySelector('#tom-pane').style.display = state.tab === 'tom' ? 'grid' : 'none';
        container.querySelector('#bandas-pane').style.display = state.tab === 'bandas' ? 'grid' : 'none';
      });
    });

    container.querySelectorAll('[data-mol]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-mol]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.molKey = btn.dataset.mol;
        state.customElec = TOM_PRESETS[state.molKey].totalVal;
        updateTomUI(container);
      });
    });

    container.querySelector('#btn-e-minus').addEventListener('click', () => {
      state.customElec = Math.max(1, state.customElec - 1);
      updateTomUI(container);
    });
    container.querySelector('#btn-e-plus').addEventListener('click', () => {
      const maxE = TOM_PRESETS[state.molKey].shell === '1s' ? 4 : 16;
      state.customElec = Math.min(maxE, state.customElec + 1);
      updateTomUI(container);
    });

    container.querySelectorAll('[data-mat]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-mat]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.matKey = btn.dataset.mat;
        updateBandUI(container);
      });
    });

    const slider = container.querySelector('#band-temp-slider');
    slider.addEventListener('input', () => {
      state.tempK = Number(slider.value);
      updateBandUI(container);
    });
    container.querySelectorAll('[data-tjump]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tempK = Number(btn.dataset.tjump);
        slider.value = state.tempK;
        updateBandUI(container);
      });
    });
  }

  function updateTomUI(container) {
    const p = TOM_PRESETS[state.molKey];
    const levels = p.shell === '1s' ? LEVELS_1S : LEVELS_2SP;
    const res = fillOrbitals(levels, state.customElec);
    const diff = state.customElec - p.totalVal;
    const ionTag = diff === 0 ? '' : (diff > 0 ? ` (${diff}−)` : ` (${Math.abs(diff)}+)`);

    container.querySelector('#tom-badge').textContent = `TOM: ${p.name}${ionTag}`;
    container.querySelector('#tom-ecount').textContent = `${state.customElec} e⁻ de valência`;
    container.querySelector('#tom-ol').textContent = res.ol === 0 ? '0 (Não existe!)' : res.ol.toFixed(1).replace('.0', '');
    container.querySelector('#tom-ol').style.color = res.ol === 0 ? 'var(--accent-danger)' : 'var(--accent-success)';

    const mag = container.querySelector('#tom-mag');
    if (res.unpaired > 0) {
      mag.textContent = `Paramagnético (${res.unpaired} desemparelh.)`;
      mag.style.color = 'var(--accent-ele)';
    } else {
      mag.textContent = 'Diamagnético (0 desemparelh.)';
      mag.style.color = 'var(--accent-lig)';
    }

    container.querySelector('#tom-calc').textContent = `OL = (${res.bondE} lig − ${res.antiE} antilig) / 2 = ${res.ol}`;
    container.querySelector('#tom-explain').innerHTML = p.desc;
  }

  function calcConductivityInfo() {
    const T = state.tempK;
    if (state.matKey === 'metal') {
      // High conductivity, decreases as T rises
      const val = Math.max(0.25, 1.0 - (T / 1300));
      return { norm: val, label: T < 150 ? 'Altíssima (baixa vibração)' : T < 600 ? 'Alta (diminui com T↑)' : 'Média-Alta (vibração térmica ↑)', promoted: 18 };
    }
    if (state.matKey === 'ge') {
      const val = T === 0 ? 0 : Math.min(0.85, Math.pow(T / 700, 1.9));
      const promoted = Math.round(val * 14);
      return { norm: val, label: T === 0 ? 'Zero (0 K — BC vazia)' : T < 250 ? 'Baixa' : T < 600 ? 'Moderada (T↑ → σ↑)' : 'Alta (muitos e⁻ saltam!)', promoted };
    }
    if (state.matKey === 'si') {
      const val = T === 0 ? 0 : Math.min(0.75, Math.pow(T / 880, 2.2));
      const promoted = Math.round(val * 12);
      return { norm: val, label: T === 0 ? 'Zero (0 K — BC vazia)' : T < 300 ? 'Muito baixa' : T < 650 ? 'Moderada (T↑ → σ↑)' : 'Alta (excitação térmica)', promoted };
    }
    // Diamond
    return { norm: 0.01, label: 'Praticamente ZERO (Isolante)', promoted: 0 };
  }

  function updateBandUI(container) {
    const m = BAND_MATERIALS[state.matKey];
    const cond = calcConductivityInfo();
    container.querySelector('#band-badge').textContent = `${m.name} • T = ${state.tempK} K`;
    container.querySelector('#band-temp-val').textContent = state.tempK === 0 ? '0 K (Zero Absoluto)' : `${state.tempK} K`;
    container.querySelector('#band-gap').textContent = `${m.gapKj} kJ/mol (${m.gapEv})`;
    container.querySelector('#band-cond').textContent = cond.label;
    container.querySelector('#band-explain').innerHTML = m.explain;
  }

  function drawTOM() {
    const W = tomCanvas.width, H = tomCanvas.height;
    const c = tomCtx;
    c.clearRect(0, 0, W, H);

    const p = TOM_PRESETS[state.molKey];
    const levels = p.shell === '1s' ? LEVELS_1S : LEVELS_2SP;
    const res = fillOrbitals(levels, state.customElec);

    // Energy axis on left
    c.strokeStyle = '#64748b'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(42, H - 30); c.lineTo(42, 40); c.stroke();
    c.beginPath(); c.moveTo(36, 50); c.lineTo(42, 38); c.lineTo(48, 50); c.stroke();
    c.save();
    c.translate(22, H / 2); c.rotate(-Math.PI / 2);
    c.fillStyle = '#94a3b8'; c.font = '700 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('ENERGIA', 0, 0);
    c.restore();

    // Central MO Column
    const centerX = 250;
    c.fillStyle = '#cbd5e1'; c.font = '700 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('Orbitais Moleculares (OMs)', centerX, 30);

    res.filled.forEach(lv => {
      const boxW = 36, boxH = 26, gap = 14;
      const totalW = lv.deg * boxW + (lv.deg - 1) * gap;
      const startX = centerX - totalW / 2;

      // Connecting dashed lines to side AO hints
      c.strokeStyle = 'rgba(148,163,184,0.18)';
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(85, lv.y + (lv.type === 'bond' ? -22 : 22));
      c.lineTo(startX - 8, lv.y);
      c.moveTo(415, lv.y + (lv.type === 'bond' ? -22 : 22));
      c.lineTo(startX + totalW + 8, lv.y);
      c.stroke();
      c.setLineDash([]);

      // Level label
      c.fillStyle = lv.type === 'anti' ? '#fda4af' : '#7dd3fc';
      c.font = '700 12px JetBrains Mono, monospace';
      c.textAlign = 'left';
      c.fillText(lv.name, startX + totalW + 12, lv.y + 4);

      lv.slots.forEach((slotVal, idx) => {
        const bx = startX + idx * (boxW + gap);
        const by = lv.y - boxH / 2;
        c.fillStyle = lv.type === 'anti' ? 'rgba(244,63,94,0.14)' : 'rgba(56,189,248,0.14)';
        c.strokeStyle = lv.type === 'anti' ? '#f43f5e' : '#38bdf8';
        c.lineWidth = 1.8;
        c.beginPath();
        c.roundRect(bx, by, boxW, boxH, 5);
        c.fill(); c.stroke();

        // Spin arrows
        c.font = '800 16px sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        if (slotVal === 1) {
          c.fillStyle = '#fde047'; // highlighted unpaired!
          c.fillText('↑', bx + boxW / 2, lv.y + 1);
        } else if (slotVal === 2) {
          c.fillStyle = '#e2e8f0';
          c.fillText('↑↓', bx + boxW / 2, lv.y + 1);
        }
      });
    });

    // Right Panel: Wave Interference + Magnet Animation
    const rx = 470, rw = 230;
    // Card 1: Constructive vs Destructive
    c.fillStyle = 'rgba(18, 25, 51, 0.9)';
    c.strokeStyle = '#334155';
    c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(rx, 46, rw, 155, 12); c.fill(); c.stroke();

    c.fillStyle = '#cbd5e1'; c.font = '700 11px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('CLOA: Construtiva vs Destrutiva', rx + rw / 2, 66);

    // Bonding blob (σ)
    const g1 = c.createRadialGradient(rx + rw / 2, 104, 4, rx + rw / 2, 104, 52);
    g1.addColorStop(0, 'rgba(56,189,248,0.75)'); g1.addColorStop(1, 'rgba(56,189,248,0.08)');
    c.fillStyle = g1;
    c.beginPath(); c.ellipse(rx + rw / 2, 104, 56, 20, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(rx + rw / 2 - 24, 104, 3, 0, Math.PI * 2); c.arc(rx + rw / 2 + 24, 104, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#7dd3fc'; c.font = '700 10px Inter, sans-serif';
    c.fillText('σ Ligante: soma (+ +) estabiliza', rx + rw / 2, 134);

    // Antibonding two separated lobes (σ*)
    c.fillStyle = 'rgba(244,63,94,0.45)';
    c.beginPath(); c.ellipse(rx + rw / 2 - 34, 166, 24, 16, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(251,146,60,0.45)';
    c.beginPath(); c.ellipse(rx + rw / 2 + 34, 166, 24, 16, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fda4af'; c.setLineDash([3, 3]);
    c.beginPath(); c.moveTo(rx + rw / 2, 148); c.lineTo(rx + rw / 2, 184); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#fda4af';
    c.fillText('σ* Antiligante: nó (vazio entre núcleos)', rx + rw / 2, 193);

    // Card 2: Live Magnet Test!
    c.fillStyle = 'rgba(18, 25, 51, 0.9)';
    c.strokeStyle = res.unpaired > 0 ? '#f59e0b' : '#38bdf8';
    c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(rx, 218, rw, 162, 12); c.fill(); c.stroke();

    c.fillStyle = '#e2e8f0'; c.font = '700 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('Teste do Ímã (Magnetismo)', rx + rw / 2, 240);

    // Draw U-Magnet on left of box
    const mx = rx + 26, my = 278;
    c.fillStyle = '#ef4444'; c.fillRect(mx, my, 42, 20);
    c.fillStyle = '#3b82f6'; c.fillRect(mx, my + 32, 42, 20);
    c.fillStyle = '#94a3b8'; c.fillRect(mx, my, 14, 52);
    c.fillStyle = '#fff'; c.font = '800 11px sans-serif';
    c.fillText('N', mx + 30, my + 14); c.fillText('S', mx + 30, my + 46);

    // Molecule attracted or slightly repelled
    const pull = res.unpaired > 0 ? -24 + Math.sin(state.t * 4) * 4 : 26 + Math.sin(state.t * 2) * 3;
    const molX = rx + 146 + pull;
    const molY = my + 26;

    if (res.ol === 0) {
      c.fillStyle = '#f43f5e'; c.font = '800 13px Inter, sans-serif';
      c.fillText('OL = 0', rx + 146, molY - 4);
      c.font = '600 11px Inter, sans-serif';
      c.fillText('Não forma molécula!', rx + 146, molY + 14);
    } else {
      c.beginPath(); c.arc(molX - 10, molY, 13, 0, Math.PI * 2); c.arc(molX + 10, molY, 13, 0, Math.PI * 2);
      c.fillStyle = res.unpaired > 0 ? '#f59e0b' : '#38bdf8';
      c.fill();
      c.fillStyle = '#090e1a'; c.font = '800 11px JetBrains Mono, monospace';
      c.fillText(state.molKey, molX, molY + 4);
    }

    c.fillStyle = res.unpaired > 0 ? '#fbbf24' : '#7dd3fc';
    c.font = '700 11px Inter, sans-serif';
    c.fillText(res.unpaired > 0 ? '◄ ATRAÍDO! (Paramagnético)' : 'Repelido levemente (Diamagnético) ►', rx + rw / 2, 362);
  }

  function drawBandas() {
    const W = bandCanvas.width, H = bandCanvas.height;
    const c = bandCtx;
    c.clearRect(0, 0, W, H);

    const m = BAND_MATERIALS[state.matKey];
    const cond = calcConductivityInfo();

    // Left Side: Energy Bands Diagram (x: 60..360)
    const bx = 65, bw = 290;
    const bvBottom = 365;
    let bvTop, bcBottom, bcTop;

    if (state.matKey === 'metal') {
      bvTop = 195; bcBottom = 225; bcTop = 65; // Overlap!
    } else if (state.matKey === 'ge') {
      bvTop = 235; bcBottom = 185; bcTop = 65;
    } else if (state.matKey === 'si') {
      bvTop = 248; bcBottom = 172; bcTop = 65;
    } else {
      bvTop = 285; bcBottom = 128; bcTop = 55;
    }

    // Energy axis
    c.strokeStyle = '#64748b'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(42, 375); c.lineTo(42, 48); c.stroke();
    c.beginPath(); c.moveTo(36, 58); c.lineTo(42, 46); c.lineTo(48, 58); c.stroke();

    // Conduction Band
    c.fillStyle = 'rgba(56, 189, 248, 0.22)';
    c.strokeStyle = '#38bdf8'; c.lineWidth = 2;
    c.fillRect(bx, bcTop, bw, bcBottom - bcTop);
    c.strokeRect(bx, bcTop, bw, bcBottom - bcTop);

    // Valence Band
    c.fillStyle = 'rgba(244, 63, 94, 0.22)';
    c.strokeStyle = '#f43f5e';
    c.fillRect(bx, bvTop, bw, bvBottom - bvTop);
    c.strokeRect(bx, bvTop, bw, bvBottom - bvTop);

    // Overlap highlight for Metal
    if (state.matKey === 'metal') {
      c.fillStyle = 'rgba(167, 139, 250, 0.35)';
      c.fillRect(bx, bvTop, bw, bcBottom - bvTop);
      c.fillStyle = '#e9d5ff'; c.font = '800 11px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('SOBREPOSIÇÃO (Gap = 0)', bx + bw / 2, (bvTop + bcBottom) / 2 + 4);
    } else {
      // Band Gap arrow
      const midY = (bvTop + bcBottom) / 2;
      c.strokeStyle = '#fbbf24'; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(bx + bw / 2, bvTop); c.lineTo(bx + bw / 2, bcBottom); c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#fbbf24'; c.font = '800 11px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText(`Banda Proibida: ${m.gapKj} kJ/mol`, bx + bw / 2, midY + 4);
    }

    // Fermi Level line
    const fermiY = state.matKey === 'metal' ? (bvTop + bcBottom) / 2 : (bvTop + bcBottom) / 2;
    c.strokeStyle = '#cbd5e1'; c.setLineDash([6, 4]); c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(bx - 10, fermiY); c.lineTo(bx + bw + 10, fermiY); c.stroke();
    c.setLineDash([]);

    // Labels
    c.fillStyle = '#7dd3fc'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'left';
    c.fillText('Banda de Condução (BC)', bx + 10, bcTop + 20);
    c.fillStyle = '#fda4af';
    c.fillText('Banda de Valência (BV)', bx + 10, bvBottom - 10);

    // Animated electrons in BV and promoted to BC!
    const speedMult = state.matKey === 'metal' ? Math.max(0.45, 1.8 - state.tempK / 750) : 1.3;
    state.bandElectrons.forEach((e, idx) => {
      const isPromoted = idx < cond.promoted;
      if (isPromoted) {
        // Flowing freely in Conduction Band!
        e.x += Math.abs(e.vx) * 1.4 * speedMult;
        if (e.x > bx + bw - 10) e.x = bx + 10;
        const ey = bcTop + 34 + ((idx * 17) % Math.max(20, (bcBottom - bcTop - 45)));
        const vib = state.matKey === 'metal' ? Math.sin(state.t * 14 + idx) * (state.tempK / 220) : 0;
        c.beginPath(); c.arc(e.x, ey + vib, 5.2, 0, Math.PI * 2);
        c.fillStyle = '#38bdf8'; c.fill();

        // Leave a positive hole in BV for semiconductors!
        if (state.matKey !== 'metal') {
          const hx = bx + 20 + ((idx * 37) % (bw - 40));
          const hy = bvTop + 18 + (idx % 3) * 18;
          c.beginPath(); c.arc(hx, hy, 5, 0, Math.PI * 2);
          c.strokeStyle = '#fde047'; c.lineWidth = 1.6; c.stroke();
        }
      } else {
        // Bound / vibrating in Valence Band
        const vib = Math.sin(state.t * 8 + e.phase) * (state.tempK / 380);
        const ex = bx + 20 + ((idx * 29) % (bw - 40)) + vib;
        const ey = bvTop + 20 + ((idx * 19) % Math.max(20, bvBottom - bvTop - 42));
        c.beginPath(); c.arc(ex, ey, 4.5, 0, Math.PI * 2);
        c.fillStyle = '#f43f5e'; c.fill();
      }
    });

    // Right Side: Live Conductivity vs Temperature Chart (Slide 48!)
    const gx = 415, gy = 70, gw = 275, gh = 275;
    c.fillStyle = 'rgba(18, 25, 51, 0.85)';
    c.strokeStyle = '#334155'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(gx - 15, gy - 22, gw + 32, gh + 68, 12); c.fill(); c.stroke();

    c.fillStyle = '#e2e8f0'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('Condutividade × Temperatura (Slide 48)', gx + gw / 2, gy - 2);

    // Axes
    c.strokeStyle = '#64748b'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(gx + 22, gy + 16); c.lineTo(gx + 22, gy + gh - 10); c.lineTo(gx + gw, gy + gh - 10); c.stroke();

    const mapTX = T => gx + 22 + (T / 1000) * (gw - 32);
    const mapCY = val => (gy + gh - 10) - val * (gh - 36);

    // Metal reference curve (drops slightly with T)
    c.beginPath();
    for (let T = 0; T <= 1000; T += 25) {
      const y = mapCY(Math.max(0.25, 0.92 - T / 1800));
      if (T === 0) c.moveTo(mapTX(T), y); else c.lineTo(mapTX(T), y);
    }
    c.strokeStyle = state.matKey === 'metal' ? '#f59e0b' : 'rgba(245,158,11,0.3)';
    c.lineWidth = state.matKey === 'metal' ? 3.5 : 1.5; c.stroke();
    c.fillStyle = '#fbbf24'; c.font = '700 10px Inter, sans-serif'; c.textAlign = 'right';
    c.fillText('Metal (cai c/ T↑)', gx + gw - 4, mapCY(0.76));

    // Semiconductor reference curve (rises sharply with T)
    c.beginPath();
    for (let T = 0; T <= 1000; T += 25) {
      const y = mapCY(Math.min(0.78, Math.pow(T / 860, 2.1)));
      if (T === 0) c.moveTo(mapTX(T), y); else c.lineTo(mapTX(T), y);
    }
    c.strokeStyle = (state.matKey === 'si' || state.matKey === 'ge') ? '#a78bfa' : 'rgba(167,139,250,0.35)';
    c.lineWidth = (state.matKey === 'si' || state.matKey === 'ge') ? 3.5 : 1.5; c.stroke();
    c.fillStyle = '#c4b5fd';
    c.fillText('Semicondutor (sobe c/ T↑)', gx + gw - 4, mapCY(0.55));

    // Isolante curve (flat bottom)
    c.beginPath(); c.moveTo(mapTX(0), mapCY(0.02)); c.lineTo(mapTX(1000), mapCY(0.02));
    c.strokeStyle = state.matKey === 'diamond' ? '#f43f5e' : 'rgba(244,63,94,0.3)';
    c.lineWidth = state.matKey === 'diamond' ? 3.5 : 1.5; c.stroke();

    // Live Marker Dot
    const mx = mapTX(state.tempK);
    const my = mapCY(cond.norm * 0.9);
    c.beginPath(); c.arc(mx, my, 7.5, 0, Math.PI * 2);
    c.fillStyle = m.color; c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();

    c.fillStyle = '#94a3b8'; c.font = '700 11px Inter, sans-serif'; c.textAlign = 'center';
    c.fillText('Temperatura (0 K → 1000 K)', gx + gw / 2 + 10, gy + gh + 18);
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (state.tab === 'tom' && tomCtx) drawTOM();
    if (state.tab === 'bandas' && bandCtx) drawBandas();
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
