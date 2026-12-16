window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.labs.tabela = (function () {
  // Elementos-chave para o curso (Períodos 1–4 completos + destaques dos períodos 5–6 usados nos slides!)
  // cat: 'h' (Hidrogênio = tratado como Ametal!), 'metal', 'trans', 'ametal', 'nobre'
  const ELEMENTS = [
    // Período 1
    { z: 1,  sym: 'H',  name: 'Hidrogênio', row: 1, col: 1,  cat: 'h',      fam: 'Especial (trate como Ametal!)', val: '1 e⁻', ion: 'H⁺ ou H⁻', bond: 'Compartilha 1 e⁻ (covalente com ametais) ou recebe 1 e⁻ de metais (hidretos).', tip: 'Simplificação prática: apesar de morar no canto esquerdo por ter Z=1, nas ligações trate o H como AMETAL!' },
    { z: 2,  sym: 'He', name: 'Hélio',      row: 1, col: 18, cat: 'nobre',  fam: '8A (Gás Nobre)', val: '2 e⁻ (cheio!)', ion: 'Não forma íon', bond: 'Estável sozinho! Pela TOM, He₂ tem OL = 0 e NÃO existe.', tip: 'Único gás nobre que fecha estabilidade com 2 elétrons (1ª camada).' },
    // Período 2
    { z: 3,  sym: 'Li', name: 'Lítio',      row: 2, col: 1,  cat: 'metal',  fam: '1A (Metal Alcalino)', val: '1 e⁻', ion: 'Li⁺ (+1)', bond: 'Doa 1 e⁻ fácil → ligação Iônica (ex.: LiF, Li₂O).', tip: 'Menor E°red da tabela (−3,05 V) → fortíssimo redutor e base das baterias de celular/carros elétricos!' },
    { z: 4,  sym: 'Be', name: 'Berílio',    row: 2, col: 2,  cat: 'metal',  fam: '2A (Alcalino-Terroso)', val: '2 e⁻', ion: 'Be²⁺ (+2)', bond: 'Forma BeCl₂ linear (180°).', tip: 'Família 2A sempre tem 2 elétrons na última camada.' },
    { z: 5,  sym: 'B',  name: 'Boro',       row: 2, col: 13, cat: 'ametal', fam: '3A (Fronteira)', val: '3 e⁻', ion: 'Compartilha', bond: 'Faz ligações covalentes como BF₃ (trigonal plana, 120°).', tip: 'Começa a "escadinha" que separa Metais (esquerda) de Ametais (direita)!' },
    { z: 6,  sym: 'C',  name: 'Carbono',    row: 2, col: 14, cat: 'ametal', fam: '4A (Ametal)', val: '4 e⁻', ion: 'Compartilha 4', bond: 'Faz 4 ligações covalentes (sp³, sp² ou sp) formando cadeias!', tip: 'Base da química orgânica, grafite (condutor) e diamante (isolante, gap = 530 kJ/mol).' },
    { z: 7,  sym: 'N',  name: 'Nitrogênio', row: 2, col: 15, cat: 'ametal', fam: '5A (Ametal)', val: '5 e⁻', ion: 'N³⁻ (−3)', bond: 'Precisa de 3 e⁻ → faz ligação tripla no N₂ ou 3 simples + 1 par livre no NH₃.', tip: '3º elemento mais eletronegativo (F-O-N!).' },
    { z: 8,  sym: 'O',  name: 'Oxigênio',   row: 2, col: 16, cat: 'ametal', fam: '6A (Calcogênio)', val: '6 e⁻', ion: 'O²⁻ (−2)', bond: 'Precisa de 2 e⁻ → O=O (paramagnético na TOM!) e H₂O (angular 104,5°).', tip: '2º mais eletronegativo! NOX quase sempre −2 (exceto peróxidos −1 e OF₂ +2).' },
    { z: 9,  sym: 'F',  name: 'Flúor',      row: 2, col: 17, cat: 'ametal', fam: '7A (Halogênio)', val: '7 e⁻', ion: 'F⁻ (−1)', bond: 'O maior "ladrão de elétrons" da tabela! Precisa só de 1 e⁻.', tip: 'NOX SEMPRE −1 em qualquer composto e maior E°red (+2,87 V)!' },
    { z: 10, sym: 'Ne', name: 'Neônio',     row: 2, col: 18, cat: 'nobre',  fam: '8A (Gás Nobre)', val: '8 e⁻ (octeto!)', ion: 'Não forma íon', bond: 'Inerte — modelo de estabilidade da Regra do Octeto.', tip: 'Usado nos letreiros luminosos neon.' },
    // Período 3
    { z: 11, sym: 'Na', name: 'Sódio',      row: 3, col: 1,  cat: 'metal',  fam: '1A (Metal Alcalino)', val: '1 e⁻', ion: 'Na⁺ (+1)', bond: 'Doa 1 e⁻ para o Cl → sal de cozinha NaCl (ligação iônica).', tip: 'Na eletrólise aquosa, Na⁺ perde para a água! Só vira Na metálico na eletrólise ÍGNEA.' },
    { z: 12, sym: 'Mg', name: 'Magnésio',   row: 3, col: 2,  cat: 'metal',  fam: '2A (Alcalino-Terroso)', val: '2 e⁻', ion: 'Mg²⁺ (+2)', bond: 'Doa 2 e⁻ (MgO tem energia de rede gigante: 3795 kJ/mol).', tip: 'Super usado como METAL DE SACRIFÍCIO (E° = −2,30 V) para proteger ferro!' },
    { z: 13, sym: 'Al', name: 'Alumínio',   row: 3, col: 13, cat: 'metal',  fam: '3A (Metal)', val: '3 e⁻', ion: 'Al³⁺ (+3)', bond: 'Doa 3 e⁻ → NOX fixo +3 (Al₂O₃ = bauxita).', tip: 'Obtido industrialmente pela eletrólise da bauxita (Al₂O₃).' },
    { z: 14, sym: 'Si', name: 'Silício',    row: 3, col: 14, cat: 'ametal', fam: '4A (Semicondutor)', val: '4 e⁻', ion: 'Compartilha 4', bond: 'Rede covalente como o carbono, mas com Band Gap pequeno!', tip: 'Estrela da Eng. da Computação: Band Gap = 106 kJ/mol (~1,1 eV) → base dos processadores!' },
    { z: 15, sym: 'P',  name: 'Fósforo',    row: 3, col: 15, cat: 'ametal', fam: '5A (Ametal)', val: '5 e⁻', ion: 'P³⁻ ou +5', bond: 'Como está no 3º período (tem orbital 3d), expande o octeto em PCl₅ (sp³d)!', tip: 'Exemplo obrigatório do slide 25: 5 orbitais híbridos sp³d.' },
    { z: 16, sym: 'S',  name: 'Enxofre',    row: 3, col: 16, cat: 'ametal', fam: '6A (Calcogênio)', val: '6 e⁻', ion: 'S²⁻ ou +6', bond: 'Expande o octeto em SF₆ (sp³d², octaédrica) e faz ressonância em SO₃!', tip: 'NOX = −2 sem oxigênio; +6 em H₂SO₄ e SO₄²⁻.' },
    { z: 17, sym: 'Cl', name: 'Cloro',      row: 3, col: 17, cat: 'ametal', fam: '7A (Halogênio)', val: '7 e⁻', ion: 'Cl⁻ (−1)', bond: 'Recebe 1 e⁻ de metais (NaCl, CaCl₂) ou compartilha 1 par (Cl₂, HCl).', tip: 'Na eletrólise do NaCl, Cl⁻ vence a água e libera gás Cl₂ no ânodo (+).' },
    { z: 18, sym: 'Ar', name: 'Argônio',    row: 3, col: 18, cat: 'nobre',  fam: '8A (Gás Nobre)', val: '8 e⁻', ion: 'Não forma íon', bond: 'Inerte — base [Ar] da notação eletrônica dos metais de transição.', tip: 'Compõe ~1% do ar que respiramos.' },
    // Período 4 (completo com os 10 metais de transição dos slides!)
    { z: 19, sym: 'K',  name: 'Potássio',   row: 4, col: 1,  cat: 'metal',  fam: '1A (Alcalino)', val: '1 e⁻', ion: 'K⁺ (+1)', bond: 'Doa 1 e⁻ → muito reativo (E° = −2,93 V).', tip: 'K₂SO₄ é o sal clássico usado na Ponte Salina da pilha de Daniell!' },
    { z: 20, sym: 'Ca', name: 'Cálcio',     row: 4, col: 2,  cat: 'metal',  fam: '2A (Alcalino-Terroso)', val: '2 e⁻', ion: 'Ca²⁺ (+2)', bond: 'Doa 2 e⁻ → forma CaCl₂ e CaF₂.', tip: 'NOX sempre fixo +2 em compostos.' },
    { z: 21, sym: 'Sc', name: 'Escândio',   row: 4, col: 3,  cat: 'trans',  fam: 'Transição (d¹s²)', val: '3d¹ 4s²', ion: 'Sc³⁺', bond: 'Metal de transição — ScN tem energia de rede recorde (7547 kJ/mol).', tip: 'Primeiro elemento do bloco d.' },
    { z: 22, sym: 'Ti', name: 'Titânio',    row: 4, col: 4,  cat: 'trans',  fam: 'Transição (d²s²)', val: '3d² 4s²', ion: 'Ti²⁺ a Ti⁴⁺', bond: 'Leve e super resistente à corrosão (próteses e foguetes — Slide 19 Esteq).', tip: 'Produzido pela redução de TiCl₄ com Mg fundido.' },
    { z: 23, sym: 'V',  name: 'Vanádio',    row: 4, col: 5,  cat: 'trans',  fam: 'Transição (d³s²)', val: '3d³ 4s²', ion: '+2 a +5', bond: 'Múltiplos estados de oxidação coloridos.', tip: '3 elétrons desemparelhados → paramagnético.' },
    { z: 24, sym: 'Cr', name: 'Cromo',      row: 4, col: 6,  cat: 'trans',  fam: 'EXCEÇÃO! (d⁵s¹)', val: '3d⁵ 4s¹', ion: 'Cr³⁺ / +6', bond: 'EXCEÇÃO DOS SLIDES! Promove 1 e⁻ do 4s para ficar 3d⁵ (semipreenchido estável).', tip: 'Em Cr₂O₇²⁻ seu NOX é +6; E°red(Cr³⁺/Cr) = −0,74 V.' },
    { z: 25, sym: 'Mn', name: 'Manganês',   row: 4, col: 7,  cat: 'trans',  fam: 'Transição (d⁵s²)', val: '3d⁵ 4s²', ion: '+2 a +7', bond: 'NOX até +7 no permanganato (MnO₄⁻)!', tip: 'Extraído da pirolusita (MnO₂).' },
    { z: 26, sym: 'Fe', name: 'Ferro',      row: 4, col: 8,  cat: 'trans',  fam: 'Transição (d⁶s²)', val: '3d⁶ 4s²', ion: 'Fe²⁺ / Fe³⁺', bond: 'Forma ferrugem (Fe₂O₃·xH₂O). E°red = −0,44 V.', tip: 'Protegido por galvanização (Zn) ou metal de sacrifício (Mg/Zn)!' },
    { z: 27, sym: 'Co', name: 'Cobalto',    row: 4, col: 9,  cat: 'trans',  fam: 'Transição (d⁷s²)', val: '3d⁷ 4s²', ion: 'Co²⁺ / Co³⁺', bond: 'Presente no óxido LiCoO₂ das baterias de Íon-Lítio!', tip: 'Paramagnético (3 e⁻ desemparelhados).' },
    { z: 28, sym: 'Ni', name: 'Níquel',     row: 4, col: 10, cat: 'trans',  fam: 'Transição (d⁸s²)', val: '3d⁸ 4s²', ion: 'Ni²⁺', bond: 'Usado nas baterias recarregáveis de Ni-Cd (1,4 V).', tip: 'E°red = −0,25 V.' },
    { z: 29, sym: 'Cu', name: 'Cobre',      row: 4, col: 11, cat: 'trans',  fam: 'EXCEÇÃO! (d¹⁰s¹)', val: '3d¹⁰ 4s¹', ion: 'Cu⁺ / Cu²⁺', bond: 'EXCEÇÃO DOS SLIDES (3d¹⁰4s¹)! Cátodo (+) da Pilha de Daniell (E° = +0,34 V).', tip: 'Solução de Cu²⁺ é AZUL! 17% do peso do lixo de computadores é cobre.' },
    { z: 30, sym: 'Zn', name: 'Zinco',      row: 4, col: 12, cat: 'trans',  fam: 'Transição (d¹⁰s²)', val: '3d¹⁰ 4s²', ion: 'Zn²⁺ (+2 fixo)', bond: 'Ânodo (−) da Pilha de Daniell (E° = −0,76 V) e metal de sacrifício!', tip: 'Todos os elétrons emparelhados → DIAMAGNÉTICO!' },
    { z: 31, sym: 'Ga', name: 'Gálio',      row: 4, col: 13, cat: 'metal',  fam: '3A (Metal)', val: '3 e⁻', ion: 'Ga³⁺', bond: 'Pseudogás-nobre (slide 10); usado em LEDs e semicondutores GaAs.', tip: 'Derrete na palma da mão (PF = 29,8 °C)!' },
    { z: 32, sym: 'Ge', name: 'Germânio',   row: 4, col: 14, cat: 'ametal', fam: '4A (Semicondutor)', val: '4 e⁻', ion: 'Compartilha 4', bond: 'Semicondutor clássico do slide 46 (Band Gap = 64 kJ/mol)!', tip: 'Foi o material do primeiro transistor da história (1947).' },
    { z: 33, sym: 'As', name: 'Arsênio',    row: 4, col: 15, cat: 'ametal', fam: '5A (Ametal/Semim.)', val: '5 e⁻', ion: '−3 / +3 / +5', bond: 'Usado como dopante tipo-n em chips de silício.', tip: 'Fica na "escadinha" divisória.' },
    { z: 34, sym: 'Se', name: 'Selênio',    row: 4, col: 16, cat: 'ametal', fam: '6A (Calcogênio)', val: '6 e⁻', ion: 'Se²⁻ (−2)', bond: 'Recebe ou compartilha 2 elétrons.', tip: 'Sua condutividade aumenta com luz (usado em fotocélulas).' },
    { z: 35, sym: 'Br', name: 'Bromo',      row: 4, col: 17, cat: 'ametal', fam: '7A (Halogênio)', val: '7 e⁻', ion: 'Br⁻ (−1)', bond: 'Único ametal LÍQUIDO a temperatura ambiente!', tip: 'NOX = −1 exceto com O ou F.' },
    { z: 36, sym: 'Kr', name: 'Criptônio',  row: 4, col: 18, cat: 'nobre',  fam: '8A (Gás Nobre)', val: '8 e⁻', ion: 'Não forma íon', bond: 'Estável com octeto completo.', tip: 'Usado em lâmpadas de alta intensidade.' },
    // Destaques importantes dos Períodos 5 e 6 usados na prova!
    { z: 47, sym: 'Ag', name: 'Prata',      row: 5, col: 11, cat: 'trans',  fam: 'Metal Nobre', val: '4d¹⁰ 5s¹', ion: 'Ag⁺ (+1 fixo)', bond: 'Alto E°red (+0,80 V) → reduz fácil (Slide 5: fio de Cu em Ag⁺)!', tip: 'Melhor condutor elétrico da natureza; presente em placas de PC.' },
    { z: 48, sym: 'Cd', name: 'Cádmio',     row: 5, col: 12, cat: 'trans',  fam: 'Transição', val: '4d¹⁰ 5s²', ion: 'Cd²⁺ (+2 fixo)', bond: 'Ânodo da bateria Ni-Cd (E°red = −0,40 V).', tip: 'NOX fixo +2 (Slide 8 de Eletroquímica).' },
    { z: 50, sym: 'Sn', name: 'Estanho',    row: 5, col: 14, cat: 'metal',  fam: '4A (Metal)', val: '4 e⁻', ion: 'Sn²⁺ / Sn⁴⁺', bond: 'Usado na solda eletrônica e no exercício da pilha Cr/Sn (Slide 20)!', tip: 'E°red(Sn²⁺/Sn) ≈ −0,14 V.' },
    { z: 53, sym: 'I',  name: 'Iodo',       row: 5, col: 17, cat: 'ametal', fam: '7A (Halogênio)', val: '7 e⁻', ion: 'I⁻ (−1)', bond: 'Sólido roxo que sublima fácil; forma I₂.', tip: 'Usado no exercício de rendimento do tiossulfato (Slide 18).' },
    { z: 55, sym: 'Cs', name: 'Césio',      row: 6, col: 1,  cat: 'metal',  fam: '1A (Alcalino)', val: '1 e⁻', ion: 'Cs⁺ (+1)', bond: 'Íon gigante → CsI tem baixa energia de rede (600 kJ/mol).', tip: 'Um dos metais mais reativos; define o segundo nos relógios atômicos.' },
    { z: 56, sym: 'Ba', name: 'Bário',      row: 6, col: 2,  cat: 'metal',  fam: '2A (Alcalino-Terroso)', val: '2 e⁻', ion: 'Ba²⁺ (+2)', bond: 'Forma peróxido BaO₂ (O = −1) e hidreto BaH₂ (H = −1).', tip: 'Ambas exceções de NOX do slide 8!' },
    { z: 79, sym: 'Au', name: 'Ouro',       row: 6, col: 11, cat: 'trans',  fam: 'Metal Nobre', val: '5d¹⁰ 6s¹', ion: 'Au³⁺ / Au⁺', bond: 'Altíssimo E°red (+1,50 V)! Não enferruja → revestimento de chips e pilha Au/Li (+4,55 V)!', tip: '1 tonelada de computadores tem 200–300 g de Ouro recuperáveis por eletrólise!' },
    { z: 82, sym: 'Pb', name: 'Chumbo',     row: 6, col: 14, cat: 'metal',  fam: '4A (Metal)', val: '4 e⁻', ion: 'Pb²⁺ / Pb⁴⁺', bond: 'Base da Bateria Automotiva (Pb + PbO₂ → 6 células = 12 V)!', tip: 'E°red(Pb²⁺/Pb) = −0,13 V.' }
  ];

  let filter = 'all';
  let selectedZ = 1;

  function render(container) {
    const sel = ELEMENTS.find(e => e.z === selectedZ) || ELEMENTS[0];
    const catLabels = {
      h: 'AMETAL (Simplificado p/ Ligações!)',
      metal: 'METAL (Tende a DOAR e⁻ → Cátion +)',
      trans: 'METAL DE TRANSIÇÃO (Bloco d — Múltiplos NOX)',
      ametal: 'AMETAL (Tende a GANHAR ou COMPARTILHAR e⁻)',
      nobre: 'GÁS NOBRE (8 e⁻ — Já é Estável!)'
    };

    // Build 6x18 grid cells
    let gridHtml = '';
    for (let r = 1; r <= 6; r++) {
      for (let c = 1; c <= 18; c++) {
        const el = ELEMENTS.find(e => e.row === r && e.col === c);
        if (!el) {
          gridHtml += `<div style="min-height:46px;"></div>`;
          continue;
        }
        const matches =
          filter === 'all' ||
          (filter === 'metal' && (el.cat === 'metal' || el.cat === 'trans')) ||
          (filter === 'ametal' && (el.cat === 'ametal' || el.cat === 'h')) ||
          (filter === 'trans' && el.cat === 'trans') ||
          (filter === 'nobre' && el.cat === 'nobre');

        gridHtml += `
          <div class="pt-cell pt-${el.cat} ${el.z === selectedZ ? 'selected' : ''} ${matches ? '' : 'dimmed'}" data-z="${el.z}" title="${el.name}">
            <div class="pt-z">${el.z}</div>
            <div class="pt-sym">${el.sym}</div>
            <div class="pt-val">${el.cat === 'h' ? 'AMETAL' : el.fam.split(' ')[0]}</div>
          </div>
        `;
      }
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom:14px;padding:14px 16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
          <div class="preset-pills" id="pt-filters">
            <button class="preset-btn ${filter === 'all' ? 'active' : ''}" data-ptf="all">🗺️ Mostrar Todos</button>
            <button class="preset-btn ${filter === 'metal' ? 'active' : ''}" data-ptf="metal">⚙️ Metais (Esquerda & Centro)</button>
            <button class="preset-btn ${filter === 'ametal' ? 'active' : ''}" data-ptf="ametal">💨 Ametais + Hidrogênio (H)</button>
            <button class="preset-btn ${filter === 'trans' ? 'active' : ''}" data-ptf="trans">⚡ Metais de Transição (Cr, Cu, Fe...)</button>
            <button class="preset-btn ${filter === 'nobre' ? 'active' : ''}" data-ptf="nobre">👑 Gases Nobres (8A)</button>
          </div>
          <span class="pill pill-lig">Clique em qualquer quadrado!</span>
        </div>

        <div class="pt-grid">${gridHtml}</div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:0.78rem;margin-top:8px;color:var(--text-muted);font-weight:700;">
          <span>🟧 Metais Representativos (1A–3A)</span>
          <span>🟨 Metais de Transição (Bloco d)</span>
          <span>🟦 Ametais + <strong>H (tratado como Ametal!)</strong></span>
          <span>🟪 Gases Nobres (Estáveis)</span>
        </div>
      </div>

      <div class="card" style="border-left:5px solid var(--if-green);">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="pt-cell pt-${sel.cat}" style="width:68px;height:68px;cursor:default;transform:none;">
              <div class="pt-z">Z = ${sel.z}</div>
              <div class="pt-sym" style="font-size:1.55rem;">${sel.sym}</div>
            </div>
            <div>
              <h3 style="margin:0;font-size:1.3rem;">${sel.name} (${sel.sym})</h3>
              <span class="pill pill-if" style="margin-top:4px;">${catLabels[sel.cat]}</span>
            </div>
          </div>
          <div class="readout-grid" style="min-width:290px;">
            <div class="readout-box"><div class="readout-label">Família / Valência</div><div class="readout-val" style="font-size:.86rem;">${sel.fam} • ${sel.val}</div></div>
            <div class="readout-box"><div class="readout-label">Íon / NOX Comum</div><div class="readout-val" style="font-size:.86rem;color:var(--if-green);">${sel.ion}</div></div>
          </div>
        </div>
        <p style="margin:0 0 8px;font-size:.92rem;"><strong>🔗 Como se comporta nas ligações:</strong> ${sel.bond}</p>
        <div class="lab-explain"><strong>💡 Dica / Macete de Prova:</strong> ${sel.tip}</div>
      </div>
    `;

    container.querySelectorAll('[data-ptf]').forEach(btn => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.ptf;
        render(container);
      });
    });

    container.querySelectorAll('.pt-cell[data-z]').forEach(cell => {
      cell.addEventListener('click', () => {
        selectedZ = Number(cell.dataset.z);
        render(container);
      });
    });
  }

  return {
    mount(container) {
      filter = 'all';
      render(container);
    },
    unmount() {}
  };
})();
