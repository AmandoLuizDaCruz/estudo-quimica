window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };
window.QuimicaApp.data.modules = window.QuimicaApp.data.modules || [];

window.QuimicaApp.data.modules.push(
  /* ========================================================================
     MÓDULO 2 — ELETROQUÍMICA (4 AULAS ROBUSTAS)
     ======================================================================== */
  {
    id: 'mod-2',
    num: 'Módulo 2',
    title: 'Eletroquímica (Foco Principal)',
    theme: 'ele',
    lessons: [
      {
        id: 'aula-2-1',
        code: '2.1',
        title: 'Oxirredução do Zero, Agentes e as 7 Regras de NOX',
        subtitle: 'O "quadro de Punnett" da Eletroquímica: aprenda a rastrear quem perdeu e quem ganhou elétrons sem nunca confundir os nomes.',
        duration: '9 min de leitura',
        html: `
          <h3>1. O que é Eletroquímica?</h3>
          <p>É a ponte entre <strong>reações químicas e eletricidade</strong>. Tudo se resume a duas situações opostas envolvendo <strong>transferência de elétrons</strong>:</p>
          <ul>
            <li><strong>Pilha (Reação Espontânea):</strong> a reação quer acontecer sozinha e <strong>GERA eletricidade</strong> (celular, carro, controle remoto).</li>
            <li><strong>Eletrólise (Reação Não-espontânea):</strong> ligamos na tomada (Fonte CC) para <strong>FORÇAR uma reação</strong> que não ocorreria sozinha (obter alumínio, banhar chips de ouro, recarregar bateria).</li>
          </ul>

          <h3>2. Oxidação vs Redução — e por que "Agente" parece invertido?</h3>
          <p>Pense numa doação de dinheiro: quem doa dinheiro fica com menos dinheiro, mas é o <em>benfeitor</em> do outro. Com elétrons é igualzinho:</p>
          <table class="chem-table">
            <thead><tr><th>Fenômeno</th><th>O que faz com e<sup>−</sup>?</th><th>O que acontece com o NOX?</th><th>Nome do Agente (O que causa no OUTRO!)</th></tr></thead>
            <tbody>
              <tr><td><strong>OXIDAÇÃO</strong></td><td><strong>PERDE</strong> elétrons</td><td><strong>AUMENTA</strong> (sobe!)</td><td><strong>Agente REDUTOR</strong> (doa e<sup>−</sup> para o outro reduzir)</td></tr>
              <tr><td><strong>REDUÇÃO</strong></td><td><strong>GANHA</strong> elétrons</td><td><strong>DIMINUI</strong> (reduz!)</td><td><strong>Agente OXIDANTE</strong> (rouba e<sup>−</sup> fazendo o outro oxidar)</td></tr>
            </tbody>
          </table>

          <div class="callout why">
            <div class="callout-title">🧪 Exemplo Clássico do Slide 5 (Fio de Cobre em Solução de Prata)</div>
            <div class="formula-box amber">2 Ag<sup>+</sup><sub>(aq)</sub> + Cu<sub>(s)</sub> → 2 Ag<sub>(s)</sub> + Cu<sup>2+</sup><sub>(aq)</sub></div>
            Quando você mergulha um fio de cobre numa solução transparente de prata (<span class="chem">Ag<sup>+</sup></span>), a água fica <strong>AZUL</strong> (sinal de <span class="chem">Cu<sup>2+</sup></span> dissolvendo!) e crescem cristais prateados de <span class="chem">Ag<sub>(s)</sub></span> no fio!<br>
            • <span class="chem">Cu</span> foi de <strong>0 → +2</strong> (NOX subiu = <strong>Oxidou</strong> = Agente Redutor).<br>
            • <span class="chem">Ag<sup>+</sup></span> foi de <strong>+1 → 0</strong> (NOX desceu = <strong>Reduziu</strong> = Agente Oxidante).
          </div>

          <h3>3. O que é NOX e as 7 Regras Práticas dos Slides</h3>
          <p><strong>NOX (Número de Oxidação)</strong> é a carga elétrica que atribuímos a cada átomo (real em íons, aparente em covalentes) para descobrir se ele ganhou ou perdeu elétrons. Use esta lista na ordem:</p>
          <ol>
            <li><strong>Substância simples = 0:</strong> átomo sozinho ou ligado só a iguais (<span class="chem">Fe, O<sub>2</sub>, O<sub>3</sub>, F<sub>2</sub></span>).</li>
            <li><strong>Íon monoatômico = própria carga:</strong> <span class="chem">Mg<sup>2+</sup> = +2</span>; <span class="chem">P<sup>3−</sup> = −3</span>.</li>
            <li><strong>Flúor (F) = SEMPRE −1</strong> em qualquer composto (campeão de eletronegatividade!).</li>
            <li><strong>Cl, Br, I = −1</strong>, <em>exceto</em> quando ligados a Oxigênio ou Flúor (ex.: em <span class="chem">ClO<sup>−</sup></span>, o Cl vira +1!).</li>
            <li><strong>Soma em composto neutro = 0</strong> | <strong>Soma em íon composto = carga do íon</strong>.</li>
            <li><strong>NOX Fixos (da Tabela Periódica!):</strong> 1A (<strong>+1</strong>), 2A (<strong>+2</strong>), Al (<strong>+3</strong>), Zn e Cd (<strong>+2</strong>), Ag (<strong>+1</strong>), S sem oxigênio (<strong>−2</strong>).</li>
            <li><strong>Os dois curingas com exceção:</strong>
              <ul>
                <li><strong>Hidrogênio (H) = +1</strong> — <em>exceto</em> em hidretos metálicos (<span class="chem">LiH, NaH, CaH<sub>2</sub></span>) onde <strong>H = −1</strong>!</li>
                <li><strong>Oxigênio (O) = −2</strong> — <em>exceto</em> em peróxidos (<span class="chem">H<sub>2</sub>O<sub>2</sub>, BaO<sub>2</sub></span>) onde <strong>O = −1</strong>, e no <span class="chem">OF<sub>2</sub></span> onde <strong>O = +2</strong>!</li>
              </ul>
            </li>
          </ol>

          <div class="callout solved">
            <div class="callout-title">✅ Todos os Exercícios de NOX do Slide 8 Resolvidos</div>
            <div class="step-box">a) Al₂O₃  (O = −2):      2x + 3(−2) = 0   ⇒  2x = +6   ⇒  NOX(Al) = +3
b) H₃PO₄  (H=+1, O=−2):  3(+1) + x + 4(−2) = 0  ⇒  x = +5  ⇒  NOX(P) = +5
c) SO₄²⁻  (carga = −2):  x + 4(−2) = −2   ⇒  x = +6   ⇒  NOX(S) = +6
d) Cr₂O₇²⁻ (carga = −2): 2x + 7(−2) = −2  ⇒  2x = +12  ⇒  NOX(Cr) = +6  (Atenção: divida por 2!)</div>
          </div>
        `,
        videos: [
          { title: 'O que é Oxidação e Redução? (Explicação Rápida)', channel: 'Prof. Gabriel Cabral', dur: '7:09', url: 'https://www.youtube.com/watch?v=4anogFFC_BI' },
          { title: 'NOX — Número de Oxidação Passo a Passo', channel: 'Prof. Gabriel Cabral', dur: '19:22', url: 'https://www.youtube.com/watch?v=qmVzp6rcW4U' }
        ]
      },
      {
        id: 'aula-2-2',
        code: '2.2',
        title: 'Pilhas (Daniell), Regra CRAO, fem (E°cel) & Baterias',
        subtitle: 'Como obrigar uma reação espontânea a gerar eletricidade, calcular qualquer voltagem na tabela e entender as baterias modernas.',
        duration: '11 min de leitura',
        html: `
          <h3>1. A Ideia Genial da Pilha de Daniell (Separar em 2 Copos!)</h3>
          <p>Se você jogar Zinco direto dentro de uma solução azul de <span class="chem">Cu<sup>2+</sup></span>, os elétrons saltam direto de um átomo para o outro e só esquentam a água. O truque da <strong>Pilha de Daniell</strong> é separar o Zinco e o Cobre em <strong>dois béqueres ligados por um fio externo</strong>: assim os elétrons são obrigados a viajar pelo fio e acendem uma lâmpada no caminho!</p>

          <div class="callout tip">
            <div class="callout-title">👑 A REGRA UNIVERSAL — CRAO (Decore Isso para a Vida!)</div>
            <strong><u>C</u>átodo = <u>R</u>edução</strong> &nbsp;|&nbsp; <strong><u>Â</u>nodo = <u>O</u>xidação</strong>.<br>
            Essa regra vale <strong>SEMPRE</strong> (em pilhas E na eletrólise!). E os elétrons no fio externo viajam <strong>SEMPRE do Ânodo → Cátodo</strong>!
          </div>

          <ul>
            <li><strong>Ânodo (Polo − na Pilha) — Placa de Zinco:</strong> <span class="chem">Zn<sub>(s)</sub> → Zn<sup>2+</sup><sub>(aq)</sub> + 2e<sup>−</sup></span>. A placa de zinco <strong>corrói (perde massa)</strong> e os elétrons saem pelo fio (são produtos).</li>
            <li><strong>Cátodo (Polo + na Pilha) — Placa de Cobre:</strong> <span class="chem">Cu<sup>2+</sup><sub>(aq)</sub> + 2e<sup>−</sup> → Cu<sub>(s)</sub></span>. Os íons de cobre ganham os elétrons (reagentes), <strong>depositam na placa (ganha massa)</strong> e a cor azul da solução vai sumindo!</li>
            <li><strong>Por que a Ponte Salina (<span class="chem">K<sub>2</sub>SO<sub>4</sub></span>) é obrigatória?</strong> Elétrons não atravessam a água. Sem ponte salina, o copo do Zn ficaria super positivo e o do Cu super negativo, travando a pilha em milissegundos! A ponte envia <strong>ÂNIONS (<span class="chem">SO<sub>4</sub><sup>2−</sup></span>) ao ÂNODO</strong> e <strong>CÁTIONS (<span class="chem">K<sup>+</sup></span>) ao CÁTODO</strong> mantendo o equilíbrio elétrico!</li>
          </ul>
          <div class="formula-box amber">Notação IUPAC (sempre Ânodo || Cátodo): &nbsp;Zn<sub>(s)</sub> | Zn<sup>2+</sup><sub>(aq)</sub> (1M) || Cu<sup>2+</sup><sub>(aq)</sub> (1M) | Cu<sub>(s)</sub></div>

          <h3>2. Força Eletromotriz (E°cel): Quem reduz e quanto dá de voltagem?</h3>
          <p>Dada uma tabela de <strong>Potenciais-Padrão de Redução (<span class="chem">E°<sub>red</sub></span>)</strong> (referência: Hidrogênio = 0,00 V):</p>
          <ul>
            <li>Quem tem o <strong>MAIOR E°<sub>red</sub></strong> (mais positivo) tem mais vontade de puxar elétrons → <strong>REDUZ (Cátodo)</strong>!</li>
            <li>Quem tem o <strong>MENOR E°<sub>red</sub></strong> (mais negativo) perde a disputa → <strong>OXIDA (Ânodo)</strong>!</li>
          </ul>
          <div class="formula-box">E°<sub>cel</sub> = E°<sub>red</sub>(Cátodo) − E°<sub>red</sub>(Ânodo) &nbsp;&nbsp;(Sempre MAIOR − MENOR &gt; 0 para ser Pilha espontânea!)</div>

          <div class="callout trap">
            <div class="callout-title">⚠️ Pegadinha Clássica de Prova!</div>
            Ao balancear o número de elétrons entre as semirreações (ex.: multiplicar por 2 ou 3), <strong>NUNCA multiplique o valor de E°!</strong> Voltagem é propriedade intensiva (não depende da quantidade).
          </div>

          <div class="callout solved">
            <div class="callout-title">✅ Exercícios do Slide 20 Resolvidos Passo a Passo</div>
            <div class="step-box">a) Cromo (E° = −0,74 V) e Estanho (E° = −0,13 V no slide 20; −0,14 V na tabela):
   • Maior é −0,13 V ⇒ Sn é CÁTODO (reduz); Cr é ÂNODO (oxida).
   • E°cel = (−0,13) − (−0,74) = +0,61 V  (ou +0,60 V usando −0,14 V).
   • Global (×3 no Sn e ×2 no Cr):  3 Sn²⁺ + 2 Cr → 3 Sn + 2 Cr³⁺

b) Ouro (E° = +1,50 V) e Lítio (E° = −3,05 V):
   • Maior é +1,50 V ⇒ Au é CÁTODO; Li é ÂNODO.
   • E°cel = (+1,50) − (−3,05) = +4,55 V!   |   IUPAC: Li | Li⁺ || Au³⁺ | Au</div>
          </div>

          <h3>3. Baterias do Mundo Real (Slides 16–17)</h3>
          <ul>
            <li><strong>Bateria Automotiva (Chumbo-Ácido):</strong> <strong>6 células de ~2 V ligadas em SÉRIE = 12 V</strong> (11 eletrodos alternados: 6 ânodos de <span class="chem">Pb</span> e 5 cátodos de <span class="chem">PbO<sub>2</sub></span> em ácido sulfúrico).</li>
            <li><strong>Íon-Lítio:</strong> íons <span class="chem">Li<sup>+</sup></span> intercalados entre grafita (<span class="chem">LiC<sub>6</sub></span>) e óxido (<span class="chem">LiCoO<sub>2</sub></span>) com eletrólito <span class="chem">LiClO<sub>4</sub></span> — notebooks, celulares e carros elétricos.</li>
            <li><strong>Ni-Cd:</strong> 1,4 V constantes, suporta ~4.000 recargas.</li>
            <li><strong>Célula a Combustível:</strong> <span class="chem">H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O</span> (ΔE = 0,9 V), gera apenas água (sem poluentes) — usada nas missões Apollo e Gemini!</li>
          </ul>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Pilha em Tempo Real</div>
              <h4>Simulador da Pilha de Daniell & "Monte Sua Pilha"</h4>
              <p>Combine quaisquer 2 metais da tabela (incluindo <strong>Zn/Cu</strong>, <strong>Cr/Sn</strong> e <strong>Au/Li</strong>), veja as placas corroendo/engordando e teste <strong>Retirar a Ponte Salina</strong>!</p>
            </div>
            <button class="btn btn-if" data-open-demo="pilha" data-demo-title="🔋 Simulador de Pilhas, Ponte Salina & Cálculo de E°cel">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Eletroquímica: Pilhas e Baterias (Pilha de Daniell)', channel: 'Prof. Paulo Valim', dur: '26:42', url: 'https://www.youtube.com/watch?v=z5GziuQoUxk' },
          { title: 'Eletroquímica: Como Calcular o Potencial (ddp) de uma Pilha', channel: 'Prof. Paulo Valim', dur: '12:45', url: 'https://www.youtube.com/watch?v=euMMr1mnFY0' }
        ]
      },
      {
        id: 'aula-2-3',
        code: '2.3',
        title: 'Eletrólise (Ígnea vs Aquosa), Lixo Eletrônico & Leis de Faraday',
        subtitle: 'Invertendo os polos com uma fonte externa, vencendo a competição da água e dominando a fórmula Q = i · t.',
        duration: '11 min de leitura',
        html: `
          <h3>1. Pilha vs Eletrólise: O que Muda e o que NÃO Muda?</h3>
          <p>Na <strong>Eletrólise</strong> ligamos uma <strong>Fonte de Corrente Contínua (CC)</strong> para forçar uma reação que não aconteceria sozinha (<span class="chem">E°<sub>cel</sub> &lt; 0</span>). Atenção máxima:</p>
          <ul>
            <li><strong>NÃO MUDA (CRAO continua!):</strong> Cátodo = Redução, Ânodo = Oxidação, e elétrons vão do Ânodo → Cátodo pelo fio.</li>
            <li><strong>MUDA (Polos INVERTEM!):</strong> o polo <strong>NEGATIVO (−)</strong> da fonte vai ao <strong>CÁTODO</strong> (atraindo cátions + para receber e<sup>−</sup>); o polo <strong>POSITIVO (+)</strong> vai ao <strong>ÂNODO</strong> (atraindo ânions − para doar e<sup>−</sup>).</li>
          </ul>

          <h3>2. Eletrólise Ígnea vs Aquosa do Sal de Cozinha (NaCl)</h3>
          <div class="grid-2" style="margin:12px 0;">
            <div class="callout tip" style="margin:0;">
              <div class="callout-title">🔥 ÍGNEA (NaCl fundido — sem água)</div>
              Só existem <span class="chem">Na<sup>+</sup></span> e <span class="chem">Cl<sup>−</sup></span> livres.<br>
              • Cátodo (−): <span class="chem">2Na<sup>+</sup> + 2e<sup>−</sup> → <strong>2Na<sub>(l)</sub></strong></span> (sódio metálico)<br>
              • Ânodo (+): <span class="chem">2Cl<sup>−</sup> → <strong>Cl<sub>2(g)</sub></strong> + 2e<sup>−</sup></span> (gás cloro)
            </div>
            <div class="callout why" style="margin:0;">
              <div class="callout-title">💧 AQUOSA (NaCl dissolvido em água)</div>
              A água (<span class="chem">H<sup>+</sup></span> e <span class="chem">OH<sup>−</sup></span>) compete na descarga!<br>
              • Cátodo (−): Água vence Na<sup>+</sup> → <span class="chem">2H<sub>2</sub>O + 2e<sup>−</sup> → <strong>H<sub>2(g)</sub></strong> + 2OH<sup>−</sup></span><br>
              • Ânodo (+): Cl<sup>−</sup> vence OH<sup>−</sup> → <span class="chem">2Cl<sup>−</sup> → <strong>Cl<sub>2(g)</sub></strong> + 2e<sup>−</sup></span><br>
              • Sobra <strong><span class="chem">NaOH</span></strong> (soda cáustica) na solução!
            </div>
          </div>

          <div class="callout tip">
            <div class="callout-title">🏆 Fila de Prioridade na Eletrólise Aquosa (Extra que Salva!)</div>
            • <strong>No Cátodo (−):</strong> Metais 1A, 2A e Al<sup>3+</sup> <strong>PERDEM</strong> para a água (<span class="chem">H<sup>+</sup></span> libera <span class="chem">H<sub>2</sub></span>). Já metais comuns/nobres (<span class="chem">Zn, Fe, Cu, Ag, Au</span>) <strong>VENCEM</strong> a água e depositam!<br>
            • <strong>No Ânodo (+):</strong> <span class="chem">F<sup>−</sup></span> e oxigenados (<span class="chem">SO<sub>4</sub><sup>2−</sup>, NO<sub>3</sub><sup>−</sup></span>) <strong>PERDEM</strong> para a água (<span class="chem">OH<sup>−</sup></span> libera <span class="chem">O<sub>2</sub></span>). Já <span class="chem">Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup></span> <strong>VENCEM</strong> a água!
          </div>

          <div class="callout curiosity">
            <div class="callout-title">💻 Reciclagem de Computadores por Eletrólise (Slide 25)</div>
            1 tonelada de placas de computadores descartados contém 30–40% de Ferro, 17% de Cobre, 7% de Alumínio, <strong>200–300 g de Ouro</strong>, <strong>300–1000 g de Prata</strong> e <strong>30–70 g de Platina</strong> — uma "mina urbana" muito mais rica que minério bruto, purificada via eletrólise!
          </div>

          <h3>3. Eletrólise Quantitativa — Leis de Faraday (Receita de 3 Passos!)</h3>
          <div class="formula-box amber">Q = i · t &nbsp;(Coulombs = Ampères × <strong>SEGUNDOS!</strong>) &nbsp;&nbsp;|&nbsp;&nbsp; 1 Faraday (1 F) = 1 mol de e<sup>−</sup> = 96.485 C (≈ 96.500 C)</div>
          <ol>
            <li>Escreva a semirreação do metal para saber quantos mols de elétrons (<em>n</em>) cada mol de metal cobra (ex.: <span class="chem">Cu<sup>2+</sup> + <strong>2 e<sup>−</sup></strong> → Cu</span> ⇒ 1 mol = 2 F).</li>
            <li>Calcule a carga <span class="chem">Q = i · t</span> (SEMPRE converta minutos/horas para <strong>segundos</strong>!).</li>
            <li>Regra de 3: <span class="chem">n × 96.500 C ── Massa Molar (g)</span> com <span class="chem">Q ── massa depositada</span>.</li>
          </ol>

          <div class="callout solved">
            <div class="callout-title">✅ Os 2 Exercícios do Slide 27 Resolvidos</div>
            <div class="step-box">1) Faradays para depositar 28 g de Fe²⁺ (MM = 56 g/mol):
   Fe²⁺ + 2 e⁻ → Fe  ⇒  56 g exigem 2 F  ⇒  28 g (metade!) exigem 1 F!  [Letra a]

2) Tempo (s) para depositar 6,3 g de Cu²⁺ (MM ≈ 63 g/mol) com i = 2 A (1 F = 96.500 C):
   Cu²⁺ + 2 e⁻ → Cu  ⇒  63 g = 2 × 96.500 C = 193.000 C
   Para 6,3 g (0,1 mol): Q = 19.300 C
   Q = i · t  ⇒  19.300 = 2 · t  ⇒  t = 9.650 segundos!  [Letra d]</div>
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Célula Eletrolítica & Faraday</div>
              <h4>Simulador de Eletrólise (Ígnea vs Aquosa) + Bancada de Faraday</h4>
              <p>Veja bolhas de Cl₂ e H₂ subindo na aquosa vs sódio metálico na ígnea, e mude para a aba <strong>Faraday</strong> para testar os exercícios do Slide 27 ao vivo!</p>
            </div>
            <button class="btn btn-if" data-open-demo="eletrolise" data-demo-title="🧪 Eletrólise (Ígnea/Aquosa) & Bancada de Faraday">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Eletrólise — Revisão Completa (Ígnea e Aquosa)', channel: 'Prof. Igor Química', dur: '21:33', url: 'https://www.youtube.com/watch?v=6owcSfgMoTQ' },
          { title: 'Cálculos da Eletrólise (Leis de Faraday) Passo a Passo', channel: 'Prof. Gabriel Cabral', dur: '9:21', url: 'https://www.youtube.com/watch?v=sES_U_fUZUw' }
        ]
      },
      {
        id: 'aula-2-4',
        code: '2.4',
        title: 'Corrosão Metálica, Galvanização & Proteção Catódica',
        subtitle: 'Por que o ferro enferruja numa simples gota de água e como engenheiros salvam navios, oleodutos e chips da oxidação.',
        duration: '7 min de leitura',
        html: `
          <h3>1. Corrosão: Uma Pilha Indesejada</h3>
          <p><strong>Corrosão</strong> é a oxidação espontânea de um metal em contato com um agente oxidante (como o oxigênio do ar + água), degradando suas propriedades até destruí-lo. Numa simples gota de água sobre uma chapa de aço nasce uma micro-pilha:</p>
          <div class="formula-box rose">Ânodo (centro da gota): 2 Fe<sub>(s)</sub> → 2 Fe<sup>2+</sup><sub>(aq)</sub> + 4 e<sup>−</sup><br>Cátodo (borda com ar): O<sub>2(g)</sub> + 4 H<sup>+</sup><sub>(aq)</sub> + 4 e<sup>−</sup> → 2 H<sub>2</sub>O<sub>(l)</sub></div>
          <p>O <span class="chem">Fe<sup>2+</sup></span> depois oxida a <span class="chem">Fe<sup>3+</sup></span> e precipita como o pó marrom da ferrugem (<span class="chem">Fe<sub>2</sub>O<sub>3</sub>·xH<sub>2</sub>O</span>). Quanto à morfologia, a corrosão pode ser uniforme, em placas, alveolar, puntiforme (<em>pite</em> — super perigosa porque fura chapas!), intergranular, filiforme, galvânica etc.</p>

          <h3>2. Como Evitar a Corrosão? (Os 2 Métodos Principais)</h3>
          <ul>
            <li><strong>Galvanização / Eletrodeposição:</strong> cobrir o metal com uma fina camada de outro metal. Exemplos dos slides:
              <ul>
                <li><strong>Zinco sobre aço (aço galvanizado):</strong> cria uma barreira física e óxidos protetores.</li>
                <li><strong>Ouro sobre contatos e chips eletrônicos (Slide 31–32):</strong> o ouro tem <span class="chem">E°<sub>red</sub> = +1,50 V</span> (não oxida!), elevando durabilidade e condutividade elétrica dos circuitos!</li>
              </ul>
            </li>
            <li><strong>Proteção Catódica (Metal de Sacrifício — Slide 32–33):</strong> usada em oleodutos enterrados, cascos de navios, tanques e píeres. Conecta-se ao ferro (<span class="chem">E° = −0,44 V</span>) um bloco de metal com <strong>MENOR potencial de redução</strong> (mais redutor!), como <strong>Magnésio (−2,30 V)</strong> ou <strong>Zinco (−0,76 V)</strong>.</li>
          </ul>

          <div class="callout trap">
            <div class="callout-title">⚠️ Regra de Ouro do Metal de Sacrifício</div>
            O bloco protetor precisa ter <strong>E°<sub>red</sub> MENOR que o metal protegido</strong> para virar o <strong>Ânodo</strong> e oxidar no lugar dele! Se um engenheiro distraído ligar <strong>Cobre (+0,34 V)</strong> num cano de Ferro (−0,44 V), o ferro vira o ânodo e <strong>corrói ainda mais rápido!</strong>
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Teste de Engenharia</div>
              <h4>Simulador de Corrosão & Proteção Catódica</h4>
              <p>Abra a aba <strong>Corrosão & Proteção Catódica</strong> e teste ligar blocos de <strong>Mg</strong>, <strong>Zn</strong> e <strong>Cu (erro!)</strong> a uma tubulação subterrânea de ferro!</p>
            </div>
            <button class="btn btn-if" data-open-demo="eletrolise" data-demo-sub="corrosao" data-demo-title="🛡️ Simulador de Corrosão & Metal de Sacrifício">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Metal de Sacrifício — Rápido e Fácil!', channel: 'Prof. Gabriel Cabral', dur: '3:40', url: 'https://www.youtube.com/watch?v=uiSzLIEnoj4' },
          { title: 'Metal de Sacrifício / Proteção Catódica — Completo', channel: 'Prof. Igor Química', dur: '10:25', url: 'https://www.youtube.com/watch?v=olPKHQhj9-I' }
        ]
      }
    ]
  },

  /* ========================================================================
     MÓDULO 3 — BALANCEAMENTO & ESTEQUIOMETRIA (2 AULAS ROBUSTAS)
     ======================================================================== */
  {
    id: 'mod-3',
    num: 'Módulo 3',
    title: 'Balanceamento & Estequiometria',
    theme: 'est',
    lessons: [
      {
        id: 'aula-3-1',
        code: '3.1',
        title: 'Lei de Lavoisier, Balanceamento (MACHO) & Energia',
        subtitle: 'Como equilibrar qualquer equação química em segundos e ler diagramas exotérmicos e endotérmicos.',
        duration: '7 min de leitura',
        html: `
          <h3>1. Por que temos que balancear equações?</h3>
          <p>Pela <strong>Lei de Conservação da Massa (Antoine Lavoisier)</strong>, átomos não surgem do nada nem desaparecem. Se entraram 4 átomos de ferro nos reagentes, têm que sair 4 átomos de ferro nos produtos! Balancear é apenas colocar os números inteiros na frente das fórmulas (<strong>coeficientes estequiométricos</strong>) até equilibrar os dois lados — <em>nunca altere os números pequenininhos (índices) das fórmulas!</em></p>

          <div class="callout tip">
            <div class="callout-title">⚖️ Macete MACHO (A Ordem que Nunca Trava!)</div>
            Acerte os átomos sempre nesta ordem:<br>
            <strong>1. M</strong>etais → <strong>2. A</strong>metais (exceto C, H, O) → <strong>3. C</strong>arbono → <strong>4. H</strong>idrogênio → <strong>5. O</strong>xigênio (por último!).
          </div>

          <h3>2. Tipos de Reações & Diagramas de Energia</h3>
          <ul>
            <li><strong>4 Tipos Inorgânicos (Slide 3):</strong> <em>Síntese</em> (<span class="chem">A + B → S</span>), <em>Análise/Decomposição</em> (<span class="chem">S → A + B</span>), <em>Simples Troca</em> (<span class="chem">AB + C → CB + A</span> — deslocamento redox!), <em>Dupla Troca</em> (<span class="chem">AB + CD → CB + AD</span>).</li>
            <li><strong>Diagrama de Energia (Slides 6–8):</strong> o topo da "montanha" é o <strong>Estado de Transição</strong> (a altura a subir desde os reagentes é a <strong>Energia de Ativação</strong>).
              <ul>
                <li><strong>Exotérmica (ΔH &lt; 0):</strong> produtos terminam <strong>ABAIXO</strong> dos reagentes → libera calor! Toda <strong>combustão</strong> é exotérmica (ex.: metano <span class="chem">ΔH<sub>c</sub> = −890,8 kJ/mol</span>).</li>
                <li><strong>Endotérmica (ΔH &gt; 0):</strong> produtos terminam <strong>ACIMA</strong> dos reagentes → absorve calor.</li>
              </ul>
            </li>
          </ul>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Equilíbrio Visual</div>
              <h4>Balança Atômica de Lavoisier (Equações dos Slides)</h4>
              <p>Ajuste os coeficientes das reações dos slides e veja os átomos desenhados e os pratos da balança se nivelando em tempo real!</p>
            </div>
            <button class="btn btn-if" data-open-demo="equilibrio" data-demo-title="⚖️ Balança de Equilíbrio de Lavoisier">▶ Abrir Balança Animada</button>
          </div>
        `,
        videos: [
          { title: 'Balanceamento por Tentativas (Regra MACHO) — Aprenda Rápido!', channel: 'Prof. Gabriel Cabral', dur: '7:59', url: 'https://www.youtube.com/watch?v=smJGwRbnQxI' },
          { title: 'Balanceamento por Oxirredução Passo a Passo', channel: 'Prof. Gabriel Cabral', dur: '9:13', url: 'https://www.youtube.com/watch?v=Ky_dE14ydNo' }
        ]
      },
      {
        id: 'aula-3-2',
        code: '3.2',
        title: 'O que é um Mol? Estequiometria, Limitante & Rendimento',
        subtitle: 'Desmistificando o número de Avogadro de uma vez por todas e resolvendo os problemas industriais dos slides.',
        duration: '9 min de leitura',
        html: `
          <h3>1. O que diabos é 1 MOL?</h3>
          <p>Átomos são absurdamente minúsculos — impossível pesar 1 átomo numa balança. Então os químicos criaram um "pacotão", igual a gente compra ovos por <strong>dúzia (12)</strong> ou folhas por <strong>resma (500)</strong>. Só que o pacotão dos químicos se chama <strong>MOL</strong> e contém exatamente <strong>6,02 × 10<sup>23</sup> partículas</strong> (Constante de Avogadro)!</p>
          <p>A genialidade desse número é que a massa de <strong>1 mol</strong> de qualquer substância em gramas é exatamente igual à sua <strong>Massa Molar</strong> da Tabela Periódica (ex.: 1 mol de Água <span class="chem">H<sub>2</sub>O</span> = 2×1 + 16 = <strong>18 g</strong>)!</p>
          <div class="formula-box">PONTE DO MOL: &nbsp;1 mol = Massa Molar (g) = 6,02 × 10<sup>23</sup> partículas = 22,4 L (gás nas CNTP)</div>

          <h3>2. Reagente Limitante & Rendimento Industrial</h3>
          <p>Imagine fazer sanduíches com 2 fatias de pão + 1 fatia de queijo. Se você tem <strong>6 fatias de pão</strong> e <strong>5 de queijo</strong>, só saem <strong>3 sanduíches</strong> — o pão acabou primeiro (<strong>Reagente Limitante</strong>) e sobraram 2 fatias de queijo (<strong>Excesso</strong>)!</p>
          <div class="callout tip">
            <div class="callout-title">🧮 Macete para Achar o Limitante em 10 Segundos</div>
            1) Passe cada reagente para <strong>mols</strong>.<br>
            2) <strong>Divida os mols pelo coeficiente</strong> da equação balanceada.<br>
            3) O <strong>MENOR número</strong> indica o Reagente Limitante — faça todas as contas de produto usando SOMENTE ele!
          </div>
          <p>Na fábrica, impurezas e perdas impedem 100% de conversão, por isso medimos o <strong>Rendimento</strong>: <span class="chem">η = (Massa Real / Massa Teórica) × 100%</span>.</p>

          <div class="callout solved">
            <div class="callout-title">✅ Exercícios dos Slides 11, 18 e 19 Resolvidos</div>
            <div class="step-box">1) Bauxita (Slide 11):  2 Al₂O₃ + 3 C → 3 CO₂ + 4 Al
   Para 40 mol de Al₂O₃:  CO₂ = 40 × (3/2) = 60 mol  |  Al = 40 × (4/2) = 80 mol.

