# Laboratório de inovação

Quarenta mecânicas avaliadas com a mesma régua, para decidir o que testar, o que esperar e o que não fazer.

Data: 23/12/2026

## O que importa

1. **Uma mecânica define a identidade do jogo: [Repo do Dia](#31-repo-do-dia).** Tem a maior nota (17) e é a base de quase todas as outras boas.
2. **As cinco primeiras a implementar** são Developer Evolution (só o registro), Repository Archaeology, Repo do Dia, Continuous Integration e Rubber Duck Debugging.
3. **Nada mais entra antes do portão** do soft launch (GG-GROWTH-004). O problema do jogo não é falta de recurso. É ninguém voltar e ninguém novo chegar.
4. **Hackathon é a expansão natural, não o começo.** Startup, raid e fusão de cartas consumiriam meses sem responder se alguém volta.

Todas as notas são julgamento de design, não medição. Só há simulação onde o texto diz. Nenhuma destas mecânicas foi jogada por alguém de fora.

Regras completas dos modos: [MODES.md](MODES.md). Ordem de trabalho: [roadmap](../GIT_GACHA_MASTER_ROADMAP.md). Por que esta direção: [ADR-0001](../decisions/ADR-0001-development-strategy.md). Os nomes são de trabalho, porque o nome público ainda está em decisão (D-01).

## Critérios e fórmula

Cada critério vai de 1 (muito baixo) a 5 (muito alto).

| Sigla | Critério | Pergunta | Efeito |
|---|---|---|---|
| D | Diversão potencial | Eu faria isto sem prêmio? | soma |
| I | Impacto | Muda o motivo de jogar ou é detalhe? | soma |
| O | Originalidade | Outro jogo poderia copiar trocando os nomes? | soma |
| J | Rejogabilidade | A décima vez ainda é diferente? | soma |
| R | Retenção | Dá motivo para voltar amanhã? | soma |
| G | Crescimento | Traz alguém novo? | soma |
| C | Complexidade | Quanto código e quanta regra nova? | subtrai |
| K | Risco | Qual a chance de falhar ou causar dano? | subtrai |
| M | Manutenção | Quanto trabalho exige para sempre? | subtrai |

**Nota = (D + I + O + J + R + G) − (C + K + M)**

A nota vai de −9 a 27. Em empate, fica na frente quem tem a menor soma de custos (C + K + M).

A nota compara ideias. A **prioridade** também olha a dependência e o portão, e usa a escala do roadmap: P1 essencial, P2 alto impacto, P3 complementar, P4 experimental, ICEBOX guardada. Uma ideia barata pode ter nota alta e esperar, porque sem o Repo do Dia ela não existe.

**Quanto a régua aguenta.** Testei três pesos diferentes:

| Peso | O que muda |
|---|---|
| Diversão e impacto em dobro | Repo do Dia segue em 1º. Hackathon sobe para 3º, com a mesma nota do 2º (Vaga de Contribuidor) |
| Retenção e crescimento em dobro | Repo do Dia segue em 1º. Friday Deploy, Pull Request e First Edition entram no top 10. Semana Semver, Rubber Duck Debugging e Hackathon saem |
| Todos os custos em dobro | Continuous Integration passa a 1º e Repo do Dia cai para 11º |

O terceiro caso é um aviso útil: o Repo do Dia é caro. Quase todas as ideias baratas que o ultrapassam dependem dele. Por isso o primeiro passo é um protótipo sem banco, e não a versão completa.

## As 40 em uma tabela

Ordem por nota. Esforço: P = 1 rodada, M = 2 a 4, G = 5 ou mais. Clique no nome para ver a ficha.

| Nº | Mecânica | D | I | O | J | R | G | C | K | M | Nota | Esforço | Prioridade |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 31 | [Repo do Dia](#31-repo-do-dia) | 4 | 5 | 4 | 4 | 5 | 5 | 4 | 3 | 3 | **17** | G | P1 |
| 13 | [Continuous Integration](#13-continuous-integration) | 3 | 3 | 2 | 2 | 3 | 5 | 1 | 1 | 1 | **15** | P | P1 |
| 40 | [Code Golf](#40-code-golf) | 4 | 3 | 3 | 5 | 3 | 2 | 2 | 2 | 1 | **15** | P | P4 |
| 32 | [Vaga de Contribuidor](#32-vaga-de-contribuidor) | 4 | 4 | 4 | 2 | 3 | 5 | 2 | 3 | 2 | **15** | P | P1 |
| 36 | [Pair Programming](#36-pair-programming) | 4 | 3 | 4 | 3 | 3 | 5 | 3 | 3 | 2 | **14** | M | P4 |
| 37 | [Semana Semver](#37-semana-semver) | 3 | 3 | 3 | 3 | 4 | 1 | 2 | 1 | 1 | **13** | P | P4 |
| 20 | [Rubber Duck Debugging](#20-rubber-duck-debugging) | 3 | 4 | 3 | 4 | 3 | 1 | 3 | 1 | 1 | **13** | M | P2 |
| 29 | [Repository Archaeology](#29-repository-archaeology) | 3 | 4 | 4 | 2 | 3 | 3 | 2 | 1 | 3 | **13** | M | P1 |
| 30 | [Developer Evolution](#30-developer-evolution) | 3 | 4 | 5 | 1 | 4 | 3 | 3 | 2 | 2 | **13** | M | P1 |
| 28 | [Hackathon](#28-hackathon) | 5 | 5 | 3 | 5 | 3 | 3 | 5 | 3 | 3 | **13** | G | P2 |
| 35 | [Issue Reaberta](#35-issue-reaberta) | 3 | 2 | 3 | 3 | 3 | 2 | 2 | 1 | 1 | **12** | P | P4 |
| 4 | [Code Review](#4-code-review) | 4 | 3 | 4 | 3 | 2 | 1 | 2 | 2 | 1 | **12** | P | P4 |
| 21 | [Friday Deploy](#21-friday-deploy) | 3 | 2 | 3 | 2 | 3 | 4 | 2 | 2 | 1 | **12** | P | P4 |
| 33 | [Diff do Dia](#33-diff-do-dia) | 3 | 3 | 3 | 2 | 3 | 3 | 2 | 2 | 1 | **12** | P | P4 |
| 3 | [Pull Request](#3-pull-request) | 3 | 3 | 4 | 3 | 3 | 4 | 3 | 3 | 2 | **12** | M | P4 |
| 34 | [Issue Aberta](#34-issue-aberta) | 4 | 4 | 4 | 5 | 3 | 4 | 4 | 4 | 4 | **12** | G | P4 |
| 10 | [Dependency Hell](#10-dependency-hell) | 4 | 2 | 3 | 3 | 2 | 2 | 2 | 2 | 1 | **11** | P | P4 |
| 38 | [Álbum do Projeto](#38-álbum-do-projeto) | 3 | 4 | 3 | 3 | 4 | 2 | 3 | 2 | 3 | **11** | M | P2 |
| 24 | [First Edition](#24-first-edition) | 3 | 4 | 4 | 2 | 4 | 4 | 4 | 3 | 3 | **11** | G | P2 |
| 12 | [Git Blame](#12-git-blame) | 3 | 3 | 2 | 3 | 2 | 1 | 2 | 1 | 1 | **10** | P | P2 |
| 18 | [Legacy Code](#18-legacy-code) | 3 | 2 | 3 | 2 | 3 | 3 | 2 | 2 | 2 | **10** | P | P3 |
| 1 | [Fork](#1-fork) | 4 | 3 | 3 | 4 | 2 | 1 | 3 | 2 | 2 | **10** | M | P4 |
| 39 | [Quem Fez Isto?](#39-quem-fez-isto) | 4 | 2 | 2 | 3 | 3 | 3 | 2 | 2 | 3 | **10** | P | P4 |
| 5 | [Technical Debt](#5-technical-debt) | 4 | 3 | 4 | 4 | 2 | 1 | 3 | 3 | 2 | **10** | M | P2 |
| 26 | [Stack Builder](#26-stack-builder) | 4 | 4 | 2 | 4 | 3 | 1 | 3 | 3 | 2 | **10** | M | P2 |
| 22 | [Open Source Maintainer](#22-open-source-maintainer) | 2 | 4 | 4 | 1 | 3 | 4 | 3 | 3 | 3 | **9** | M | P3 |
| 7 | [Rollback](#7-rollback) | 3 | 2 | 2 | 3 | 2 | 1 | 2 | 2 | 1 | **8** | P | P4 |
| 15 | [Garbage Collection](#15-garbage-collection) | 3 | 2 | 3 | 3 | 1 | 1 | 2 | 2 | 1 | **8** | P | P4 |
| 16 | [Parallel Processing](#16-parallel-processing) | 4 | 3 | 3 | 3 | 2 | 1 | 3 | 3 | 2 | **8** | M | P4 |
| 23 | [Wrapped](#23-wrapped) | 3 | 3 | 2 | 1 | 2 | 5 | 3 | 2 | 3 | **8** | M | P2 |
| 6 | [Refactor](#6-refactor) | 3 | 2 | 2 | 3 | 1 | 1 | 2 | 2 | 1 | **7** | P | P4 |
| 17 | [Memory Leak](#17-memory-leak) | 3 | 2 | 3 | 3 | 2 | 1 | 2 | 3 | 2 | **7** | P | P4 |
| 19 | [Bus Factor](#19-bus-factor) | 3 | 3 | 4 | 3 | 1 | 1 | 3 | 3 | 2 | **7** | M | ICEBOX |
| 8 | [Hotfix](#8-hotfix) | 3 | 2 | 2 | 3 | 1 | 1 | 3 | 2 | 1 | **6** | M | ICEBOX |
| 2 | [Merge](#2-merge) | 4 | 3 | 3 | 4 | 2 | 2 | 5 | 4 | 3 | **6** | G | ICEBOX |
| 14 | [Cache](#14-cache) | 2 | 2 | 3 | 3 | 1 | 1 | 3 | 2 | 2 | **5** | M | ICEBOX |
| 9 | [Dependencies](#9-dependencies) | 3 | 3 | 3 | 3 | 2 | 1 | 4 | 3 | 3 | **5** | G | ICEBOX |
| 11 | [Open Source Network](#11-open-source-network) | 2 | 3 | 4 | 1 | 2 | 3 | 4 | 3 | 3 | **5** | G | ICEBOX |
| 25 | [Community Raid](#25-community-raid) | 3 | 3 | 2 | 3 | 3 | 3 | 5 | 4 | 4 | **4** | G | ICEBOX |
| 27 | [Startup Mode](#27-startup-mode) | 3 | 2 | 2 | 2 | 3 | 1 | 5 | 4 | 5 | **-1** | G | ICEBOX |

## Como elas se encaixam

```mermaid
flowchart TD
  A["Própria carta sem login"] --> B["Repo do Dia"]
  B --> C["Grade de checks (Continuous Integration)"]
  B --> D["Causa e dica (Git Blame, Rubber Duck)"]
  B --> E["História (Repository Archaeology)"]
  F["Retratos (Developer Evolution)"] --> G["First Edition"]
  F --> H["Wrapped 2027"]
  B --> P{"Portão: D1 ≥ 20% e D7 ≥ 6%"}
  P -->|"passou"| I["Variantes baratas: Semana Semver, Code Golf, Friday Deploy"]
  P -->|"passou"| J["Rival à vista e Stack Builder"]
  J --> K["Hackathon"]
  K --> M["Technical Debt e outras ferramentas"]
  P -->|"não passou"| N["Iterar uma vez ou parar"]
```

## Fichas

Os números dos exemplos são ilustrativos. Os cortes de sucesso são propostas para discutir antes do teste, exceto os do portão e os que já estão no roadmap. "Sem tarefa" quer dizer que a ideia só existe neste documento.

Três regras valem para todas:

- nada recompensa atividade no GitHub nem cria conteúdo lá;
- nada muda a chance de sorteio de um dev nos packs;
- nada ridiculariza quem está na carta, e a remoção de um dev vale em todo lugar.

## Trinta conceitos de desenvolvimento adaptados

### 1. Fork

**Nota 10 · P4 · candidata a ferramenta do GG-RUN-001**

- **Conceito:** No Hackathon, depois de vencer um repositório, você copia um dev do time vencido para o seu time, só até o fim da partida.
- **Exemplo:** Venci a fase 2, que tinha uma carta Rust. Faço o fork dela e tiro meu JavaScript, porque a fase 3 bate forte no primeiro turno.
- **Decisão que cria:** Ficar com um time afinado ou trocar uma peça por outra que resolve a próxima fase.
- **Originalidade 3, impacto 3, rejogabilidade 4:** Capturar peça do rival é conhecido no gênero. Aqui o nome explica a regra sozinho.
- **Complexidade 3 (esforço M), manutenção 2:** Usa cartas que já estão na partida.
- **Depende de:** Hackathon jogável.
- **Risco 2:** Virar escolha automática quando a carta copiada é sempre mais forte. A cópia nunca entra na coleção, para não furar a regra de uma carta por dev.
- **Protótipo mínimo:** Duas fases encadeadas em papel, com uma troca permitida.
- **Sucesso:** No simulador, trocar ajuda em 40 a 60% dos casos. Acima disso, é escolha automática.

### 2. Merge

**Nota 6 · ICEBOX · sem tarefa**

- **Conceito:** Duas cartas dividem uma vaga durante a partida: os números de uma e a passiva da outra. Linguagens sem afinidade geram um conflito que custa caro.
- **Exemplo:** Junto os números de uma carta Java com o escudo de uma Rust. Ganho uma peça ótima e fico com uma carta a menos.
- **Decisão que cria:** Um corpo forte ou dois corpos comuns.
- **Originalidade 3, impacto 3, rejogabilidade 4:** Fusão é clássica em jogos de carta. A regra de conflito é o toque próprio.
- **Complexidade 5 (esforço G), manutenção 3:** Cada passiva nova multiplica os testes.
- **Depende de:** Hackathon, Technical Debt e um motor que aceite passiva emprestada.
- **Risco 4:** São 17 passivas, ou 136 pares para testar. Também fica estranho fundir duas pessoas reais numa carta só.
- **Protótipo mínimo:** Só no simulador: 10 pares, sem tela.
- **Sucesso:** Nenhum par acima de 58% de vitória contra o conjunto. Se 3 ou mais passarem, encerrar.

### 3. Pull Request

**Nota 12 · P4 · sem tarefa**

- **Conceito:** Depois de perder o Repo do Dia, você manda um link para um amigo. Ele propõe uma única troca no seu time, e você aceita ou recusa. Nada é criado no GitHub.
- **Exemplo:** Perdi as 3 tentativas. Meu amigo sugere trocar o segundo dev. Aceito, vence, e o resultado mostra os dois nomes.
- **Decisão que cria:** Quem ajuda precisa achar a troca certa. Quem recebe decide se confia.
- **Originalidade 4, impacto 3, rejogabilidade 3:** Ajuda assíncrona com uma mudança só é rara. A graça está em consertar o time dos outros.
- **Complexidade 3 (esforço M), manutenção 2:** Link, estado da proposta e aviso de resposta.
- **Depende de:** Repo do Dia publicado e links que sobrevivem ao cadastro (GG-GROWTH-001).
- **Risco 3:** Precisa de amigos, e trocas e presentes têm zero uso hoje. A resposta pode vazar no grupo.
- **Protótipo mínimo:** Link com o time perdido codificado no endereço, sem banco.
- **Sucesso:** De cada 10 links enviados, 4 recebem proposta.

### 4. Code Review

**Nota 12 · P4 · sem tarefa**

- **Conceito:** Uma revisão por desafio. Você aponta uma escolha e o jogo responde "aprovada" ou "mudanças pedidas".
- **Exemplo:** Coloco Python na fase 1 e peço revisão. Vem "mudanças pedidas". Agora sei que o erro está ali, não na fase 3.
- **Decisão que cria:** Sobre qual das três vagas gastar a única pergunta.
- **Originalidade 4, impacto 3, rejogabilidade 3:** Leva a dedução de jogos de senha para a escalação. Funciona porque o gerador já testou as 336 escalações.
- **Complexidade 2 (esforço P), manutenção 1:** Consulta a um resultado já calculado.
- **Depende de:** Gerador do Repo do Dia.
- **Risco 2:** Facilitar demais um desafio que já mostra o rival.
- **Protótipo mínimo:** Ligar a dica em 2 dos 5 desafios do protótipo.
- **Sucesso:** Com a dica, mais gente vence na terceira tentativa, e nem todos perguntam sobre a mesma vaga.

### 5. Technical Debt

**Nota 10 · P2 · parte do GG-RUN-001**

- **Conceito:** No Hackathon, as ferramentas fortes geram dívida. A dívida cobra juros na fase final.
- **Exemplo:** Pego "+20% de ATK agora" e fico com 2 de dívida. Na fase final, cada ponto tira 3% da DEF do time.
- **Decisão que cria:** Vencer fácil agora ou chegar inteiro ao fim.
- **Originalidade 4, impacto 3, rejogabilidade 4:** O tema é a regra: todo dev entende sem tutorial.
- **Complexidade 3 (esforço M), manutenção 2:** Um contador e uma tabela de juros para calibrar.
- **Depende de:** Hackathon.
- **Risco 3:** Uma resposta dominar. Foi o que aconteceu com a postura "Ship, Balanced ou Refactor" na simulação: ou uma vencia sempre, ou a escolha rendia de 1,6 a 2,9 pontos.
- **Protótipo mínimo:** Simular partidas com três políticas: nunca, sempre e às vezes pegar dívida.
- **Sucesso:** A política "às vezes" vence as outras duas por 5 pontos ou mais.

### 6. Refactor

**Nota 7 · P4 · candidata a ferramenta do GG-RUN-001**

- **Conceito:** Entre fases do Hackathon, abrir mão da ferramenta oferecida para apagar dívida.
- **Exemplo:** Tenho 2 de dívida e o chefe é o próximo. Recuso a ferramenta e chego limpo.
- **Decisão que cria:** Crescer ou arrumar a casa.
- **Originalidade 2, impacto 2, rejogabilidade 3:** É o freio da dívida, não uma mecânica sozinha.
- **Complexidade 2 (esforço P), manutenção 1:** Um botão e uma regra.
- **Depende de:** Technical Debt.
- **Risco 2:** Virar obrigação sem graça antes do chefe.
- **Protótipo mínimo:** Quarta opção no simulador da dívida.
- **Sucesso:** Usado em 20 a 50% das partidas simuladas que vencem.

### 7. Rollback

**Nota 8 · P4 · candidata a ferramenta do GG-RUN-001**

- **Conceito:** Uma vez por Hackathon, desfazer a última fase e escolher de novo. Custa a ferramenta ganha nela.
- **Exemplo:** Perco a fase 4 por causa da ordem. Volto para antes da luta, reordeno e sigo sem a ferramenta.
- **Decisão que cria:** Gastar cedo ou guardar para o chefe.
- **Originalidade 2, impacto 2, rejogabilidade 3:** Desfazer é comum em jogos. No Repo do Dia ele não acrescenta nada, porque as 3 tentativas já cumprem o papel.
- **Complexidade 2 (esforço P), manutenção 1:** Guardar o estado anterior da partida.
- **Depende de:** Hackathon com partida salva no servidor.
- **Risco 2:** Se for grátis, tira o peso das escolhas.
- **Protótipo mínimo:** Uma ficha de "volta" no teste em papel.
- **Sucesso:** Metade das pessoas chega ao chefe ainda com a ficha.

### 8. Hotfix

**Nota 6 · ICEBOX · sem tarefa**

- **Conceito:** Trocar uma carta no meio da luta, depois de perder o primeiro confronto.
- **Exemplo:** Meu primeiro dev caiu. Troco o segundo por uma carta com vantagem sobre quem ficou.
- **Decisão que cria:** Qual carta entra, com a luta andando.
- **Originalidade 2, impacto 2, rejogabilidade 3:** Parece emocionante, mas o ganho medido é pequeno.
- **Complexidade 3 (esforço M), manutenção 1:** A batalha hoje é calculada inteira antes do replay. Pausar muda o motor e a tela.
- **Depende de:** Batalha com pausa e reserva de cartas.
- **Risco 2:** Na simulação, trocar a segunda carta depois de perder a primeira rendeu só 2,1 pontos. Ver o rival antes rendeu 13,1.
- **Protótipo mínimo:** Nenhum. O número acima já responde.
- **Sucesso:** Só reabrir se uma versão nova passar de 8 pontos na simulação.

### 9. Dependencies

**Nota 5 · ICEBOX · sem tarefa**

- **Conceito:** Cada carta pede uma linguagem na vaga anterior. Se o pedido é atendido, ela entra mais forte.
- **Exemplo:** Minha carta TypeScript pede JavaScript antes dela. Monto JS, TS e Go nessa ordem.
- **Decisão que cria:** Atender a corrente ou alinhar tipos com o rival.
- **Originalidade 3, impacto 3, rejogabilidade 3:** Dá valor à ordem mesmo sem ver o rival.
- **Complexidade 4 (esforço G), manutenção 3:** Um grafo de pedidos entre 18 linguagens para equilibrar.
- **Depende de:** Stack Builder medido.
- **Risco 3:** Terceira camada de bônus sobre tipos e famílias. Fica difícil de ler numa tela de 375 px.
- **Protótipo mínimo:** Simular 6 correntes, sem tela.
- **Sucesso:** Rende 5 pontos a mais do que as famílias sozinhas. Abaixo disso, encerrar.

### 10. Dependency Hell

**Nota 11 · P4 · sem tarefa**

- **Conceito:** Variante do Repo do Dia. Entre os 8 devs oferecidos, dois pares não podem ser escalados juntos.
- **Exemplo:** As duas melhores respostas para as fases 1 e 3 estão no mesmo par. Preciso de um plano B.
- **Decisão que cria:** De qual das duas peças boas abrir mão.
- **Originalidade 3, impacto 2, rejogabilidade 3:** Uma restrição simples muda o problema: sobram 264 das 336 escalações.
- **Complexidade 2 (esforço P), manutenção 1:** O mesmo filtro automático valida.
- **Depende de:** Gerador do Repo do Dia.
- **Risco 2:** Parecer que duas pessoas não se dão. O texto fala de pacotes em conflito, nunca de pessoas.
- **Protótipo mínimo:** Um dos 5 desafios do protótipo com a restrição.
- **Sucesso:** As pessoas entendem a regra sem explicação e citam o conflito ao contar como venceram.

### 11. Open Source Network

**Nota 5 · ICEBOX · sem tarefa**

- **Conceito:** A coleção vira um grafo. Devs que trabalharam no mesmo projeto aparecem ligados.
- **Exemplo:** Tiro uma carta nova e três linhas se acendem: aqueles quatro mantiveram o mesmo projeto.
- **Decisão que cria:** Quase nenhuma. É contemplação.
- **Originalidade 4, impacto 3, rejogabilidade 1:** Só um jogo de pessoas reais pode fazer isto. Mas olha-se uma vez.
- **Complexidade 4 (esforço G), manutenção 3:** Atualizar ligações e tratar remoções de devs.
- **Depende de:** Carta com projeto principal (GG-CARD-003) e lista de contribuidores por projeto.
- **Risco 3:** Gasta a cota do GitHub, que já é o gargalo do jogo.
- **Protótipo mínimo:** Imagem estática da coleção do dono, com ligações feitas à mão.
- **Sucesso:** Pessoas pedem a própria imagem sem oferta.

### 12. Git Blame

**Nota 10 · P2 · parte do GG-BATTLE-004**

- **Conceito:** Depois da derrota, o jogo aponta o momento em que a luta virou. A culpa é da escolha, nunca do dev.
- **Exemplo:** "A luta virou na fase 2: o Python deles tinha vantagem sobre o seu JavaScript."
- **Decisão que cria:** O que mudar na próxima tentativa.
- **Originalidade 2, impacto 3, rejogabilidade 3:** Boa explicação já existe em autobattlers. Aqui ela falta por completo.
- **Complexidade 2 (esforço P), manutenção 1:** Frases nos dois idiomas para cada causa.
- **Depende de:** Registro da batalha, que já existe.
- **Risco 1:** Soar como crítica a uma pessoa real.
- **Protótipo mínimo:** Uma frase de causa nos 5 desafios fixos.
- **Sucesso:** Quem perdeu consegue repetir o motivo com as próprias palavras.

### 13. Continuous Integration

**Nota 15 · P1 · parte do GG-PVE-002**

- **Conceito:** Cada fase é um check. O resultado do dia é uma grade de checks, 🟩 para fase vencida e ⬛ para fase perdida, pronta para colar numa conversa.
- **Exemplo:** Tentativa 1: ⬛🟩⬛. Tentativa 2: 🟩🟩🟩. Copio e mando no grupo.
- **Decisão que cria:** Não cria decisão na partida. Cria a vontade de comparar.
- **Originalidade 2, impacto 3, rejogabilidade 2:** O formato vem do Wordle. O visual de pipeline é nosso.
- **Complexidade 1 (esforço P), manutenção 1:** Texto puro, sem imagem.
- **Depende de:** Repo do Dia.
- **Risco 1:** A grade entregar a solução. Por isso ela não mostra nomes nem linguagens.
- **Protótipo mínimo:** Botão "copiar resultado" no protótipo.
- **Sucesso:** No playtest, alguém manda a grade para outra pessoa sem pedido.

### 14. Cache

**Nota 5 · ICEBOX · sem tarefa**

- **Conceito:** Ferramenta do Hackathon: o último efeito de passiva da carta que caiu fica guardado e dispara na entrada da próxima.
- **Exemplo:** Minha Ruby cai no momento mais forte, e a próxima carta entra com o ataque dela.
- **Decisão que cria:** Qual passiva deixar por último.
- **Originalidade 3, impacto 2, rejogabilidade 3:** Boa para quem já domina o jogo. Invisível para os demais.
- **Complexidade 3 (esforço M), manutenção 2:** Caso especial para cada uma das 17 passivas.
- **Depende de:** Hackathon e passivas corrigidas (GG-BATTLE-006).
- **Risco 2:** Efeito difícil de explicar em uma linha.
- **Protótipo mínimo:** Só no simulador, com 4 passivas.
- **Sucesso:** Muda a melhor ordem em 20% das partidas.

### 15. Garbage Collection

**Nota 8 · P4 · candidata a ferramenta do GG-RUN-001**

- **Conceito:** No Hackathon, descartar uma ferramenta guardada para apagar 2 de dívida.
- **Exemplo:** A ferramenta que me salvou na fase 1 já não serve. Descarto e entro no chefe sem juros.
- **Decisão que cria:** O que ainda é útil e o que virou peso.
- **Originalidade 3, impacto 2, rejogabilidade 3:** Dá um segundo uso para escolhas antigas.
- **Complexidade 2 (esforço P), manutenção 1:** Uma regra.
- **Depende de:** Technical Debt.
- **Risco 2:** Competir com Refactor pelo mesmo papel. Só um dos dois deve ficar.
- **Protótipo mínimo:** Trocar Refactor por esta no simulador e comparar.
- **Sucesso:** Mais partidas vencedoras diferentes entre si do que com Refactor.

### 16. Parallel Processing

**Nota 8 · P4 · sem tarefa**

- **Conceito:** Variante com três lutas ao mesmo tempo. Cada dev enfrenta só o rival da sua fase, e vence quem levar duas.
- **Exemplo:** Entrego a fase 2 de propósito com minha pior carta e garanto a 1 e a 3.
- **Decisão que cria:** Qual fase sacrificar.
- **Originalidade 3, impacto 3, rejogabilidade 3:** Troca a pergunta da ordem pela do sacrifício. A luta também fica mais curta.
- **Complexidade 3 (esforço M), manutenção 2:** Um segundo formato de batalha para manter e explicar.
- **Depende de:** Repo do Dia e uma função que resolva um contra um.
- **Risco 3:** Sacrificar a mais forte pode virar receita única.
- **Protótipo mínimo:** Simular 200 desafios com a regra e contar as soluções.
- **Sucesso:** Pelo menos 20% dos desafios passam no filtro, e a fase sacrificada varia.

### 17. Memory Leak

**Nota 7 · P4 · sem tarefa**

- **Conceito:** Regra do dia: a cada 10 turnos, todos perdem 5% da vida máxima.
- **Exemplo:** Meu time defensivo vence hoje, mas não com vazamento. Troco TypeScript por C++.
- **Decisão que cria:** Resistência ou velocidade.
- **Originalidade 3, impacto 2, rejogabilidade 3:** Um relógio visível muda quais passivas valem a pena.
- **Complexidade 2 (esforço P), manutenção 2:** Regra nova no motor, que precisa ficar isolada do Ranked.
- **Depende de:** Repo do Dia e explicação do resultado.
- **Risco 3:** A luta mediana tem pouco mais de 50 turnos (simulação), então o efeito acumulado chega a 25% da vida. Pode atropelar todo o resto.
- **Protótipo mínimo:** Simular com 3%, 5% e 8%.
- **Sucesso:** Muda a melhor escalação em 30% dos desafios sem eliminar nenhuma família.

### 18. Legacy Code

**Nota 10 · P3 · tema do GG-EVENT-001**

- **Conceito:** Uma semana de projetos clássicos no Repo do Dia. Na tela o nome é "Clássicos", porque "legado" soa como defeito.
- **Exemplo:** Segunda abre com um projeto dos anos 1990. A ficha conta por que ele ainda roda em tudo.
- **Decisão que cria:** A mesma do Repo do Dia, com linguagens que aparecem pouco.
- **Originalidade 3, impacto 2, rejogabilidade 2:** O tema atrai conversa. A regra não muda.
- **Complexidade 2 (esforço P), manutenção 2:** Escolher 7 repositórios e revisar textos.
- **Depende de:** Repo do Dia estável e calendário por arquivo.
- **Risco 2:** Tom de deboche com quem mantém esses projetos.
- **Protótipo mínimo:** Um clássico entre os 5 desafios.
- **Sucesso:** O clássico tem tantos compartilhamentos quanto os outros, ou mais.

### 19. Bus Factor

**Nota 7 · ICEBOX · sem tarefa**

- **Conceito:** Se uma carta concentra mais da metade da força do time, as outras enfraquecem quando ela cai. Na tela o nome é "ponto único de falha".
- **Exemplo:** Tenho uma Legendary e duas Common. Se a Legendary cair, acabou. Prefiro três Rare.
- **Decisão que cria:** Uma estrela ou um time equilibrado.
- **Originalidade 4, impacto 3, rejogabilidade 3:** Ataca direto o hábito de escolher os maiores números.
- **Complexidade 3 (esforço M), manutenção 2:** Mais uma regra para o jogador lembrar.
- **Depende de:** Rival visível (GG-BATTLE-005) e simulação própria.
- **Risco 3:** O nome original brinca com a morte de alguém, e as cartas são pessoas. Também castiga o novato que tirou uma carta ótima.
- **Protótipo mínimo:** Simular com penalidades de 10% e 20%.
- **Sucesso:** O melhor time muda em 15% dos casos sem piorar a vida de quem tem 10 cartas.

### 20. Rubber Duck Debugging

**Nota 13 · P2 · parte do GG-BATTLE-004**

- **Conceito:** Depois da derrota, um pato faz uma pergunta que ajuda. Se pedirem, ele mostra uma troca que mudaria o resultado, sempre já simulada.
- **Exemplo:** "Quem na sua reserva tem vantagem sobre a fase 2?" Troco a ordem e venço.
- **Decisão que cria:** Tentar achar sozinho ou aceitar a dica.
- **Originalidade 3, impacto 4, rejogabilidade 4:** Dá personagem e voz a uma função útil.
- **Complexidade 3 (esforço M), manutenção 1:** Poucas perguntas, escritas nos dois idiomas.
- **Depende de:** Git Blame e o simulador, que já existe.
- **Risco 1:** Resolver o desafio pela pessoa. No Repo do Dia, a troca só aparece depois da última tentativa.
- **Protótipo mínimo:** Só a pergunta, sem a troca, nos 5 desafios.
- **Sucesso:** A maioria de quem perde tenta de novo na mesma sessão.

### 21. Friday Deploy

**Nota 12 · P4 · sem tarefa**

- **Conceito:** Na sexta, dá para abrir mão das 3 tentativas e jogar com uma só. Quem vence ganha um selo da semana. Sem BITS e sem perder a sequência.
- **Exemplo:** Confiro a escalação três vezes, aperto "deploy na sexta" e mando o resultado no grupo do trabalho.
- **Decisão que cria:** Segurança ou glória.
- **Originalidade 3, impacto 2, rejogabilidade 2:** A piada é conhecida, e por isso se explica sozinha.
- **Complexidade 2 (esforço P), manutenção 1:** Um selo e uma opção na tela.
- **Depende de:** Repo do Dia com sequência e grade.
- **Risco 2:** Virar aposta. Por isso não há moeda envolvida.
- **Protótipo mínimo:** Botão "uma tentativa só" no protótipo.
- **Sucesso:** Um terço dos jogadores de sexta escolhe a opção.

### 22. Open Source Maintainer

**Nota 9 · P3 · GG-CARD-005**

- **Conceito:** O dev retratado reivindica a própria carta e escolhe a frase, o projeto em destaque e a moldura. Sem vantagem em batalha.
- **Exemplo:** Entro com o GitHub, troco a frase da carta e aponto para o projeto que mais me orgulha.
- **Decisão que cria:** Como quero ser lembrado.
- **Originalidade 4, impacto 4, rejogabilidade 1:** A carta passa a ter dono, e ele tem motivo para mostrar.
- **Complexidade 3 (esforço M), manutenção 3:** Denúncia, revisão de links e troca de dono.
- **Depende de:** Identidade estável (GG-CARD-001).
- **Risco 3:** Texto livre pede moderação. Sem população, ninguém reivindica.
- **Protótipo mínimo:** Formulário para 5 devs convidados, publicado à mão.
- **Sucesso:** 3 dos 5 divulgam a carta por conta própria.

### 23. Wrapped

**Nota 8 · P2 · GG-GROWTH-005**

- **Conceito:** Retrospectiva do ano em cartas: quem você tirou, quais Repos do Dia venceu, quem cresceu.
- **Exemplo:** "Em março você tirou esta carta com 47 seguidores. Hoje são 3 mil."
- **Decisão que cria:** Nenhuma. É lembrança e divulgação.
- **Originalidade 2, impacto 3, rejogabilidade 1:** Formato saturado. O dado de antes e depois é o único diferencial.
- **Complexidade 3 (esforço M), manutenção 3:** Trabalho anual com data fixa: 01/12/2027.
- **Depende de:** Retratos das cartas (GG-CARD-002) e um ano de uso.
- **Risco 2:** Sem uso em 2027, não há o que contar. A janela de 2026 já fechou.
- **Protótipo mínimo:** Uma imagem a partir dos retratos do dono.
- **Sucesso:** Um em cada cinco que abrem compartilha.

### 24. First Edition

**Nota 11 · P2 · GG-CARD-004**

- **Conceito:** Cartas têm edição por temporada e guardam os números do dia em que saíram. Os status de batalha são sempre os atuais.
- **Exemplo:** Minha primeira edição mostra a pessoa antes da fama. A edição nova da mesma pessoa não tem esse selo.
- **Decisão que cria:** Qual edição favoritar, trocar ou guardar.
- **Originalidade 4, impacto 4, rejogabilidade 2:** Personagem fictício não fica famoso de verdade. Aqui fica.
- **Complexidade 4 (esforço G), manutenção 3:** Uma edição nova por temporada e mais casos de teste.
- **Depende de:** Retratos (GG-CARD-002) e o portão (GG-GROWTH-004).
- **Risco 3:** Mexe na regra de uma carta por dev e em troca, presente e Forja.
- **Protótipo mínimo:** Selo com a data de obtenção na carta, sem edição nova.
- **Sucesso:** Cartas antigas são mais favoritadas que as novas de mesma raridade.

### 25. Community Raid

**Nota 4 · ICEBOX · GG-LAB-004**

- **Conceito:** Todos atacam o mesmo projeto gigante durante a semana e dividem a vitória.
- **Exemplo:** O chefe tem 1 milhão de vida. Entro, tiro 3 mil e volto amanhã.
- **Decisão que cria:** Pouca. Em geral é bater todo dia.
- **Originalidade 2, impacto 3, rejogabilidade 3:** Comum em jogos de celular.
- **Complexidade 5 (esforço G), manutenção 4:** Calibrar a vida do chefe toda semana.
- **Depende de:** População ativa e grupos.
- **Risco 4:** Com poucas pessoas o chefe não cai, e o fracasso fica público.
- **Protótipo mínimo:** Contador coletivo no Repo do Dia: "a comunidade venceu 214 vezes hoje".
- **Sucesso:** Reabrir só se o contador aumentar a volta no dia seguinte e houver 10 grupos com 3 pessoas ativas.

### 26. Stack Builder

**Nota 10 · P2 · GG-SYNERGY-001**

- **Conceito:** Seis famílias de linguagens dão bônus com 2 ou 3 cartas. O time misto continua sendo alternativa.
- **Exemplo:** Tenho C e Go. O montador avisa que falta uma carta de sistemas para completar a stack.
- **Decisão que cria:** Completar a família ou responder ao rival.
- **Originalidade 2, impacto 4, rejogabilidade 4:** Sinergia por grupo é padrão em autobattlers. O encaixe com linguagens é natural.
- **Complexidade 3 (esforço M), manutenção 2:** Revisar o equilíbrio quando mudar passiva ou fórmula.
- **Depende de:** Rival à vista (GG-BATTLE-005).
- **Risco 3:** Uma família dominar. O ganho simulado foi de um otimizador, não de uma pessoa.
- **Protótipo mínimo:** Já simulado: com +8% e +16%, o ganho de montar bem sobe de 4,9 para 11 pontos.
- **Sucesso:** Cada família entre 45 e 55% de vitória no espelho.

### 27. Startup Mode

**Nota -1 · ICEBOX · GG-LAB-001**

- **Conceito:** Seus devs trabalham numa empresa enquanto você está fora. Você volta e recolhe o resultado.
- **Exemplo:** Deixo três devs num produto, volto à noite e recolho BITS.
- **Decisão que cria:** Fraca. Quase sempre há uma alocação melhor, e o resto é espera.
- **Originalidade 2, impacto 2, rejogabilidade 2:** O tema combina, a mecânica é comum.
- **Complexidade 5 (esforço G), manutenção 5:** Economia própria para equilibrar sempre.
- **Depende de:** Economia nova, telas novas e meses de conteúdo.
- **Risco 4:** Vira um segundo jogo e paga por ausência, o oposto do que o GG-ECON-001 quer corrigir.
- **Protótipo mínimo:** Planilha de 7 dias. Se a melhor escolha for óbvia no terceiro dia, encerrar.
- **Sucesso:** Só rever acima de 1.000 ativos por semana.

### 28. Hackathon

**Nota 13 · P2 · GG-RUN-001**

- **Conceito:** Repo do Dia encadeado: 5 repositórios em 8 a 12 minutos, com escolha de 1 entre 3 devs e uma ferramenta por fase.
- **Exemplo:** Começo com uma Python comum, pego duas cartas de dados no caminho e monto uma stack que não planejei.
- **Decisão que cria:** Força agora, encaixe depois ou menos dívida.
- **Originalidade 3, impacto 5, rejogabilidade 5:** O formato de partida curta com escolhas é provado no gênero. O conteúdo é nosso.
- **Complexidade 5 (esforço G), manutenção 3:** 12 ferramentas para equilibrar. Os desafios vêm do mesmo gerador.
- **Depende de:** Portão (GG-GROWTH-004) e Stack Builder (GG-SYNERGY-001).
- **Risco 3:** Começar antes de saber se alguém gosta do desafio de um dia.
- **Protótipo mínimo:** Três desafios em sequência, com uma troca entre eles e sem ferramenta.
- **Sucesso:** No simulador, quem joga bem vence de 20 a 35%, com 3 estilos de time vencedores.

### 29. Repository Archaeology

**Nota 13 · P1 · GG-CARD-003**

- **Conceito:** A carta e o desafio contam o que a pessoa ou o projeto fez. Primeiro o projeto principal, depois camadas de história.
- **Exemplo:** Venço o desafio e leio: "nasceu como projeto de férias e hoje roda em milhões de aparelhos".
- **Decisão que cria:** Qual projeto abrir e quem procurar na coleção.
- **Originalidade 4, impacto 4, rejogabilidade 2:** É o conteúdo que só pessoas reais permitem.
- **Complexidade 2 (esforço M), manutenção 3:** Textos curtos por repositório, com fonte e licença conferidas.
- **Depende de:** Nenhuma para o projeto principal. As camadas dependem da lista curada do Repo do Dia.
- **Risco 1:** Texto errado ou sem fonte sobre alguém real.
- **Protótipo mínimo:** Projeto, descrição e estrelas no verso da carta.
- **Sucesso:** No playtest, alguém abre um projeto que não conhecia.

### 30. Developer Evolution

**Nota 13 · P1 · GG-CARD-002 (registro); a tela vem com o GG-CARD-004**

- **Conceito:** A carta guarda retratos no tempo. Você vê quem a pessoa era quando você a tirou.
- **Exemplo:** Abro a carta e a linha do tempo mostra 47 seguidores em março e 3 mil em dezembro.
- **Decisão que cria:** Quem guardar apostando no futuro.
- **Originalidade 5, impacto 4, rejogabilidade 1:** Coleção que ganha história sozinha. É o ponto mais original da lista.
- **Complexidade 3 (esforço M), manutenção 2:** Cerca de 0,3 KB por retrato.
- **Depende de:** Identidade estável (GG-CARD-001).
- **Risco 2:** Mostrar queda de alguém. A tela só destaca marcos positivos. Remoção de dev limpa os retratos.
- **Protótipo mínimo:** Gravar já, sem tela. Cada semana sem retrato é história perdida.
- **Sucesso:** Toda carta nova tem retrato. Depois, a linha do tempo é aberta por conta própria.

## Dez mecânicas novas

Repo do Dia, Vaga de Contribuidor e Álbum do Projeto já estão no roadmap. As outras sete nasceram neste laboratório e ainda não têm tarefa.

### 31. Repo do Dia

**Nota 17 · P1 · GG-PVE-001 e GG-PVE-002**

- **Conceito:** Um repositório real por dia, igual para todos. Você recebe 8 devs emprestados, vê o rival de 3 fases, escolhe 3 em ordem e tem 3 tentativas. Sem conta e sem coleção.
- **Exemplo:** A fase 1 é Python, a 2 é Rust e a 3 é Java. Meu dev mais forte perde para a primeira, então guardo ele para o fim.
- **Decisão que cria:** Quem enfrenta quem, sabendo que os maiores números podem perder.
- **Originalidade 4, impacto 5, rejogabilidade 4:** Desafio diário comum a todos já foi provado por outros jogos. Com projetos e pessoas reais, não achamos igual entre os concorrentes pesquisados.
- **Complexidade 4 (esforço M no protótipo, G na versão 1), manutenção 3:** Lista curada com licença e texto, e 14 dias de estoque.
- **Depende de:** Nenhuma para o protótipo. A versão 1 espera o playtest (GG-QA-001), a própria carta (GG-GROWTH-002) e a medição (GG-ANALYTICS-001).
- **Risco 3:** Ser inteligente e não ser divertido. Também pode faltar repositório bom.
- **Protótipo mínimo:** 5 desafios fixos atrás de uma chave, sem banco e sem recompensa.
- **Sucesso:** Pessoas pedem o próximo no playtest. Depois, D1 de 20% e D7 de 6% no portão.

### 32. Vaga de Contribuidor

**Nota 15 · P1 · parte opcional do GG-PVE-002**

- **Conceito:** Depois de ver a própria carta, você pode levá-la como nona opção no Repo do Dia.
- **Exemplo:** Digito meu @, viro uma carta Go e venço a fase 2 comigo mesmo em campo.
- **Decisão que cria:** Levar a si mesmo ou o dev certo para a fase.
- **Originalidade 4, impacto 4, rejogabilidade 2:** Liga a porta de entrada ao jogo num passo só.
- **Complexidade 2 (esforço P), manutenção 2:** Ajuste de força e limpeza quando alguém pede remoção.
- **Depende de:** Própria carta sem login (GG-GROWTH-002).
- **Risco 3:** Quebra a igualdade entre jogadores. Proposta: a carta entra com números ajustados à faixa do dia, e a grade marca que ela foi usada. Na versão 1 descrita em [MODES.md](MODES.md), ela só entra no treino livre, no lugar de um dos oito.
- **Protótipo mínimo:** Nona vaga em um dos 5 desafios, com a carta do participante preparada antes.
- **Sucesso:** Quem tem a vaga compartilha mais do que quem não tem.

### 33. Diff do Dia

**Nota 12 · P4 · sem tarefa**

- **Conceito:** Quem termina vê como os outros escalaram: quantos usaram cada dev e qual vitória foi a mais rara.
- **Exemplo:** "Só 4% venceram com esta ordem." A minha era a rara.
- **Decisão que cria:** Nenhuma no dia. Ensina para o dia seguinte.
- **Originalidade 3, impacto 3, rejogabilidade 2:** Comparar caminhos, e não só notas, dá assunto.
- **Complexidade 2 (esforço P), manutenção 1:** Contagem agregada por escalação, sem dado pessoal.
- **Depende de:** Repo do Dia com 50 pessoas ou mais por dia.
- **Risco 2:** Com 8 pessoas a porcentagem não diz nada. Abaixo do mínimo, a tela não aparece.
- **Protótipo mínimo:** Tabela feita à mão depois do playtest e mostrada aos participantes.
- **Sucesso:** Pessoas comentam a escalação dos outros sem pergunta.

### 34. Issue Aberta

**Nota 12 · P4 · sem tarefa**

- **Conceito:** O jogador monta um desafio com cartas da própria coleção e publica o link. O filtro só aceita se houver de 3 a 25% de escalações vencedoras e se o autor vencer primeiro.
- **Exemplo:** Monto uma defesa Rust, Go e C. Três amigos falham, um vence, e eu recebo o aviso.
- **Decisão que cria:** Para o autor: como enganar sem ser injusto.
- **Originalidade 4, impacto 4, rejogabilidade 5:** Dá uma função nova à coleção e gera conteúdo infinito.
- **Complexidade 4 (esforço G), manutenção 4:** Moderação, denúncia e lista de destaques.
- **Depende de:** Repo do Dia aprovado no portão e o mesmo filtro.
- **Risco 4:** Títulos ofensivos sobre pessoas reais. Começar sem texto livre.
- **Protótipo mínimo:** O dono monta 3 desafios com o filtro e envia a amigos.
- **Sucesso:** Um em cada dez jogadores ativos publica um desafio em um mês.

### 35. Issue Reaberta

**Nota 12 · P4 · sem tarefa**

- **Conceito:** No domingo, volta o repositório da semana que mais derrotou gente, com os mesmos 8 devs e mais 3 tentativas.
- **Exemplo:** Perdi na quarta. No domingo volto sabendo o que não funciona.
- **Decisão que cria:** Insistir no plano antigo ou começar de novo.
- **Originalidade 3, impacto 2, rejogabilidade 3:** Transforma derrota em encontro marcado, sem conteúdo novo.
- **Complexidade 2 (esforço P), manutenção 1:** Uma consulta por semana.
- **Depende de:** Uma semana de resultados do Repo do Dia.
- **Risco 1:** A solução já circulou nos grupos.
- **Protótipo mínimo:** Escolher à mão o mais difícil dos 5 desafios e reenviar dias depois.
- **Sucesso:** Metade de quem perdeu volta para tentar.

### 36. Pair Programming

**Nota 14 · P4 · sem tarefa**

- **Conceito:** Você escolhe o primeiro dev e manda o link. A outra pessoa vê sua escolha e completa o trio. O resultado é dos dois.
- **Exemplo:** Coloco uma Rust na fase 1 e envio. Meu amigo responde com Go e Java, e vencemos na segunda tentativa.
- **Decisão que cria:** Deixar o caminho aberto para o outro, em vez de fazer a jogada mais forte.
- **Originalidade 4, impacto 3, rejogabilidade 3:** Cooperação sem os dois online. O convite é parte da partida.
- **Complexidade 3 (esforço M), manutenção 2:** Partida em dois tempos, com aviso e prazo.
- **Depende de:** Repo do Dia e links que sobrevivem ao cadastro (GG-GROWTH-001).
- **Risco 3:** O amigo não responde e a partida morre. Depois de 24 horas, você termina sozinho.
- **Protótipo mínimo:** Link com a primeira escolha no endereço, sem banco.
- **Sucesso:** De cada 10 convites, 4 são completados.

### 37. Semana Semver

**Nota 13 · P4 · sem tarefa**

- **Conceito:** A dificuldade sobe na semana. Segunda é "patch", com perto de 25% de escalações vencedoras. Domingo é "major", com perto de 3%.
- **Exemplo:** Na segunda venço de primeira. No domingo uso as 3 tentativas e fico feliz com duas fases.
- **Decisão que cria:** Em que dias vale pensar mais.
- **Originalidade 3, impacto 3, rejogabilidade 3:** Curva semanal é conhecida em palavras cruzadas. O nome já explica a escala.
- **Complexidade 2 (esforço P), manutenção 1:** Um parâmetro no gerador.
- **Depende de:** Gerador do Repo do Dia. O número que ela usa já é calculado.
- **Risco 1:** A fração de soluções pode não medir a dificuldade que as pessoas sentem.
- **Protótipo mínimo:** Ordenar os 5 desafios do mais aberto ao mais fechado.
- **Sucesso:** As pessoas apontam os mesmos desafios difíceis que o número previa.

### 38. Álbum do Projeto

**Nota 11 · P2 · GG-COLLECTION-001**

- **Conceito:** Cada álbum reúne de 8 a 12 projetos. Vencer o Repo do Dia cola uma peça. Nada depende de sorte.
- **Exemplo:** Faltam dois projetos no álbum de bancos de dados. Um deles é o desafio de hoje.
- **Decisão que cria:** Qual álbum perseguir e qual desafio antigo repetir.
- **Originalidade 3, impacto 4, rejogabilidade 3:** Conjunto finito resolve um problema real: o universo de cartas não acaba nunca.
- **Complexidade 3 (esforço M), manutenção 3:** Agrupar projetos e manter textos.
- **Depende de:** Repo do Dia (GG-PVE-002) e carta com história (GG-CARD-003).
- **Risco 2:** Virar cobrança para quem perde um dia. Desafios antigos continuam abertos.
- **Protótipo mínimo:** Um álbum em papel com os 5 desafios do playtest.
- **Sucesso:** Pessoas perguntam quando sai a peça que falta.

### 39. Quem Fez Isto?

**Nota 10 · P4 · sem tarefa**

- **Conceito:** O jogo descreve um projeto e mostra 4 cartas. Você aponta quem o criou.
- **Exemplo:** "Nasceu para substituir um sistema de versões em poucas semanas." Quatro rostos, uma resposta.
- **Decisão que cria:** Dedução por linguagem, época e país.
- **Originalidade 2, impacto 2, rejogabilidade 3:** Quiz simples, com assunto próprio.
- **Complexidade 2 (esforço P), manutenção 3:** Perguntas novas e revisão de fatos.
- **Depende de:** Textos da Repository Archaeology.
- **Risco 2:** Ser um segundo jogo diário que divide a atenção com o Repo do Dia.
- **Protótipo mínimo:** 10 perguntas num formulário para amigos.
- **Sucesso:** Vale como tela de espera se 7 de 10 pessoas quiserem mais uma pergunta.

### 40. Code Golf

**Nota 15 · P4 · sem tarefa**

- **Conceito:** Depois de vencer, tente vencer com o time mais barato. Common vale 1, Uncommon 2 e Rare 3. O jogo informa o menor custo possível.
- **Exemplo:** Venci com custo 7. O par do dia é 5. Volto e procuro duas Common que resolvam as fases 1 e 2.
- **Decisão que cria:** Qual peça forte dá para cortar.
- **Originalidade 3, impacto 3, rejogabilidade 5:** Dobra a vida do mesmo desafio. O menor custo é exato, porque as 336 escalações já foram testadas.
- **Complexidade 2 (esforço P), manutenção 1:** Uma soma e um número por dia.
- **Depende de:** Gerador do Repo do Dia.
- **Risco 2:** Interessar só a quem já é fã. Fica escondido até a primeira vitória.
- **Protótipo mínimo:** Mostrar "par 5" depois da vitória nos 5 desafios.
- **Sucesso:** No playtest, 2 de cada 5 vencedores jogam de novo pelo par.

## Rankings

### Top 10

É a ordem direta da nota.

| Posição | Mecânica | Nota | Quando |
|---:|---|---:|---|
| 1 | [Repo do Dia](#31-repo-do-dia) | 17 | Protótipo agora, versão 1 depois do playtest |
| 2 | [Continuous Integration](#13-continuous-integration) | 15 | Junto com o Repo do Dia |
| 3 | [Code Golf](#40-code-golf) | 15 | Depois do portão; pode ser testada no protótipo |
| 4 | [Vaga de Contribuidor](#32-vaga-de-contribuidor) | 15 | Junto com a versão 1, como opção |
| 5 | [Pair Programming](#36-pair-programming) | 14 | Depois do portão |
| 6 | [Semana Semver](#37-semana-semver) | 13 | Depois do portão; basta um parâmetro |
| 7 | [Rubber Duck Debugging](#20-rubber-duck-debugging) | 13 | Frase de causa no protótipo, dica depois |
| 8 | [Repository Archaeology](#29-repository-archaeology) | 13 | Agora, com o projeto principal na carta |
| 9 | [Developer Evolution](#30-developer-evolution) | 13 | Agora, só o registro |
| 10 | [Hackathon](#28-hackathon) | 13 | Depois do portão |

### As 5 primeiras a implementar

Critério: estar no top 10, ter tarefa no roadmap e ajudar a responder se alguém volta. A ordem é a do roadmap.

| Ordem | Mecânica | Tarefa | Recorte mínimo |
|---:|---|---|---|
| 1 | [Developer Evolution](#30-developer-evolution) | GG-CARD-002 | Gravar retratos, sem tela nova. Antes vem o id estável (GG-CARD-001) |
| 2 | [Repository Archaeology](#29-repository-archaeology) | GG-CARD-003 | Projeto principal e motivo da raridade na carta |
| 3 | [Repo do Dia](#31-repo-do-dia) | GG-PVE-001 | 5 desafios fixos, sem banco |
| 4 | [Continuous Integration](#13-continuous-integration) | GG-PVE-002 | Grade de texto com botão de copiar, já no protótipo se couber |
| 5 | [Rubber Duck Debugging](#20-rubber-duck-debugging) | GG-BATTLE-004 | Uma frase de causa, que é o [Git Blame](#12-git-blame), e depois a dica |

Code Golf, Vaga de Contribuidor, Pair Programming e Semana Semver têm nota igual ou maior que algumas destas. Ficam depois porque são camadas sobre um desafio que ainda não provou ser divertido.

### As 3 mais virais

Critério: crescimento 5, fora o próprio Repo do Dia, e depois a nota. O Wrapped também tem 5, mas funciona uma vez por ano.

1. **[Continuous Integration](#13-continuous-integration):** resultado pronto para colar em qualquer conversa.
2. **[Vaga de Contribuidor](#32-vaga-de-contribuidor):** a pessoa joga com ela mesma.
3. **[Pair Programming](#36-pair-programming):** o convite é metade da partida.

O potencial é hipótese. O histórico do jogo tem 1 compartilhamento desde outubro.

### As 3 melhores para retenção

Critério: maior nota de retenção e, no empate, a nota geral.

1. **[Repo do Dia](#31-repo-do-dia):** todo dia há algo novo, igual para todos.
2. **[Semana Semver](#37-semana-semver):** a semana ganha forma, com começo fácil e fim difícil.
3. **[Developer Evolution](#30-developer-evolution):** a coleção muda mesmo quando a pessoa não joga.

### A que define a identidade

**[Repo do Dia](#31-repo-do-dia).** Ela responde numa frase o que é o jogo: todo dia, um projeto real para vencer com um time de devs reais.

- **Serve a quem chega hoje.** Não pede conta, coleção nem outro jogador online.
- **Tem decisão, segundo a simulação.** De 704 desafios gerados, 205 (29%) passaram no filtro, com 3 a 25% de escalações vencedoras entre 336. Nesses, escolher ao acaso vence 12%, pegar os maiores números vence 65% e casar tipos e força com o rival vence 96%.
- **Dá sentido ao resto.** A carta própria vira porta, a história vira prêmio e o Hackathon vira sequência.

O que falta provar: que é divertido. A simulação não mede isso. Também há um alerta nos números: 96% para quem segue a regra pode ficar fácil depois que ela é descoberta. As variantes da semana existem para esse risco.

## Ideias sedutoras que consumiriam meses

| Ideia | Por que seduz | O que aconteceria | O que fazer no lugar |
|---|---|---|---|
| [Startup Mode](#27-startup-mode) (GG-LAB-001) | O tema é perfeito para devs | Uma segunda economia, com pouca decisão e prêmio por ausência | Deixar na gaveta até 1.000 ativos por semana |
| [Community Raid](#25-community-raid) (GG-LAB-004) | Todos juntos contra um gigante | Chefe calibrado para uma multidão que não existe | Contador coletivo no Repo do Dia |
| [Merge](#2-merge) | Combinar duas cartas favoritas | 136 pares de passivas para equilibrar | [Fork](#1-fork), uma troca simples no Hackathon |
| [Open Source Network](#11-open-source-network) | Imagem linda para mostrar | Cota do GitHub gasta em algo visto uma vez | Projeto principal na carta |
| [Hackathon](#28-hackathon) antes do portão | É a mais divertida no papel | Meses de trabalho sobre um desafio não testado | Três desafios em sequência, em papel |
| Postura antes da luta (GG-LAB-006) | Parece tática | Na simulação, uma postura domina ou a escolha não muda nada | Rival à vista: +13 a +27 pontos para quem decide bem |
| Mercado e leilão (GG-LAB-003) | Dá valor às cartas | Moderação e fraude para um sistema sem uso; trocas estão em zero | Edições com história |

A simulação da postura testou uma escolha feita antes da luta, inclusive por confronto e com rival conhecido. Uma versão em que o jogador reage no meio da luta não foi testada. Ela só volta com simulação nova, e não antes do rival à vista.

## Lista 80/20

O pouco que, no nosso julgamento, entrega a maior parte do valor:

| Fazer | Tarefa | Pergunta que responde |
|---|---|---|
| Cinco desafios fixos do Repo do Dia | GG-PVE-001 | É divertido? |
| Assistir de 5 a 8 pessoas jogando | GG-QA-001 | Onde elas travam? Pedem outro? |
| Própria carta em um passo | GG-GROWTH-002 | A porta de entrada funciona? |
| Uma frase que explica a derrota | GG-BATTLE-004 | A pessoa tenta de novo? |
| Projeto principal na carta | GG-CARD-003 | Alguém se importa com quem está na carta? |
| Grade de texto para copiar | GG-PVE-002 | Alguém mostra para outra pessoa? |
| Retratos gravados em silêncio | GG-CARD-002 | Nenhuma ainda. Protege um dado que não se recupera |

O que fica de fora por enquanto: placar, prêmio, animação especial, variantes, álbuns, edições e tudo que exige outro jogador. Se os cinco desafios não divertirem, nada disso salva.

## Teste contra excesso de recursos

São 15 perguntas para fazer antes de aceitar qualquer mecânica. Respostas possíveis: sim, parcial, não ou não sabemos.

**Regra de corte:** um "não" nas perguntas 1, 2, 11 ou 12 reprova. Fora isso, são precisos 10 "sim" para começar.

| Nº | Pergunta | Repo do Dia | Hackathon | Startup |
|---:|---|---|---|---|
| 1 | Ataca o problema central, que é voltar e chegar gente nova? | Sim | Parcial: prende mais, mas não traz | Não |
| 2 | Funciona com um jogador online? | Sim | Sim | Sim |
| 3 | Funciona sem coleção? | Sim | Sim | Parcial |
| 4 | Tem decisão com mais de uma resposta sensata? | Sim, em simulação | Parcial: falta simular | Não |
| 5 | Dá para explicar em 10 segundos? | Parcial: falta testar | Parcial | Parcial |
| 6 | Dá para testar barato, sem banco e sem prêmio? | Sim | Parcial: precisa do Repo do Dia pronto | Não |
| 7 | Há evidência além de opinião? | Parcial: simulação, nenhuma pessoa | Não | Não |
| 8 | Reaproveita o que já existe? | Sim | Sim | Não |
| 9 | Roda sem trabalho manual constante? | Parcial: a lista de repositórios é curada | Parcial: 12 ferramentas para equilibrar | Não |
| 10 | Cabe na cota do GitHub? | Sim, com estoque gerado antes | Sim, usa o mesmo estoque | Sim |
| 11 | Respeita o sorteio uniforme, sem vender sorte e sem premiar atividade no GitHub? | Sim | Sim | Sim |
| 12 | Respeita as pessoas retratadas? | Sim, com remoção e texto revisado | Sim, pelas mesmas regras | Parcial: devs como funcionários de alguém |
| 13 | Tem critério para abandonar? | Sim, o portão | Sim, as metas do simulador | Não |
| 14 | Sabemos o que esconder quando isto entrar? | Sim, se D-05 for aprovada | Não | Não |
| 15 | Alguém reclamaria se sumisse depois de um mês? | Não sabemos | Não sabemos | Não sabemos |
| | **Total de "sim"** | **11** | **7** | **3** |
| | **Resultado** | **Começar pelo protótipo** | **Esperar o portão** | **Reprovada: "não" na pergunta 1** |

O Hackathon não foi reprovado. Ele chega a 10 se o Repo do Dia passar no portão e a simulação de partidas confirmar as metas, porque as perguntas 4, 6 e 7 mudam de resposta. A 14 ainda precisa de uma decisão.

## Como usar este documento

1. Ideia nova recebe nota e passa pelas 15 perguntas antes de virar tarefa.
2. O protótipo mínimo vem antes de qualquer tela definitiva. Roteiro de teste: [QA_AND_PLAYTESTS.md](../testing/QA_AND_PLAYTESTS.md).
3. Se o critério de sucesso falhar uma vez, muda-se uma coisa e testa-se de novo. Se falhar duas, a ideia volta para a gaveta.
4. As notas são revistas depois do playtest e depois do portão.
