# 🏗️ Arquitetura Técnica — Química Teórica (IFSULDEMINAS)

Este documento detalha o design system claro, o fluxo de navegação linear, o ciclo de vida dos modais de demonstração e o algoritmo de sorteio da Prova Final.

---

## 1. Identidade Visual ("Daylight Crisp Academic")

Adota a estética oficial utilizada no **Seminário de Química do IFSULDEMINAS — Campus Poços de Caldas**:
- **100% Tema Claro de Alto Contraste (WCAG AAA):** fundo `#f4f7fb` com pontilhado sutil, superfícies brancas `#ffffff`, texto `#0b1220` / `#1e293b`, fonte principal `Tahoma` + `JetBrains Mono` para fórmulas.
- **Paleta institucional:** verde IFSULDEMINAS (`#15803d` / `#2f9e41`) e vermelho (`#d92626`), combinados com acentos semânticos em modo claro (ciano `#0e7490`, índigo `#4338ca`, âmbar `#b45309`, violeta `#6d28d9`, rosa `#be123c`).

---

## 2. Arquitetura Zero-Dependências & Fluxo de 4 Etapas

Para rodar diretamente ao dar duplo clique em `index.html` (`file://`) ou via GitHub Pages sem build step, todos os módulos compartilham `window.QuimicaApp`:

```js
window.QuimicaApp = {
  data:  { modules, trilha, cola, questoes },
  labs:  { tabela, ligacoes, vsepr, tom, pilha, eletrolise, equilibrio },
  games: { minigames, simulado },
  navigate(view, subTarget) // 'aulas' | 'cola' | 'jogos' | 'prova'
};
```

### Demonstrações em Modal (Sem Tirar o Estudante da Aula)
Cada aula teórica embute cards `.demo-launch-card` com `data-open-demo="<labKey>"` e opcional `data-demo-sub="<subTab>"`.
1. Ao clicar, `openDemoModal()` abre `#demo-modal-backdrop` sobre a aula, congela o scroll de fundo e chama `App.labs[labKey].mount(host, subTab)`.
2. Ao clicar em **"✕ Fechar e Voltar para a Aula"** (ou pressionar `ESC`), `closeDemoModal()` executa `unmount()` (cancelando o `requestAnimationFrame`) e devolve o estudante exatamente ao ponto de leitura anterior.

---

## 3. Motor da Prova Final (Sorteio Inteligente de 10 Questões)

Em `js/games/simulado.js`:
- O banco total soma **66 questões únicas** (`questoes-data.js` + `questoes-extra.js`), cada uma associada a `topic`, `lessonId` e `colaId`.
- Na opção **Prova Completa**, `drawTenQuestions('completa')` sorteia exatamente **10 questões balanceadas** (1 Base/Tabela + 4 Ligações + 4 Eletroquímica + 1 Estequiometria).
- A função `smartPick()` consulta `localStorage.qpro_recent_qids` (últimas 30 questões sorteadas) e prioriza questões inéditas, evitando repetições entre provas consecutivas.
- Ao entregar a prova, cada questão errada gera um card de diagnóstico com botão direto para reabrir a **aula exata (`lessonId`)** onde o conceito é ensinado.

---

## 4. Chaves de Persistência (`localStorage`)

| Chave | Finalidade |
|---|---|
| `qpro_current_lesson` | Última aula aberta pelo estudante |
| `qpro_done_lessons` | Array de IDs das aulas marcadas como concluídas (`0..14`) |
| `qpro_games_played` | Array dos mini-jogos já completados (`0..5`) |
| `qpro_best_<jogo>` | Recorde individual em cada um dos 5 mini-jogos |
| `qpro_recent_qids` | Últimos 30 IDs sorteados para evitar repetição na Prova Final |
| `qpro_exam_history` | Histórico das últimas 10 provas finais (nota, foco e tempo) |