2) Rendimento Tiossulfato (Slide 18):  2 Na₂S₂O₃ + I₂ → 2 NaI + Na₂S₄O₆
   158 g Na₂S₂O₃ (MM=158) = 1 mol  ⇒  gera 0,5 mol teórico de Na₂S₄O₆ (MM=270) = 135 g.
   Obtidos 105 g real  ⇒  η = (105 / 135) × 100% = 77,8%.

3) Titânio (Slide 19):  TiCl₄ + 2 Mg → Ti + 2 MgCl₂
   TiCl₄: 3,54×10⁴ kg ÷ 189,7 = 1,866×10⁵ mol (÷1 = 1,866×10⁵) ← LIMITANTE!
   Mg:    1,13×10⁴ kg ÷ 24,3  = 4,650×10⁵ mol (÷2 = 2,325×10⁵) ← Excesso!
   Ti teórico = 1,866×10⁵ × 47,9 = 8,94×10³ kg  |  Real 7,91×10³ kg ⇒ η = 88,5%.</div>
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Moléculas Combinando</div>
              <h4>Visualizador de Reagente Limitante, Excesso & Rendimento</h4>
              <p>Varie os mols de H₂, O₂ e a % de Rendimento e veja em animação qual reagente zera primeiro e quantas moléculas sobram sem par!</p>
            </div>
            <button class="btn btn-if" data-open-demo="equilibrio" data-demo-sub="limitante" data-demo-title="🧪 Visualizador de Reagente Limitante & Rendimento">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Estequiometria: Rápido e Fácil (Conceito de Mol)', channel: 'Prof. Gabriel Cabral', dur: '14:41', url: 'https://www.youtube.com/watch?v=9PH2whlpg4o' },
          { title: 'Estequiometria com Reagente Limitante e em Excesso', channel: 'Prof. Gabriel Cabral', dur: '21:40', url: 'https://www.youtube.com/watch?v=8Z52nf3YVeA' }
        ]
      }
    ]
  }
);
