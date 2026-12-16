window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.vsepr = (function () {
  const CHAINS = {
    CH4: {
      name: 'Metano (CH₄)',
      hyb: 'sp³',
      angle: '109,5°',
      sigma: 4, pi: 0,
      orbitals: { base: '2s² 2p²', exc: '2s¹ 2p³', hybLabel: '4× sp³ (todos σ)', pFree: 0, boxes: [1, 1, 1, 1], extraP: 0 },
      explain: 'Carbono mistura 1 orbital 2s + 3 orbitais 2p → 4 híbridos <strong>sp³</strong> idênticos! Só ligações simples (σ), com rotação livre.',
      nodes: [
        { x: 360, y: 185, sym: 'C', c: '#64748b', r: 22 },
        { x: 360, y: 85, sym: 'H', c: '#38bdf8', r: 15 },
        { x: 265, y: 235, sym: 'H', c: '#38bdf8', r: 15 },
        { x: 455, y: 235, sym: 'H', c: '#38bdf8', r: 15 },
        { x: 360, y: 278, sym: 'H', c: '#38bdf8', r: 15 }
      ],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]]
    },
    C2H4: {
      name: 'Eteno (H₂C=CH₂)',
      hyb: 'sp²',
      angle: '120° (Trigonal plana)',
      sigma: 5, pi: 1,
      orbitals: { base: '2s² 2p²', exc: '2s¹ 2p³', hybLabel: '3× sp² (σ) + 1× p puro (π)', pFree: 1, boxes: [1, 1, 1], extraP: 1 },
      explain: 'Cada carbono mistura 1s + 2p → 3 híbridos <strong>sp²</strong> (formam 3 ligações σ a 120°). O <strong>orbital p não-hibridizado</strong> faz sobreposição lateral (nuvem roxa) formando a ligação <strong>π</strong> da dupla!',
      nodes: [
        { x: 285, y: 190, sym: 'C', c: '#64748b', r: 22 },
        { x: 435, y: 190, sym: 'C', c: '#64748b', r: 22 },
        { x: 205, y: 120, sym: 'H', c: '#38bdf8', r: 14 },
        { x: 205, y: 260, sym: 'H', c: '#38bdf8', r: 14 },
        { x: 515, y: 120, sym: 'H', c: '#38bdf8', r: 14 },
        { x: 515, y: 260, sym: 'H', c: '#38bdf8', r: 14 }
      ],
      bonds: [[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]
    },
    C2H2: {
      name: 'Etino / Acetileno (HC≡CH)',
      hyb: 'sp',
      angle: '180° (Linear)',
      sigma: 3, pi: 2,
      orbitals: { base: '2s² 2p²', exc: '2s¹ 2p³', hybLabel: '2× sp (σ) + 2× p puros (2 π)', pFree: 2, boxes: [1, 1], extraP: 2 },
      explain: 'Para formar uma <strong>ligação tripla (1 σ + 2 π)</strong>, cada carbono precisa deixar <strong>2 orbitais p livres</strong>! Sobram 2 híbridos <strong>sp</strong> em linha reta (180°). Comprimento C≡C encolhe para 120 pm!',
      nodes: [
        { x: 280, y: 190, sym: 'C', c: '#64748b', r: 22 },
        { x: 440, y: 190, sym: 'C', c: '#64748b', r: 22 },
        { x: 165, y: 190, sym: 'H', c: '#38bdf8', r: 14 },
        { x: 555, y: 190, sym: 'H', c: '#38bdf8', r: 14 }
      ],
      bonds: [[0,1,3],[0,2,1],[1,3,1]]
    },
    C3H8: {
      name: 'Cadeia Propano (C₃H₈)',
      hyb: 'sp³ (todos C)',
      angle: '109,5° (zigue-zague)',
      sigma: 10, pi: 0,
      orbitals: { base: '2s² 2p²', exc: '2s¹ 2p³', hybLabel: '4× sp³ em cada C', pFree: 0, boxes: [1, 1, 1, 1], extraP: 0 },
      explain: 'Veja como cadeias carbônicas crescem em zigue-zague por causa do ângulo tetraédrico (~109,5°)! São 2 ligações σ C–C + 8 ligações σ C–H = <strong>10 ligações σ e 0 π</strong>.',
      nodes: [
        { x: 210, y: 225, sym: 'C', c: '#64748b', r: 20 },
        { x: 360, y: 145, sym: 'C', c: '#64748b', r: 20 },
        { x: 510, y: 225, sym: 'C', c: '#64748b', r: 20 },
        { x: 135, y: 265, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 185, y: 145, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 245, y: 300, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 325, y: 68, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 395, y: 68, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 585, y: 265, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 535, y: 145, sym: 'H', c: '#38bdf8', r: 13 },
        { x: 475, y: 300, sym: 'H', c: '#38bdf8', r: 13 }
      ],
      bonds: [[0,1,1],[1,2,1],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[1,7,1],[2,8,1],[2,9,1],[2,10,1]]
    },
    Benzeno: {
      name: 'Benzeno (C₆H₆ — Ressonância!)',
      hyb: 'sp² (conjugado)',
      angle: '120° (Anel Plano)',
      sigma: 12, pi: 3,
      resonance: true,
      orbitals: { base: '2s² 2p²', exc: '2s¹ 2p³', hybLabel: '3× sp² + anel π deslocalizado', pFree: 1, boxes: [1, 1, 1], extraP: 1 },
      explain: 'Slide 29 (Ressonância)! Ligações simples (σ) alternadas com duplas (π) permitem o <strong>livre trânsito dos 6 elétrons π</strong> por todo o anel hexagonal sem mover os núcleos — conferindo estabilidade extra!',
      nodes: (function () {
        const arr = [];
        const cx = 360, cy = 190, R = 82, Rh = 134;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          arr.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, sym: 'C', c: '#64748b', r: 19 });
        }
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          arr.push({ x: cx + Math.cos(a) * Rh, y: cy + Math.sin(a) * Rh, sym: 'H', c: '#38bdf8', r: 12 });
        }
        return arr;
      })(),
      bonds: [[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[5,11,1]]
    },
    PCl5: {
      name: 'PCl₅ (Exceção Octeto — Slide 25)',
      hyb: 'sp³d',
      angle: '90° e 120°',
      sigma: 5, pi: 0,
      orbitals: { base: '3s² 3p³ 3d⁰', exc: '3s¹ 3p³ 3d¹', hybLabel: '5× sp³d mono-ocupados', pFree: 0, boxes: [1, 1, 1, 1, 1], extraP: 0 },
      explain: 'Slide 25! O Fósforo (3º período) promove 1 elétron do 3s para o orbital 3d vazio, gerando <strong>5 orbitais híbridos sp³d</strong> que fazem 5 ligações σ com o Cloro (10 e⁻ na valência!).',
      nodes: [
        { x: 360, y: 190, sym: 'P', c: '#f59e0b', r: 23 },
        { x: 360, y: 78, sym: 'Cl', c: '#10b981', r: 18 },
        { x: 360, y: 302, sym: 'Cl', c: '#10b981', r: 18 },
        { x: 245, y: 190, sym: 'Cl', c: '#10b981', r: 18 },
        { x: 465, y: 150, sym: 'Cl', c: '#10b981', r: 18 },
        { x: 465, y: 230, sym: 'Cl', c: '#10b981', r: 18 }
      ],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,5,1]]
    }
  };

  // 3D VSEPR Geometries (unit vectors)
  const GEOMS = {
    linear: {
      name: 'Linear', example: 'CO₂, BeCl₂, C₂H₂', hyb: 'sp', angle: '180°', domains: '2 ligantes, 0 livres',
      center: { sym: 'C', c: '#64748b' },
      ligands: [[1, 0, 0], [-1, 0, 0]], lonePairs: [], ligSym: 'O', ligColor: '#f43f5e',
      explain: '2 nuvens eletrônicas se repelem ficando em lados exatamente opostos: <strong>180°</strong>.'
    },
    trigonal: {
      name: 'Trigonal Plana', example: 'BF₃, SO₃, H₂CO', hyb: 'sp²', angle: '120°', domains: '3 ligantes, 0 livres',
      center: { sym: 'S', c: '#f59e0b' },
      ligands: [[0, -1, 0], [0.866, 0.5, 0], [-0.866, 0.5, 0]], lonePairs: [], ligSym: 'O', ligColor: '#f43f5e',
      explain: '3 nuvens no mesmo plano formando um triângulo equilátero perfeito: <strong>120°</strong>.'
    },
    tetra: {
      name: 'Tetraédrica', example: 'CH₄, CCl₄', hyb: 'sp³', angle: '109,5° (109°28\')', domains: '4 ligantes, 0 livres',
      center: { sym: 'C', c: '#64748b' },
      ligands: [[0, -1, 0], [0.943, 0.333, 0], [-0.471, 0.333, 0.816], [-0.471, 0.333, -0.816]], lonePairs: [], ligSym: 'H', ligColor: '#38bdf8',
      explain: 'Em 3D, 4 pares não ficam a 90° num plano — eles se abrem nos vértices de um tetraedro a <strong>109,5°</strong>!'
    },
    piramidal: {
      name: 'Piramidal Trigonal', example: 'NH₃ (Amônia)', hyb: 'sp³', angle: '~107°', domains: '3 ligantes, 1 par livre',
      center: { sym: 'N', c: '#a78bfa' },
      ligands: [[0.93, 0.37, 0], [-0.465, 0.37, 0.805], [-0.465, 0.37, -0.805]],
      lonePairs: [[0, -0.95, 0]], ligSym: 'H', ligColor: '#38bdf8',
      explain: 'O par isolado no topo (lobo amarelo) ocupa mais espaço e empurra os 3 hidrogênios para baixo, fechando o ângulo de 109,5° para <strong>~107°</strong>!'
    },
    angular: {
      name: 'Angular', example: 'H₂O (Água)', hyb: 'sp³', angle: '~104,5°', domains: '2 ligantes, 2 pares livres',
      center: { sym: 'O', c: '#f43f5e' },
      ligands: [[0.79, 0.61, 0], [-0.79, 0.61, 0]],
      lonePairs: [[0, -0.58, 0.81], [0, -0.58, -0.81]], ligSym: 'H', ligColor: '#38bdf8',
      explain: 'Dois pares isolados no Oxigênio repelem ainda mais forte, dobrando a água num ângulo de <strong>104,5°</strong> (e tornando a molécula polar!).'
    },
    bipiramidal: {
      name: 'Bipiramidal Trigonal', example: 'PCl₅ (Slide 33)', hyb: 'sp³d', angle: '90° (axial) e 120° (equatorial)', domains: '5 ligantes, 0 livres',
      center: { sym: 'P', c: '#f59e0b' },
      ligands: [[0, -1, 0], [0, 1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]], lonePairs: [], ligSym: 'Cl', ligColor: '#10b981',
      explain: '5 nuvens: 3 formam um triângulo plano no equador (120°) e 2 ficam nos polos norte e sul formando 90° com o plano!'
    },
    octaedrica: {
      name: 'Octaédrica', example: 'SF₆ (Slide 33)', hyb: 'sp³d²', angle: '90°', domains: '6 ligantes, 0 livres',
      center: { sym: 'S', c: '#f59e0b' },
      ligands: [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]], lonePairs: [], ligSym: 'F', ligColor: '#38bdf8',
      explain: '6 nuvens nos 6 eixos cartesianos (±x, ±y, ±z), todos os ângulos vizinhos iguais a <strong>90°</strong>!'
    }
  };

  let state = {
    tab: 'chain', // 'chain' | 'vsepr3d'
    chainKey: 'C2H4',
    buildStep: 1, // 0..1 animated assembly
    geomKey: 'tetra',
    rotX: 0.35,
    rotY: 0.55,
    autoSpin: true,
    dragging: false,
    lastMouse: { x: 0, y: 0 },
    t: 0,
    active: false,
    rafId: null
  };

  let chainCanvas, chainCtx, g3dCanvas, g3dCtx;

  function renderUI(container) {
    container.innerHTML = `
      <div class="tab-bar" style="margin-bottom:16px;">
        <button class="tab-btn active" data-vtab="chain">🔗 Cadeias se Formando, Hibridização & Ligações σ/π</button>
        <button class="tab-btn" data-vtab="vsepr3d">🧊 Geometria Molecular VSEPR 3D (Gire com o Mouse!)</button>
      </div>

      <div id="vsepr-chain-pane" class="lab-grid">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="chain-badge">Eteno — sp²</div>
          <canvas id="canvas-chain" width="720" height="400"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha a Cadeia / Molécula</label>
            <div class="preset-pills" id="chain-presets">
              ${Object.keys(CHAINS).map(k => `<button class="preset-btn ${k === state.chainKey ? 'active' : ''}" data-chain="${k}">${k}</button>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary" id="btn-chain-replay">▶ Animar Construção da Cadeia</button>

          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Hibridização</div>
              <div class="readout-val" id="chain-hyb" style="color:var(--accent-tom);">sp²</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Ligações σ / π</div>
              <div class="readout-val" id="chain-sigpi" style="color:var(--accent-lig);">5 σ / 1 π</div>
            </div>
          </div>

          <div class="readout-box">
            <div class="readout-label">Diagrama de Hibridização (Pauling)</div>
            <div id="chain-orb-box" style="margin-top:6px;font-family:var(--font-mono);font-size:.82rem;"></div>
          </div>

          <div class="lab-explain" id="chain-explain"></div>
        </div>
      </div>

      <div id="vsepr-3d-pane" class="lab-grid" style="display:none;">
        <div class="canvas-stage" style="cursor:grab;">
          <div class="canvas-overlay-badge" id="v3d-badge">Arraste para girar em 3D!</div>
          <canvas id="canvas-vsepr3d" width="720" height="400"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Escolha a Geometria VSEPR</label>
            <div class="preset-pills" id="geom-presets">
              ${Object.keys(GEOMS).map(k => `<button class="preset-btn ${k === state.geomKey ? 'active' : ''}" data-geom="${k}">${GEOMS[k].name}</button>`).join('')}
            </div>
          </div>
          <button class="btn btn-sm" id="btn-3d-spin">⏸ Pausar Auto-Rotação</button>
          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Hibridização</div>
              <div class="readout-val" id="v3d-hyb" style="color:var(--accent-tom);">sp³</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Ângulo Real</div>
              <div class="readout-val" id="v3d-angle" style="color:var(--accent-lig);font-size:.95rem;">109,5°</div>
            </div>
          </div>
          <div class="readout-box">
            <div class="readout-label">Exemplos & Domínios</div>
            <div class="readout-val" id="v3d-ex" style="font-size:.86rem;"></div>
          </div>
          <div class="lab-explain" id="v3d-explain"></div>
        </div>
      </div>
    `;

    chainCanvas = container.querySelector('#canvas-chain');
    chainCtx = chainCanvas.getContext('2d');
    g3dCanvas = container.querySelector('#canvas-vsepr3d');
    g3dCtx = g3dCanvas.getContext('2d');

    bindEvents(container);
    updateChainUI(container);
    updateGeomUI(container);
  }

  function bindEvents(container) {
    container.querySelectorAll('[data-vtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-vtab]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.tab = btn.dataset.vtab;
        container.querySelector('#vsepr-chain-pane').style.display = state.tab === 'chain' ? 'grid' : 'none';
        container.querySelector('#vsepr-3d-pane').style.display = state.tab === 'vsepr3d' ? 'grid' : 'none';
      });
    });

    container.querySelectorAll('[data-chain]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-chain]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.chainKey = btn.dataset.chain;
        state.buildStep = 0;
        updateChainUI(container);
      });
    });

    container.querySelector('#btn-chain-replay').addEventListener('click', () => {
      state.buildStep = 0;
    });

    container.querySelectorAll('[data-geom]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-geom]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.geomKey = btn.dataset.geom;
        updateGeomUI(container);
      });
    });

    const spinBtn = container.querySelector('#btn-3d-spin');
    spinBtn.addEventListener('click', () => {
      state.autoSpin = !state.autoSpin;
      spinBtn.textContent = state.autoSpin ? '⏸ Pausar Auto-Rotação' : '▶ Ativar Auto-Rotação';
    });

    // Mouse / touch drag for 3D rotation
    const startDrag = (x, y) => { state.dragging = true; state.autoSpin = false; spinBtn.textContent = '▶ Ativar Auto-Rotação'; state.lastMouse = { x, y }; };
    const moveDrag = (x, y) => {
      if (!state.dragging) return;
      state.rotY += (x - state.lastMouse.x) * 0.012;
      state.rotX += (y - state.lastMouse.y) * 0.012;
      state.lastMouse = { x, y };
    };
    const endDrag = () => { state.dragging = false; };

    g3dCanvas.addEventListener('mousedown', e => startDrag(e.clientX, e.clientY));
    window.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
    window.addEventListener('mouseup', endDrag);
    g3dCanvas.addEventListener('touchstart', e => { if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    g3dCanvas.addEventListener('touchmove', e => { if (e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    g3dCanvas.addEventListener('touchend', endDrag);
  }

  function updateChainUI(container) {
    const ch = CHAINS[state.chainKey];
    container.querySelector('#chain-badge').textContent = `${ch.name} • ${ch.hyb} • ${ch.angle}`;
    container.querySelector('#chain-hyb').textContent = ch.hyb;
    container.querySelector('#chain-sigpi').textContent = `${ch.sigma} σ / ${ch.pi} π`;
    container.querySelector('#chain-explain').innerHTML = ch.explain;

    const boxesHtml = ch.orbitals.boxes.map(() => `<span style="display:inline-block;border:1px solid var(--accent-lig);padding:2px 6px;margin-right:3px;border-radius:4px;color:var(--accent-lig);">↑</span>`).join('');
    const extraHtml = ch.orbitals.extraP > 0
      ? ` + ` + Array(ch.orbitals.extraP).fill(0).map(() => `<span style="display:inline-block;border:1px solid var(--accent-tom);padding:2px 6px;margin-right:3px;border-radius:4px;color:var(--accent-tom);">↑p</span>`).join('')
      : '';
    container.querySelector('#chain-orb-box').innerHTML = `
      <div style="color:var(--text-muted);margin-bottom:4px;">${ch.orbitals.base} → ${ch.orbitals.exc}</div>
      <div>${boxesHtml}${extraHtml}</div>
      <div style="font-size:.76rem;color:var(--text-secondary);margin-top:4px;">${ch.orbitals.hybLabel}</div>
    `;
  }

  function updateGeomUI(container) {
    const g = GEOMS[state.geomKey];
    container.querySelector('#v3d-badge').textContent = `${g.name} (${g.example}) — Arraste para girar!`;
    container.querySelector('#v3d-hyb').textContent = g.hyb;
    container.querySelector('#v3d-angle').textContent = g.angle;
    container.querySelector('#v3d-ex').textContent = `${g.example} • ${g.domains}`;
    container.querySelector('#v3d-explain').innerHTML = g.explain;
  }

  function drawChain() {
    const W = chainCanvas.width, H = chainCanvas.height;
    const c = chainCtx;
    c.clearRect(0, 0, W, H);

    // Subtle grid
    c.strokeStyle = 'rgba(167,139,250,0.06)';
    for (let x = 0; x < W; x += 36) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

    state.buildStep = Math.min(1, state.buildStep + 0.015);
    const ch = CHAINS[state.chainKey];
    const totalBonds = ch.bonds.length;
    const visibleBonds = Math.ceil(state.buildStep * totalBonds);

    // Resonance ring glow for Benzene
    if (ch.resonance && state.buildStep > 0.7) {
      c.save();
      c.strokeStyle = 'rgba(192,132,252,0.55)';
      c.lineWidth = 10;
      c.setLineDash([16, 10]);
      c.lineDashOffset = -state.t * 45;
      c.beginPath();
      c.arc(360, 190, 56, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#d8b4fe';
      c.font = '700 11px Inter, sans-serif';
      c.textAlign = 'center';
      c.fillText('Nuvem π', 360, 186);
      c.fillText('deslocalizada', 360, 200);
      c.restore();
    }

    // Draw bonds
    ch.bonds.forEach((b, idx) => {
      if (idx >= visibleBonds) return;
      const n1 = ch.nodes[b[0]], n2 = ch.nodes[b[1]], order = b[2];
      const dx = n2.x - n1.x, dy = n2.y - n1.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;

      // Pi cloud lobes for double/triple bonds (non-resonance)
      if (order >= 2 && !ch.resonance) {
        const mx = (n1.x + n2.x) / 2, my = (n1.y + n2.y) / 2;
        const pulse = 3 + Math.sin(state.t * 3) * 2;
        c.save();
        c.fillStyle = 'rgba(167, 139, 250, 0.22)';
        c.strokeStyle = 'rgba(192, 132, 252, 0.6)';
        c.lineWidth = 1.5;
        // Upper and lower pi clouds
        [-1, 1].forEach(dir => {
          c.beginPath();
          c.ellipse(mx + nx * dir * 24, my + ny * dir * 24, len * 0.38, 12 + pulse * 0.4, Math.atan2(dy, dx), 0, Math.PI * 2);
          c.fill(); c.stroke();
        });
        c.fillStyle = '#e9d5ff';
        c.font = '800 11px Inter, sans-serif';
        c.textAlign = 'center';
        c.fillText(order === 3 ? '2 Ligações π (orbitais p)' : 'Ligação π (sobreposição lateral)', mx, my - 46);
        c.restore();
      }

      const offsets = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];
      offsets.forEach((off, i) => {
        c.beginPath();
        c.moveTo(n1.x + nx * off, n1.y + ny * off);
        c.lineTo(n2.x + nx * off, n2.y + ny * off);
        c.lineWidth = i === 0 && order !== 2 ? 4 : 3.5;
        c.strokeStyle = (order === 1 || (order === 2 && i === 0) || (order === 3 && i === 1)) ? '#38bdf8' : '#c084fc';
        c.stroke();
      });
    });

    // Draw atoms
    ch.nodes.forEach((n, idx) => {
      const appear = Math.min(1, Math.max(0, state.buildStep * 2.2 - idx * 0.08));
      if (appear <= 0) return;
      const rad = n.r * appear;
      const grad = c.createRadialGradient(n.x - rad * 0.3, n.y - rad * 0.3, 2, n.x, n.y, rad);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.35, n.c);
      grad.addColorStop(1, '#0f172a');
      c.beginPath(); c.arc(n.x, n.y, rad, 0, Math.PI * 2);
      c.fillStyle = grad; c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.5; c.stroke();

      c.fillStyle = '#090e1a';
      c.font = `800 ${Math.round(rad * 0.72)}px Inter, sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(n.sym, n.x, n.y);
    });

    // Legend
    c.fillStyle = '#38bdf8'; c.fillRect(20, H - 30, 14, 4);
    c.fillStyle = '#cbd5e1'; c.font = '600 12px Inter, sans-serif'; c.textAlign = 'left';
    c.fillText('Ligação σ (frontal — híbridos)', 40, H - 24);
    c.fillStyle = '#c084fc'; c.fillRect(245, H - 30, 14, 4);
    c.fillStyle = '#cbd5e1';
    c.fillText('Ligação π (lateral — orbitais p puros)', 265, H - 24);
  }

  function rotate3D(v, rx, ry) {
    let [x, y, z] = v;
    // Rotate Y
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    // Rotate X
    const cx = Math.cos(rx), sx = Math.sin(rx);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    return [x1, y2, z2];
  }

  function drawVSEPR3D() {
    const W = g3dCanvas.width, H = g3dCanvas.height;
    const c = g3dCtx;
    c.clearRect(0, 0, W, H);

    if (state.autoSpin) state.rotY += 0.012;

    const g = GEOMS[state.geomKey];
    const cx = W / 2, cy = H / 2;
    const scale = 122;
    const fov = 420;

    const project = p => {
      const s = fov / (fov + p[2] * scale);
      return { x: cx + p[0] * scale * s, y: cy + p[1] * scale * s, z: p[2], s };
    };

    const items = [];
    // Center atom
    items.push({ type: 'atom', p: [0, 0, 0], sym: g.center.sym, color: g.center.c, r: 28 });

    const projLigands = [];
    g.ligands.forEach(vec => {
      const rp = rotate3D(vec, state.rotX, state.rotY);
      projLigands.push(project(rp));
      items.push({ type: 'bond', p: [rp[0] * 0.5, rp[1] * 0.5, rp[2] * 0.5], to: rp });
      items.push({ type: 'atom', p: rp, sym: g.ligSym, color: g.ligColor, r: 21 });
    });

    g.lonePairs.forEach(vec => {
      const rp = rotate3D(vec, state.rotX, state.rotY);
      items.push({ type: 'lone', p: rp });
    });

    // Subtle geometric wireframe between ligands (like slide 33!)
    if (projLigands.length >= 3) {
      c.save();
      c.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      c.lineWidth = 1.2;
      c.setLineDash([4, 4]);
      for (let i = 0; i < projLigands.length; i++) {
        for (let j = i + 1; j < projLigands.length; j++) {
          c.beginPath();
          c.moveTo(projLigands[i].x, projLigands[i].y);
          c.lineTo(projLigands[j].x, projLigands[j].y);
          c.stroke();
        }
      }
      c.restore();
    }

    // Sort back-to-front (painter's algorithm)
    items.sort((a, b) => b.p[2] - a.p[2]);

    items.forEach(it => {
      if (it.type === 'bond') {
        const p0 = project([0, 0, 0]);
        const p1 = project(it.to);
        c.beginPath();
        c.moveTo(p0.x, p0.y);
        c.lineTo(p1.x, p1.y);
        c.strokeStyle = 'rgba(203, 213, 225, 0.78)';
        c.lineWidth = 7 * ((p0.s + p1.s) / 2);
        c.lineCap = 'round';
        c.stroke();
      } else if (it.type === 'lone') {
        const pr = project(it.p);
        const p0 = project([0, 0, 0]);
        const mx = (p0.x + pr.x) / 2, my = (p0.y + pr.y) / 2;
        const ang = Math.atan2(pr.y - p0.y, pr.x - p0.x);
        c.save();
        c.translate(mx, my);
        c.rotate(ang);
        c.fillStyle = 'rgba(250, 204, 21, 0.22)';
        c.strokeStyle = 'rgba(250, 204, 21, 0.75)';
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(10, 0, 40 * pr.s, 21 * pr.s, 0, 0, Math.PI * 2);
        c.fill(); c.stroke();
        // Two dots representing lone pair electrons
        c.fillStyle = '#fde047';
        c.beginPath(); c.arc(24 * pr.s, -6 * pr.s, 4.5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(24 * pr.s, 6 * pr.s, 4.5, 0, Math.PI * 2); c.fill();
        c.restore();
      } else if (it.type === 'atom') {
        const pr = project(it.p);
        const rad = it.r * pr.s;
        const grad = c.createRadialGradient(pr.x - rad * 0.35, pr.y - rad * 0.35, 2, pr.x, pr.y, rad);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.32, it.color);
        grad.addColorStop(1, '#090e1a');
        c.beginPath(); c.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
        c.fillStyle = grad; c.fill();
        c.fillStyle = '#090e1a';
        c.font = `800 ${Math.round(rad * 0.7)}px Inter, sans-serif`;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(it.sym, pr.x, pr.y);
      }
    });

    // Angle readout overlay
    c.fillStyle = '#38bdf8';
    c.font = '800 14px JetBrains Mono, monospace';
    c.textAlign = 'left';
    c.fillText(`Ângulo: ${g.angle}`, 18, H - 20);
    if (g.lonePairs.length > 0) {
      c.fillStyle = '#fde047';
      c.textAlign = 'right';
      c.fillText(`🟡 Lobos amarelos = ${g.lonePairs.length} par(es) isolado(s)`, W - 18, H - 20);
    }
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (state.tab === 'chain' && chainCtx) drawChain();
    if (state.tab === 'vsepr3d' && g3dCtx) drawVSEPR3D();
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
