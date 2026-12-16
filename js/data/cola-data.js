window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.data.cola = [
  /* ===================== BASE: TABELA PERIÓDICA ===================== */
  {
    id: 'cola-tabela',
    category: 'base',
    theme: 'if',
    title: 'Tabela Periódica: Metais, Ametais (+H) & Macetes',
    tag: 'Base Obrigatória',
    fullSpan: true,
    html: `
      <div class="grid-2">
        <div>
          <div class="mnemonic-banner">Regra de Ouro: <strong>Esquerda & Centro = <span class="mem-secret">METAIS (doam e<sup>−</sup> → +)</span></strong> &nbsp;|&nbsp; <strong>Canto Sup. Direito + H = <span class="mem-secret">AMETAIS (ganham/compartilham)</span></strong></div>
          <ul style="font-size:.86rem;margin:6px 0;padding-left:18px;">
            <li><strong>Nº da Família (1A a 8A)</strong> = <span class="mem-secret">nº de elétrons na Camada de Valência</span>!</li>
            <li><strong>Hidrogênio (H):</strong> simplifique — trate-o sempre como <span class="mem-secret">AMETAL</span>!</li>
            <li><strong>Gases Nobres (8A):</strong> já têm <span class="mem-secret">8 e<sup>−</sup> (ou 2 no He)</span> → estáveis.</li>
            <li><strong>CÁ<u>T</u>ION (+)</strong> = perdeu e<sup>−</sup> | <strong>ÂNION (−)</strong> = ganhou e<sup>−</sup>.</li>
          </ul>
        </div>
        <div>
          <div class="formula-box amber" style="margin-top:0;">Eletronegatividade (Ametais "fominhas"):<br><span class="mem-secret">F &gt; O &gt; N &gt; Cl &gt; Br &gt; I &gt; S &gt; C &gt; P &gt; H</span><br><small style="font-weight:500;">"Fui Ontem No Clube, Brasil Investiu Só Com Prata Hoje"</small></div>
          <p style="font-size:.83rem;margin:4px 0 0;"><strong>Cargas fixas da Tabela:</strong> 1A (<span class="mem-secret">+1</span>) | 2A (<span class="mem-secret">+2</span>) | Al (<span class="mem-secret">+3</span>) | 6A (<span class="mem-secret">−2</span>) | 7A (<span class="mem-secret">−1</span>).</p>
        </div>
      </div>
    `
  },
  /* ===================== LIGAÇÕES QUÍMICAS ===================== */
  {
    id: 'cola-tipos-lig',
    category: 'lig',
    theme: 'lig',
    title: 'Os 3 Tipos de Ligação (Resumo Relâmpago)',
    tag: 'Ligações',
    html: `
      <table class="chem-table">
        <thead>
          <tr><th>Tipo</th><th>Quem liga?</th><th>O que faz com e⁻?</th><th>Estrutura / Prop.</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Iônica</strong></td>
            <td>Metal + Ametal</td>
            <td><span class="mem-secret">Transfere e⁻</span> (cátion + / ânion −)</td>
            <td>Retículo cristalino; alto PF; conduz fundido/aquoso</td>
          </tr>
          <tr>
            <td><strong>Covalente</strong></td>
            <td>Ametal + Ametal (ou H)</td>
            <td><span class="mem-secret">Compartilha pares de e⁻</span></td>
            <td>Moléculas discretas (ou redes como diamante)</td>
          </tr>
          <tr>
            <td><strong>Metálica</strong></td>
            <td>Metal + Metal</td>
            <td><span class="mem-secret">Deslocaliza (mar de e⁻ / bandas)</span></td>
            <td>Conduz calor/eletricidade sólido; maleável</td>
          </tr>
        </tbody>
      </table>
      <div class="formula-box">Energia de Rede ↑ quando: <span class="mem-secret">Carga dos íons ↑</span> e <span class="mem-secret">Raio iônico ↓</span> (Ex.: MgO 3795 &gt; NaCl 788 kJ/mol)</div>
    `
  },
  {
    id: 'cola-excecoes',
    category: 'lig',
    theme: 'lig',
    title: 'Exceções que Caem na Prova (Transição & Octeto)',
    tag: 'Pegadinha',
    html: `
      <ul>
        <li><strong>Metais de Transição (preenchimento s antes de d):</strong> duas exceções obrigatórias dos slides:
          <div class="formula-box">Cr (Z=24): <span class="mem-secret">[Ar] 3d<sup>5</sup> 4s<sup>1</sup></span> (orbital d semipreenchido = mais estável)<br>Cu (Z=29): <span class="mem-secret">[Ar] 3d<sup>10</sup> 4s<sup>1</sup></span> (orbital d completo = mais estável)</div>
        </li>
        <li><strong>Octeto Expandido (a partir do 3º período — têm orbital d vazio):</strong>
          <ul>
            <li><strong>Fósforo (PCl<sub>5</sub>):</strong> <span class="mem-secret">5 orbitais sp<sup>3</sup>d</span> → Bipirâmide trigonal (10 e⁻)</li>
            <li><strong>Enxofre (SF<sub>6</sub>):</strong> <span class="mem-secret">6 orbitais sp<sup>3</sup>d<sup>2</sup></span> → Octaédrica (12 e⁻)</li>
          </ul>
        </li>
        <li><strong>Ciclo de Born-Haber:</strong> a causa real da ligação iônica é a <span class="mem-secret">diminuição de energia total (ΔH°<sub>total</sub> &lt; 0)</span>, dominada pela energia de rede (ex.: LiF = −594,1 kJ).</li>
      </ul>
    `
  },
  {
    id: 'cola-covalente',
    category: 'lig',
    theme: 'lig',
    title: 'Ordem, Comprimento, Força & Ligações σ / π',
    tag: 'Covalente',
    html: `
      <div class="mnemonic-banner">Quanto MAIOR a Ordem de Ligação (1 → 2 → 3): <span class="mem-secret">MENOR o comprimento</span> e <span class="mem-secret">MAIOR a energia (força)</span>!</div>
      <table class="chem-table">
        <thead><tr><th>Ligação</th><th>Composição σ / π</th><th>Exemplo C–C</th><th>Hibridização (C)</th></tr></thead>
        <tbody>
          <tr><td>Simples (–)</td><td><span class="mem-secret">1 σ</span></td><td>154 pm | 370 kJ/mol</td><td><span class="mem-secret">sp<sup>3</sup></span></td></tr>
          <tr><td>Dupla (=)</td><td><span class="mem-secret">1 σ + 1 π</span></td><td>137 pm | 699 kJ/mol</td><td><span class="mem-secret">sp<sup>2</sup></span> (1 orbital p livre)</td></tr>
          <tr><td>Tripla (≡)</td><td><span class="mem-secret">1 σ + 2 π</span></td><td>120 pm | 960 kJ/mol</td><td><span class="mem-secret">sp</span> (2 orbitais p livres)</td></tr>
        </tbody>
      </table>
      <p style="font-size:.82rem;color:var(--text-muted);margin:0;"><strong>Curva de H<sub>2</sub>:</strong> vale mínimo em <span class="mem-secret">74 pm</span> e <span class="mem-secret">−436 kJ/mol</span>. <strong>Ressonância:</strong> elétrons π circulam por ligações alternadas sem mover núcleos (ex.: SO<sub>3</sub>, anel aromático).</p>
    `
  },
  {
    id: 'cola-hibrid',
    category: 'lig',
    theme: 'lig',
    title: 'Tabela Mestre: Hibridização × VSEPR × Ângulos',
    tag: 'Decoreba #1',
    html: `
      <table class="chem-table">
        <thead><tr><th>Nuvens</th><th>Hibrid.</th><th>Geometria (0 pares livres)</th><th>Ângulo</th><th>Com pares livres (extra)</th></tr></thead>
        <tbody>
          <tr><td>2</td><td><span class="mem-secret">sp</span></td><td>Linear (CO<sub>2</sub>, C<sub>2</sub>H<sub>2</sub>)</td><td><span class="mem-secret">180°</span></td><td>—</td></tr>
          <tr><td>3</td><td><span class="mem-secret">sp<sup>2</sup></span></td><td>Trigonal plana (BF<sub>3</sub>, SO<sub>3</sub>)</td><td><span class="mem-secret">120°</span></td><td>1 par livre: Angular (&lt;120°)</td></tr>
          <tr><td>4</td><td><span class="mem-secret">sp<sup>3</sup></span></td><td>Tetraédrica (CH<sub>4</sub>)</td><td><span class="mem-secret">109,5° (109°28')</span></td><td>1 par: Piramidal (NH<sub>3</sub>, 107°)<br>2 pares: Angular (H<sub>2</sub>O, 104,5°)</td></tr>
          <tr><td>5</td><td><span class="mem-secret">sp<sup>3</sup>d</span></td><td>Bipiramidal trigonal (PCl<sub>5</sub>)</td><td><span class="mem-secret">90° e 120°</span></td><td>—</td></tr>
          <tr><td>6</td><td><span class="mem-secret">sp<sup>3</sup>d<sup>2</sup></span></td><td>Octaédrica (SF<sub>6</sub>)</td><td><span class="mem-secret">90°</span></td><td>—</td></tr>
        </tbody>
      </table>
      <p style="font-size:.8rem;color:var(--text-muted);margin:0;">Regra rápida: conte <strong>átomos ligados + pares isolados</strong> ao redor do átomo central = nº de orbitais híbridos!</p>
    `
  },
  {
    id: 'cola-tom',
    category: 'lig',
    theme: 'tom',
    title: 'TOM (Orbital Molecular) & Magnetismo',
    tag: 'TOM',
    html: `
      <div class="formula-box tom">Ordem de Ligação (OL) = <span class="mem-secret">(e<sup>−</sup> Ligantes − e<sup>−</sup> Antiligantes) / 2</span></div>
      <ul>
        <li><strong>Ligante (σ / π):</strong> interferência <span class="mem-secret">construtiva</span> (soma das ondas), menor energia, estabiliza.</li>
        <li><strong>Antiligante (σ* / π*):</strong> interferência <span class="mem-secret">destrutiva</span> (subtração), maior energia, desestabiliza.</li>
        <li><strong>3 Clássicos dos Slides:</strong>
          <ul>
            <li><strong>H<sub>2</sub>:</strong> (σ<sub>1s</sub>)<sup>2</sup> → OL = <span class="mem-secret">(2−0)/2 = 1</span> (existe, diamagnético).</li>
            <li><strong>He<sub>2</sub>:</strong> (σ<sub>1s</sub>)<sup>2</sup>(σ*<sub>1s</sub>)<sup>2</sup> → OL = <span class="mem-secret">(2−2)/2 = 0</span> (<strong>NÃO existe</strong>!).</li>
            <li><strong>O<sub>2</sub>:</strong> OL = <span class="mem-secret">(10−6)/2 = 2</span>, mas tem <span class="mem-secret">2 e<sup>−</sup> desemparelhados em π*2p</span> → <strong>PARAMAGNÉTICO</strong>!</li>
          </ul>
        </li>
        <li><strong>Magnetismo:</strong> <span class="mem-secret">Paramagnético</span> = tem e<sup>−</sup> desemparelhado (atraído por ímã). <span class="mem-secret">Diamagnético</span> = todos emparelhados.</li>
      </ul>
    `
  },
  {
    id: 'cola-bandas',
    category: 'lig',
    theme: 'tom',
    title: 'Teoria de Bandas (Cara de Eng. da Computação!)',
    tag: 'Semicondutores',
    html: `
      <table class="chem-table">
        <thead><tr><th>Material</th><th>Band Gap (Banda Proibida)</th><th>Se Temperatura (T) sobe?</th><th>Exemplos dos Slides</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Metal</strong></td>
            <td><span class="mem-secret">Zero (BV e BC sobrepostas)</span></td>
            <td>Condutividade <span class="mem-secret">DIMINUI</span> (vibração atrapalha)</td>
            <td>Li, Cu</td>
          </tr>
          <tr>
            <td><strong>Semicondutor</strong></td>
            <td><span class="mem-secret">Pequeno (≤ 3 eV)</span></td>
            <td>Condutividade <span class="mem-secret">AUMENTA</span> (e<sup>−</sup> salta p/ BC)</td>
            <td>Si (106 kJ/mol), Ge (64 kJ/mol)</td>
          </tr>
          <tr>
            <td><strong>Isolante</strong></td>
            <td><span class="mem-secret">Muito grande (&gt; 3 eV)</span></td>
            <td>Praticamente não conduz</td>
            <td>Diamante (530 kJ/mol)</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:.82rem;color:var(--text-muted);margin:0;">A <strong>0 K</strong>, os elétrons ficam todos na Banda de Valência até o <strong>Nível de Fermi</strong> (BC vazia).</p>
    `
  },

  /* ===================== ELETROQUÍMICA ===================== */
  {
    id: 'cola-nox',
    category: 'ele',
    theme: 'ele',
    title: 'Oxi-Red + 7 Regras de NOX (Sem Errar!)',
    tag: 'Base Redox',
    html: `
      <div class="mnemonic-banner">
        <strong>OXIDA</strong> = <span class="mem-secret">Perde e<sup>−</sup> | NOX sobe | Agente REDUTOR</span><br>
        <strong>REDUZ</strong> = <span class="mem-secret">Ganha e<sup>−</sup> | NOX desce | Agente OXIDANTE</span>
      </div>
      <ol style="font-size:.85rem;margin:6px 0;padding-left:18px;">
        <li>Substância simples = <span class="mem-secret">0</span> (Fe, F<sub>2</sub>, O<sub>3</sub>).</li>
        <li>Íon monoatômico = <span class="mem-secret">carga do íon</span> (Mg<sup>2+</sup> = +2, P<sup>3−</sup> = −3).</li>
        <li>Flúor (F) em compostos = <span class="mem-secret">sempre −1</span>.</li>
        <li>Cl, Br, I = <span class="mem-secret">−1</span> (exceto ligados a O ou F, ex.: ClO<sup>−</sup> → Cl = +1).</li>
        <li>Soma em molécula neutra = <span class="mem-secret">0</span>; em íon composto = <span class="mem-secret">carga do íon</span>.</li>
        <li><strong>Fixos:</strong> 1A = +1 | 2A = +2 | Al = +3 | Zn, Cd = +2 | Ag = +1 | S (sem O) = −2.</li>
        <li><strong>H</strong> = +1 (exceto hidretos metálicos NaH, CaH<sub>2</sub> = <span class="mem-secret">−1</span>). <strong>O</strong> = −2 (exceto peróxidos = <span class="mem-secret">−1</span> e OF<sub>2</sub> = <span class="mem-secret">+2</span>).</li>
      </ol>
    `
  },
  {
    id: 'cola-pilha-elet',
    category: 'ele',
    theme: 'ele',
    title: 'Pilha vs Eletrólise (Quadro Salva-Vidas!)',
    tag: 'Decoreba #2',
    html: `
      <div class="mnemonic-banner">REGRA UNIVERSAL — <strong>CRAO</strong>: <span class="mem-secret">Cátodo REDUZ | Ânodo OXIDA</span> (SEMPRE!)</div>
      <table class="chem-table">
        <thead><tr><th>Critério</th><th>PILHA (Galvânica)</th><th>ELETRÓLISE</th></tr></thead>
        <tbody>
          <tr><td>Processo</td><td><span class="mem-secret">Espontâneo (gera eletricidade)</span></td><td><span class="mem-secret">Não-espontâneo (usa fonte CC)</span></td></tr>
          <tr><td>Sinal do Ânodo (Oxida)</td><td><span class="mem-secret">Polo NEGATIVO (−)</span></td><td><span class="mem-secret">Polo POSITIVO (+)</span></td></tr>
          <tr><td>Sinal do Cátodo (Reduz)</td><td><span class="mem-secret">Polo POSITIVO (+)</span></td><td><span class="mem-secret">Polo NEGATIVO (−)</span></td></tr>
          <tr><td>Fluxo de e<sup>−</sup> no fio</td><td colspan="2" style="text-align:center;">Sempre do <span class="mem-secret">ÂNODO → CÁTODO</span></td></tr>
          <tr><td>E°<sub>cel</sub></td><td><span class="mem-secret">Positivo (&gt; 0)</span></td><td><span class="mem-secret">Negativo (&lt; 0)</span> (precisa vencer com fonte)</td></tr>
        </tbody>
      </table>
      <div class="formula-box ele">IUPAC Pilha: <span class="mem-secret">Ânodo (Oxidação) || Cátodo (Redução)</span><br>Ex.: Zn<sub>(s)</sub> | Zn<sup>2+</sup><sub>(aq)</sub> (1M) || Cu<sup>2+</sup><sub>(aq)</sub> (1M) | Cu<sub>(s)</sub></div>
    `
  },
  {
    id: 'cola-tabela-pot',
    category: 'ele',
    theme: 'ele',
    title: 'Força Eletromotriz (E°cel) & Quem Oxida / Reduz',
    tag: 'Cálculo fem',
    html: `
      <div class="formula-box ele">E°<sub>cel</sub> = <span class="mem-secret">E°<sub>red</sub>(Cátodo) − E°<sub>red</sub>(Ânodo)</span> = MAIOR − MENOR</div>
      <ul>
        <li><strong>Maior E°<sub>red</sub> (mais positivo):</strong> maior poder oxidante → <span class="mem-secret">sofre REDUÇÃO (Cátodo)</span>.</li>
        <li><strong>Menor E°<sub>red</sub> (mais negativo):</strong> maior poder redutor → <span class="mem-secret">sofre OXIDAÇÃO (Ânodo)</span>.</li>
        <li><strong>Pegadinha clássica:</strong> ao multiplicar a semirreação para balancear elétrons, <span class="mem-secret">NUNCA multiplique o valor de E°</span> (potencial é propriedade intensiva!).</li>
        <li><strong>Referências chave da tabela:</strong> Li (−3,05 V) | Al (−1,66 V) | Zn (−0,76 V) | Cr (−0,74 V) | Fe (−0,44 V) | Sn (−0,14 V) | <strong>H<sub>2</sub> (0,00 V)</strong> | Cu (+0,34 V) | Ag (+0,80 V) | Au (+1,50 V) | F<sub>2</sub> (+2,87 V).</li>
      </ul>
    `
  },
  {
    id: 'cola-eletrolise',
    category: 'ele',
    theme: 'ele',
    title: 'Eletrólise Aquosa: Fila de Prioridade de Descarga',
    tag: 'Complemento Ouro',
    html: `
      <p style="font-size:.84rem;margin:0 0 6px;">Na eletrólise aquosa, os íons do sal competem com <strong>H<sup>+</sup></strong> e <strong>OH<sup>−</sup></strong> da água:</p>
      <div class="formula-box ele">
        <strong>CÁTIONS (no Cátodo −):</strong><br>
        Família 1A, 2A e Al<sup>3+</sup> &lt; <span class="mem-secret">H<sup>+</sup> (água)</span> &lt; Demais metais (Zn, Fe, Cu, Ag, Au)<br>
        <small style="font-weight:500;">→ Na<sup>+</sup> perde para a água! Por isso NaCl<sub>(aq)</sub> libera <strong>H<sub>2(g)</sub></strong> no cátodo e sobra OH<sup>−</sup> (NaOH).</small>
      </div>
      <div class="formula-box ele">
        <strong>ÂNIONS (no Ânodo +):</strong><br>
        F<sup>−</sup> e Oxigenados (SO<sub>4</sub><sup>2−</sup>, NO<sub>3</sub><sup>−</sup>) &lt; <span class="mem-secret">OH<sup>−</sup> (água)</span> &lt; Não-oxigenados (Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup>)<br>
        <small style="font-weight:500;">→ Cl<sup>−</sup> vence a água! Libera <strong>Cl<sub>2(g)</sub></strong> no ânodo.</small>
      </div>
    `
  },
  {
    id: 'cola-faraday',
    category: 'ele',
    theme: 'ele',
    title: 'Leis de Faraday (Eletrólise Quantitativa)',
    tag: 'Fórmula Quente',
    html: `
      <div class="formula-box ele">
        Q = <span class="mem-secret">i · t</span> &nbsp;&nbsp;(C = A · <strong>segundos!</strong>)<br>
        1 Faraday (1 F) = <span class="mem-secret">1 mol de e<sup>−</sup> = 96.485 C</span> (ou 96.500 C)
      </div>
      <p style="font-size:.85rem;margin:4px 0;"><strong>Receita de 3 passos (sempre funciona):</strong></p>
      <ol style="font-size:.84rem;margin:0;padding-left:18px;">
        <li>Escreva a semirreação e veja o nº de elétrons <em>n</em> (ex.: Cu<sup>2+</sup> + <strong>2 e<sup>−</sup></strong> → Cu ⇒ 2 F formam 1 mol = 63,5 g).</li>
        <li>Converta o tempo para <strong>segundos</strong> (min × 60; hora × 3600) e ache <code>Q = i · t</code>.</li>
        <li>Faça regra de 3: <span class="mem-secret">n × 96.500 C ── Massa Molar (g)</span> com <code>Q ── m</code>.</li>
      </ol>
    `
  },
  {
    id: 'cola-corrosao',
    category: 'ele',
    theme: 'ele',
    title: 'Corrosão, Galvanização & Metal de Sacrifício',
    tag: 'Aplicação',
    html: `
      <ul>
        <li><strong>Corrosão do Ferro:</strong> <span class="mem-secret">Fe → Fe<sup>2+</sup> + 2e<sup>−</sup></span> (ânodo) na presença de O<sub>2</sub> + H<sub>2</sub>O, formando ferrugem (Fe<sub>2</sub>O<sub>3</sub>·xH<sub>2</sub>O).</li>
        <li><strong>Galvanização:</strong> revestir o metal com outro metal (ex.: Zn no aço, ou Au por eletrodeposição em chips/conectores para evitar oxidação e melhorar condutividade).</li>
        <li><strong>Proteção Catódica (Metal de Sacrifício):</strong> liga-se ao ferro (E° = −0,44 V) um bloco de metal com <span class="mem-secret">MENOR E°<sub>red</sub></span> (mais redutor), como <strong>Mg (−2,30 V)</strong> ou <strong>Zn (−0,76 V)</strong>.
          <br>→ O bloco vira <span class="mem-secret">ÂNODO (oxida/sacrifica-se)</span> e envia e<sup>−</sup> para o ferro, que vira <span class="mem-secret">CÁTODO (protegido)</span>!</li>
        <li><strong>Baterias dos Slides:</strong> Automotiva = <span class="mem-secret">6 células de Pb/PbO<sub>2</sub> em série (6×2V = 12V)</span>; Li-íon = LiCoO<sub>2</sub> + grafita LiC<sub>6</sub>; Combustível = H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O (só gera água!).</li>
      </ul>
    `
  },

  /* ===================== BASE QUANTITATIVA ===================== */
  {
    id: 'cola-esteq',
    category: 'est',
    theme: 'est',
    title: 'Balanceamento (MACHO), Ponte do Mol, Limitante & Rendimento',
    tag: 'Base Quantitativa',
    fullSpan: true,
    html: `
      <div class="grid-2">
        <div>
          <div class="formula-box est"><strong>PONTE DO MOL:</strong><br>1 mol = <span class="mem-secret">Massa Molar (g)</span> = <span class="mem-secret">6,02 × 10<sup>23</sup></span> = <span class="mem-secret">22,4 L (gás CNTP)</span></div>
          <p style="font-size:.84rem;margin:6px 0;"><strong>Ordem MACHO para balancear:</strong> <span class="mem-secret">M</span>etais → <span class="mem-secret">A</span>metais → <span class="mem-secret">C</span>arbono → <span class="mem-secret">H</span>idrogênio → <span class="mem-secret">O</span>xigênio (deixe O<sub>2</sub> por último!).</p>
          <p style="font-size:.84rem;margin:0;"><strong>Diagrama de Energia:</strong> Produtos abaixo dos Reagentes = <span class="mem-secret">Exotérmica (ΔH &lt; 0, libera calor — toda combustão!)</span>. Produtos acima = <span class="mem-secret">Endotérmica (ΔH &gt; 0)</span>.</p>
        </div>
        <div>
          <div class="formula-box est"><strong>Rendimento (η):</strong> &nbsp;η = <span class="mem-secret">(Massa Real / Massa Teórica) × 100%</span></div>
          <p style="font-size:.84rem;margin:6px 0;"><strong>Reagente Limitante (macete infalível):</strong> converta cada reagente para <strong>mol</strong> e divida pelo seu <strong>coeficiente estequiométrico</strong>. O <span class="mem-secret">MENOR resultado</span> é o Limitante — use só ele para calcular o produto!</p>
          <p style="font-size:.84rem;margin:0;"><strong>4 Tipos Inorgânicos:</strong> Síntese (A+B→AB), Análise (AB→A+B), Simples Troca (AB+C→CB+A), Dupla Troca (AB+CD→AD+CB).</p>
        </div>
      </div>
    `
  }
];
