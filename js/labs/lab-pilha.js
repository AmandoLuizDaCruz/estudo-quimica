window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.pilha = (function () {
  // Potenciais-padrão de redução (Slide 19 corrigido quimicamente)
  const ELECTRODES = {
    Li: { sym: 'Li', ion: 'Li⁺',   n: 1, E: -3.05, metalColor: '#cbd5e1', solColor: 'rgba(148,163,184,0.16)', name: 'Lítio' },
    Mg: { sym: 'Mg', ion: 'Mg²⁺',  n: 2, E: -2.30, metalColor: '#e2e8f0', solColor: 'rgba(148,163,184,0.16)', name: 'Magnésio' },
    Al: { sym: 'Al', ion: 'Al³⁺',  n: 3, E: -1.66, metalColor: '#cbd5e1', solColor: 'rgba(148,163,184,0.16)', name: 'Alumínio' },
    Zn: { sym: 'Zn', ion: 'Zn²⁺',  n: 2, E: -0.76, metalColor: '#94a3b8', solColor: 'rgba(148,163,184,0.20)', name: 'Zinco' },
    Cr: { sym: 'Cr', ion: 'Cr³⁺',  n: 3, E: -0.74, metalColor: '#a8b5c8', solColor: 'rgba(16,185,129,0.22)',  name: 'Cromo' },
    Fe: { sym: 'Fe', ion: 'Fe²⁺',  n: 2, E: -0.44, metalColor: '#78716c', solColor: 'rgba(34,197,94,0.18)',   name: 'Ferro' },
    Ni: { sym: 'Ni', ion: 'Ni²⁺',  n: 2, E: -0.25, metalColor: '#a1a1aa', solColor: 'rgba(16,185,129,0.28)',  name: 'Níquel' },
    Sn: { sym: 'Sn', ion: 'Sn²⁺',  n: 2, E: -0.14, metalColor: '#cbd5e1', solColor: 'rgba(148,163,184,0.18)', name: 'Estanho' },
    Cu: { sym: 'Cu', ion: 'Cu²⁺',  n: 2, E: +0.34, metalColor: '#d97706', solColor: 'rgba(56,189,248,0.42)',  name: 'Cobre' },
    Ag: { sym: 'Ag', ion: 'Ag⁺',   n: 1, E: +0.80, metalColor: '#f1f5f9', solColor: 'rgba(226,232,240,0.16)', name: 'Prata' },
    Au: { sym: 'Au', ion: 'Au³⁺',  n: 3, E: +1.50, metalColor: '#facc15', solColor: 'rgba(250,204,21,0.26)',  name: 'Ouro' }
  };

  let state = {
    left: 'Zn',
    right: 'Cu',
    bridgeOn: true,
    wear: 0, // 0..1 progress of anode corrosion / cathode plating
    t: 0,
    active: false,
    rafId: null
  };

  let canvas, ctx;

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  function getCellInfo() {
    const eL = ELECTRODES[state.left];
    const eR = ELECTRODES[state.right];
    if (state.left === state.right) {
      return { same: true, fem: 0, anode: eL, cathode: eR, dir: 0 };
    }
    const leftIsAnode = eL.E < eR.E;
    const anode = leftIsAnode ? eL : eR;
    const cathode = leftIsAnode ? eR : eL;
    const fem = +(cathode.E - anode.E).toFixed(2);
    const lcm = (anode.n * cathode.n) / gcd(anode.n, cathode.n);
    const mAn = lcm / anode.n;
    const mCat = lcm / cathode.n;
    const fmtCoef = c => (c === 1 ? '' : c + ' ');

    return {
      same: false,
      leftIsAnode,
      dir: leftIsAnode ? 1 : -1, // 1 = left->right, -1 = right->left
      anode,
      cathode,
      fem,
      iupac: `${anode.sym}(s) | ${anode.ion}(aq) || ${cathode.ion}(aq) | ${cathode.sym}(s)`,
      semiAn: `${anode.sym}(s) → ${anode.ion}(aq) + ${anode.n} e⁻   (E°red = ${anode.E >= 0 ? '+' : ''}${anode.E.toFixed(2)} V)`,
      semiCat: `${cathode.ion}(aq) + ${cathode.n} e⁻ → ${cathode.sym}(s)   (E°red = ${cathode.E >= 0 ? '+' : ''}${cathode.E.toFixed(2)} V)`,
      global: `${fmtCoef(mAn)}${anode.sym}(s) + ${fmtCoef(mCat)}${cathode.ion}(aq) → ${fmtCoef(mAn)}${anode.ion}(aq) + ${fmtCoef(mCat)}${cathode.sym}(s)`
    };
  }

  function renderUI(container) {
    const optsHtml = Object.keys(ELECTRODES).map(k => {
      const e = ELECTRODES[k];
      return `<option value="${k}">${e.sym} — ${e.name} (E° = ${e.E >= 0 ? '+' : ''}${e.E.toFixed(2)} V)</option>`;
    }).join('');

    container.innerHTML = `
      <div class="lab-grid">
        <div class="canvas-stage">
          <div class="canvas-overlay-badge" id="pilha-badge">Pilha de Daniell • E°cel = +1,10 V</div>
          <canvas id="canvas-pilha" width="720" height="420"></canvas>
        </div>
        <div class="lab-controls">
          <div class="control-group">
            <label>Presets dos Slides (Clique p/ testar)</label>
            <div class="preset-pills">
              <button class="preset-btn active" data-ppreset="Zn,Cu">Daniell (Zn/Cu)</button>
              <button class="preset-btn" data-ppreset="Cr,Sn">Slide 20a (Cr/Sn)</button>
              <button class="preset-btn" data-ppreset="Li,Au">Slide 20b (Au/Li)</button>
              <button class="preset-btn" data-ppreset="Cu,Ag">Slide 5 (Cu/Ag)</button>
              <button class="preset-btn" data-ppreset="Mg,Fe">Mg / Fe</button>
            </div>
          </div>

          <div class="grid-2" style="gap:10px;">
            <div class="control-group">
              <label>Eletrodo Esquerdo</label>
              <select id="sel-el-left">${optsHtml}</select>
            </div>
            <div class="control-group">
              <label>Eletrodo Direito</label>
              <select id="sel-el-right">${optsHtml}</select>
            </div>
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn btn-amber" id="btn-bridge" style="flex:1;">🌉 Retirar Ponte Salina</button>
            <button class="btn" id="btn-pilha-reset">↺ Novas Placas</button>
          </div>

          <div class="readout-grid">
            <div class="readout-box">
              <div class="readout-label">Força Eletromotriz (E°cel)</div>
              <div class="readout-val" id="pilha-fem" style="color:var(--accent-success);">+1,10 V</div>
            </div>
            <div class="readout-box">
              <div class="readout-label">Fluxo de Elétrons</div>
              <div class="readout-val" id="pilha-flow" style="font-size:.9rem;color:var(--accent-lig);">Zn → Cu</div>
            </div>
          </div>

          <div class="readout-box">
            <div class="readout-label">Notação IUPAC (Ânodo || Cátodo)</div>
            <div class="readout-val" id="pilha-iupac" style="font-size:.82rem;color:var(--accent-ele);"></div>
          </div>

          <div class="lab-explain" id="pilha-eqs" style="font-family:var(--font-mono);font-size:.78rem;"></div>
        </div>
      </div>
    `;

    canvas = container.querySelector('#canvas-pilha');
    ctx = canvas.getContext('2d');
    container.querySelector('#sel-el-left').value = state.left;
    container.querySelector('#sel-el-right').value = state.right;

    bindEvents(container);
    updateInfo(container);
  }

  function bindEvents(container) {
    const selL = container.querySelector('#sel-el-left');
    const selR = container.querySelector('#sel-el-right');

    const syncChange = () => {
      state.left = selL.value;
      state.right = selR.value;
      state.wear = 0;
      updateInfo(container);
    };
    selL.addEventListener('change', syncChange);
    selR.addEventListener('change', syncChange);

    container.querySelectorAll('[data-ppreset]').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-ppreset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const [l, r] = btn.dataset.ppreset.split(',');
        state.left = l; state.right = r; state.wear = 0; state.bridgeOn = true;
        selL.value = l; selR.value = r;
        updateInfo(container);
      });
    });

    container.querySelector('#btn-bridge').addEventListener('click', () => {
      state.bridgeOn = !state.bridgeOn;
      updateInfo(container);
    });

    container.querySelector('#btn-pilha-reset').addEventListener('click', () => {
      state.wear = 0;
    });
  }

  function updateInfo(container) {
    const info = getCellInfo();
    const btnB = container.querySelector('#btn-bridge');
    btnB.textContent = state.bridgeOn ? '🌉 Retirar Ponte Salina' : '🔌 Conectar Ponte Salina';
    btnB.className = state.bridgeOn ? 'btn btn-amber' : 'btn btn-emerald';

    if (info.same) {
      container.querySelector('#pilha-badge').textContent = 'Mesmo metal nos dois lados — ΔE° = 0,00 V!';
      container.querySelector('#pilha-fem').textContent = '0,00 V';
      container.querySelector('#pilha-flow').textContent = 'Sem fluxo';
      container.querySelector('#pilha-iupac').textContent = 'Escolha dois metais diferentes!';
      container.querySelector('#pilha-eqs').innerHTML = 'Dois eletrodos iguais têm o mesmo potencial de redução → não há diferença de potencial para empurrar os elétrons.';
      return;
    }

    const activeFem = state.bridgeOn ? `+${info.fem.toFixed(2).replace('.', ',')} V` : '0,00 V (Circuito aberto!)';
    container.querySelector('#pilha-badge').textContent = `Pilha ${info.anode.sym}/${info.cathode.sym} • E°cel = +${info.fem.toFixed(2)} V`;
    container.querySelector('#pilha-fem').textContent = activeFem;
    container.querySelector('#pilha-fem').style.color = state.bridgeOn ? 'var(--accent-success)' : 'var(--accent-danger)';
    container.querySelector('#pilha-flow').textContent = state.bridgeOn ? `${info.anode.sym} (−) → ${info.cathode.sym} (+)` : 'TRAVADO (sem ponte!)';
    container.querySelector('#pilha-iupac').textContent = info.iupac;

    container.querySelector('#pilha-eqs').innerHTML = `
      <div style="color:var(--accent-rose);"><strong>Ânodo (−) Oxida:</strong> ${info.semiAn}</div>
      <div style="color:var(--accent-cyan);margin-top:4px;"><strong>Cátodo (+) Reduz:</strong> ${info.semiCat}</div>
      <div style="color:var(--if-green);margin-top:6px;border-top:1px solid var(--border);padding-top:5px;"><strong>Global:</strong> ${info.global}</div>
      <div style="color:var(--text-muted);margin-top:4px;">E°cel = (${info.cathode.E >= 0 ? '+' : ''}${info.cathode.E.toFixed(2)}) − (${info.anode.E >= 0 ? '+' : ''}${info.anode.E.toFixed(2)}) = +${info.fem.toFixed(2)} V</div>
    `;
  }

  function drawBeaker(c, x, y, w, h, solColor, label, ionLabel, roleLabel, isAnode, wear, metalColor, metalSym) {
    // Solution liquid
    c.fillStyle = solColor;
    c.fillRect(x + 4, y + 48, w - 8, h - 52);

    // Beaker glass walls
    c.strokeStyle = 'rgba(203,213,225,0.65)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y);
    c.stroke();

    // Metal plate (thins on anode, thickens on cathode!)
    const baseW = 26;
    const plateW = isAnode ? Math.max(10, baseW - wear * 12) : baseW + wear * 14;
    const plateX = x + (isAnode ? 38 : w - 64) + (baseW - plateW) / 2;
    const plateTop = y - 24;
    const plateH = h - 18;

    c.fillStyle = metalColor;
    c.fillRect(plateX, plateTop, plateW, plateH);
    c.strokeStyle = 'rgba(255,255,255,0.45)';
    c.lineWidth = 1.5;
    c.strokeRect(plateX, plateTop, plateW, plateH);

    // Deposit bumpy layer on cathode
    if (!isAnode && wear > 0.05) {
      c.fillStyle = metalColor;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.arc(plateX + (i % 2 === 0 ? 0 : plateW), y + 66 + i * 16, 3 + wear * 5, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Metal label
    c.fillStyle = '#090e1a';
    c.font = '800 13px JetBrains Mono, monospace';
    c.textAlign = 'center';
    c.fillText(metalSym, plateX + plateW / 2, y + 10);

    // Role & sign pill below beaker
    c.fillStyle = isAnode ? '#fda4af' : '#7dd3fc';
    c.font = '800 13px Inter, sans-serif';
    c.fillText(roleLabel, x + w / 2, y + h + 22);
    c.fillStyle = '#94a3b8';
    c.font = '600 11px Inter, sans-serif';
    c.fillText(isAnode ? 'Corrói (perde massa)' : 'Deposita (ganha massa)', x + w / 2, y + h + 38);

    // Floating ions inside beaker
    c.fillStyle = '#e2e8f0';
    c.font = '700 11px JetBrains Mono, monospace';
    c.fillText(ionLabel, x + w / 2 + (isAnode ? 26 : -26), y + h - 22);

    return { wireX: plateX + plateW / 2, wireY: plateTop };
  }

  function drawScene() {
    const W = canvas.width, H = canvas.height;
    const c = ctx;
    c.clearRect(0, 0, W, H);

    const info = getCellInfo();
    const running = !info.same && state.bridgeOn;
    if (running) {
      state.wear = Math.min(1, state.wear + 0.0008);
    }

    const eL = ELECTRODES[state.left];
    const eR = ELECTRODES[state.right];

    // Solution color fading if Cu2+ is being reduced!
    let solL = eL.solColor;
    let solR = eR.solColor;
    if (!info.same) {
      if (state.left === 'Cu' && !info.leftIsAnode) solL = `rgba(56,189,248,${Math.max(0.12, 0.48 - state.wear * 0.34)})`;
      if (state.right === 'Cu' && info.leftIsAnode) solR = `rgba(56,189,248,${Math.max(0.12, 0.48 - state.wear * 0.34)})`;
    }

    const pL = drawBeaker(
      c, 75, 195, 195, 165, solL, eL.name, `${eL.ion}(aq)`,
      info.same ? `${eL.sym} (Neutro)` : (info.leftIsAnode ? `ÂNODO (−) • Oxida` : `CÁTODO (+) • Reduz`),
      !info.same && info.leftIsAnode, state.wear, eL.metalColor, eL.sym
    );

    const pR = drawBeaker(
      c, 450, 195, 195, 165, solR, eR.name, `${eR.ion}(aq)`,
      info.same ? `${eR.sym} (Neutro)` : (!info.leftIsAnode ? `ÂNODO (−) • Oxida` : `CÁTODO (+) • Reduz`),
      !info.same && !info.leftIsAnode, state.wear, eR.metalColor, eR.sym
    );

    // External Wire
    const wireTopY = 66;
    c.strokeStyle = '#94a3b8';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(pL.wireX, pL.wireY);
    c.lineTo(pL.wireX, wireTopY);
    c.lineTo(pR.wireX, wireTopY);
    c.lineTo(pR.wireX, pR.wireY);
    c.stroke();

    // Voltmeter / Lamp in the middle of top wire
    const midX = W / 2;
    if (running) {
      const brightness = Math.min(1, 0.35 + info.fem / 4.5);
      const glow = c.createRadialGradient(midX, wireTopY, 6, midX, wireTopY, 55 * brightness + 16);
      glow.addColorStop(0, `rgba(250, 204, 21, ${0.85 * brightness})`);
      glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      c.fillStyle = glow;
      c.beginPath(); c.arc(midX, wireTopY, 65, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#0f172a';
    c.strokeStyle = running ? '#facc15' : '#475569';
    c.lineWidth = 3;
    c.beginPath(); c.arc(midX, wireTopY, 30, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = running ? '#fde047' : '#64748b';
    c.font = '800 13px JetBrains Mono, monospace';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(running ? `+${info.fem.toFixed(2)}V` : '0.00V', midX, wireTopY);

    // Salt Bridge (inverted U tube)
    if (state.bridgeOn) {
      c.save();
      c.strokeStyle = 'rgba(226,232,240,0.45)';
      c.lineWidth = 28;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(235, 290); c.lineTo(235, 160); c.lineTo(485, 160); c.lineTo(485, 290);
      c.stroke();
      c.strokeStyle = 'rgba(56,189,248,0.22)';
      c.lineWidth = 22;
      c.stroke();
      c.restore();

      c.fillStyle = '#e2e8f0';
      c.font = '700 11px Inter, sans-serif';
      c.textAlign = 'center';
      c.fillText('Ponte Salina (K₂SO₄)', midX, 138);

      // Animated ions inside Salt Bridge!
      // Cations (K+) move toward Cathode; Anions (SO4 2-) move toward Anode!
      if (running) {
        const catDir = info.dir; // +1 means cathode is right
        const shiftK = ((state.t * 32) % 160) - 80;
        const kx = midX + shiftK * catDir;
        const sx = midX - shiftK * catDir;

        c.fillStyle = '#38bdf8'; c.font = '800 11px JetBrains Mono, monospace';
        c.fillText(catDir > 0 ? 'K⁺ →' : '← K⁺', kx, 155);
        c.fillStyle = '#fbbf24';
        c.fillText(catDir > 0 ? '← SO₄²⁻' : 'SO₄²⁻ →', sx, 168);
      }
    } else {
      c.fillStyle = 'rgba(244,63,94,0.18)';
      c.strokeStyle = '#f43f5e';
      c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(245, 135, 230, 44, 10); c.fill(); c.stroke();
      c.fillStyle = '#fda4af'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText('⚠️ Ponte Salina Removida!', midX, 153);
      c.font = '600 10px Inter, sans-serif';
      c.fillText('Sem equilíbrio de cargas a pilha PARA!', midX, 169);
    }

    // Animated electrons along top wire & ions detaching/attaching!
    if (running) {
      const xStart = info.dir > 0 ? pL.wireX : pR.wireX;
      const xEnd = info.dir > 0 ? pR.wireX : pL.wireX;
      const totalLen = Math.abs(xEnd - xStart);

      for (let i = 0; i < 8; i++) {
        const prog = ((state.t * 0.45 + i / 8) % 1);
        const ex = xStart + (xEnd - xStart) * prog;
        if (Math.abs(ex - midX) < 30) continue; // behind voltmeter
        c.save();
        c.shadowColor = '#38bdf8'; c.shadowBlur = 10;
        c.beginPath(); c.arc(ex, wireTopY, 5.5, 0, Math.PI * 2);
        c.fillStyle = '#38bdf8'; c.fill();
        c.restore();
      }

      // Direction label above wire
      c.fillStyle = '#7dd3fc'; c.font = '800 12px Inter, sans-serif'; c.textAlign = 'center';
      c.fillText(info.dir > 0 ? 'Fluxo de elétrons (e⁻) ────────►' : '◄──────── Fluxo de elétrons (e⁻)', midX, 24);

      // Ion animation inside beakers (anode releases ions, cathode pulls ions)
      const anX = info.leftIsAnode ? 145 : 570;
      const catX = info.leftIsAnode ? 570 : 145;
      for (let i = 0; i < 3; i++) {
        const p = (state.t * 0.6 + i / 3) % 1;
        // Detaching from anode
        const ax = anX + (info.leftIsAnode ? 1 : -1) * p * 60;
        const ay = 265 + i * 26;
        c.beginPath(); c.arc(ax, ay, 8, 0, Math.PI * 2);
        c.fillStyle = `rgba(244,63,94,${1 - p * 0.7})`; c.fill();
        c.fillStyle = '#fff'; c.font = '700 8px sans-serif'; c.fillText('+', ax, ay);

        // Attaching to cathode
        const cx = catX + (info.leftIsAnode ? -1 : 1) * (1 - p) * 60;
        const cy = 265 + i * 26;
        c.beginPath(); c.arc(cx, cy, 8, 0, Math.PI * 2);
        c.fillStyle = `rgba(56,189,248,${0.3 + p * 0.7})`; c.fill();
        c.fillStyle = '#fff'; c.fillText('+', cx, cy);
      }
    }
  }

  function loop() {
    if (!state.active) return;
    state.t += 0.025;
    if (ctx) drawScene();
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
