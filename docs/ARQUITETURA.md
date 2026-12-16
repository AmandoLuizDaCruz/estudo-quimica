# 🏗️ Arquitetura Técnica — Química Pro

Este documento descreve as decisões de arquitetura, a organização dos módulos JavaScript/CSS e como adicionar novos conteúdos, questões ou simulações ao projeto.

---

## 1. Princípios de Design

- **Zero dependências / Offline-first:** Nenhuma biblioteca externa (React, CDN, bundlers ou Node.js) é necessária. O projeto abre diretamente via protocolo `file://` ou servido por qualquer HTTP estático (Python, Nginx, GitHub Pages).
- **Namespace global determinístico:** Em vez de ES Modules (`type="module"`), que sofrem bloqueio de CORS ao abrir `index.html` via `file://`, todos os scripts compartilham um único namespace estruturado:
  ```js
  window.QuimicaApp = {
    data:  { trilha, cola, teoria, questoes },
    labs:  { ligacoes, vsepr, tom, pilha, eletrolise, equilibrio },
    games: { minigames, simulado },
    navigate(view, subTarget)
  };
  ```
- **Separação clara entre Dados, Renderização e Simulação:**
  - `js/data/*`: conteúdo puramente declarativo (fácil de revisar, corrigir ou expandir sem tocar na lógica da UI).
  - `js/labs/*`: cada laboratório é um módulo IIFE autônomo expondo estritamente `{ mount(container), unmount() }`.
  - `js/games/*`: motores de prática ativa e avaliação.
  - `js/app.js`: roteador de views, índice de busca global, glossário, tema e persistência.

---

## 2. Ciclo de Vida dos Laboratórios Animados

Para evitar vazamento de memória ou múltiplos loops `requestAnimationFrame` rodando em segundo plano quando o usuário muda de aba:

1. Ao entrar em um laboratório (`openLab(labKey)`), `app.js` chama `unmount()` no laboratório anterior (que define `state.active = false` e executa `cancelAnimationFrame(state.rafId)`).
2. Em seguida, chama `mount(hostElement)` no novo laboratório, que injeta os controles HTML, obtém os contextos Canvas 2D e inicia um único loop `requestAnimationFrame`.
3. Ao sair da seção **Laboratórios Animados** para outra view (como Apostila ou Simulado), `unmountActiveLab()` pausa imediatamente o loop ativo, economizando CPU/bateria.

### Motor 3D VSEPR (Sem WebGL)
O visualizador 3D em `js/labs/lab-vsepr.js` implementa projeção perspectiva própria sobre Canvas 2D:
- Vetores unitários 3D definem ligantes e pares isolados.
- Rotações matriciais em torno dos eixos `X` e `Y` respondem ao arraste de mouse/toque ou à auto-rotação.
- Ordenação por profundidade (*Painter's Algorithm* pelo eixo `z`) garante sobreposição visual correta entre ligações, esferas sombreadas com gradiente radial especular e lobos de pares isolados.

---

## 3. Persistência no Navegador (`localStorage`)

Todas as chaves usam o prefixo `qpro_`:

| Chave | Tipo | Finalidade |
|---|---|---|
| `qpro_done_nodes` | `JSON string[]` | IDs dos ramos da Trilha marcados como dominados |
| `qpro_theme` | `'dark' \| 'light'` | Preferência de tema visual |
| `qpro_best_nox`, `qpro_best_redox`, `qpro_best_match`, `qpro_best_bal` | `number` | Recordes individuais dos 4 mini-jogos |
| `qpro_last_simulado` | `string` | Resumo do último simulado finalizado (nota, % e tempo) |

---

## 4. Impressão da Cola de Prova (`css/print-cola.css`)

A folha de estilo `@media print`:
- Oculta sidebar, topbar, barra de ferramentas, modais e todas as views exceto `#view-cola`.
- Reorganiza os cards em 2 colunas com `break-inside: avoid` para evitar cortes no meio de tabelas ou fórmulas.
- Remove automaticamente o desfoque do **Modo Testar Memória** (`.mem-secret`) para que o PDF/papel impresso contenha todas as respostas legíveis.

---

## 5. Como Expandir o Projeto

### Adicionar novas questões ao Simulado
Edite `js/data/questoes-data.js` e adicione objetos ao array `simulado`:
```js
{
  id: 'q37',
  topic: 'eletroquimica', // 'ligacoes' | 'eletroquimica' | 'estequiometria'
  subtopic: 'Nome do Subtema',
  colaId: 'cola-faraday', // ID de um card em cola-data.js para link de revisão
  q: 'Enunciado da questão?',
  opts: ['Opção A', 'Opção B', 'Opção C', 'Opção D'],
  ans: 0, // Índice (0 a 3) da alternativa correta
  exp: 'Resolução comentada passo a passo.'
}
```

### Adicionar novos cards na Cola de Prova
Em `js/data/cola-data.js`, envolva os termos-chave com `<span class="mem-secret">...</span>` para que eles funcionem automaticamente com o **Modo Testar Memória**.
