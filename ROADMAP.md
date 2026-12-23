# GitGacha — Roadmap

> **O plano mudou de lugar em 23/12/2026.** O que fazer agora está no [Master Roadmap](docs/GIT_GACHA_MASTER_ROADMAP.md), gerado de [`docs/planning/roadmap.json`](docs/planning/roadmap.json). Comece por [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md).
> Este arquivo continua valendo para **ambiente, regras de ouro, lições, decisões tomadas e histórico das PRs #1 a #78**. As seções "Próximo passo", "Ondas" e "Backlog" ficam como registro e não são mais a fila de trabalho.

> Começou com uma auditoria em 12/10/2026 (gameplay, economia, visual/UX e engenharia), juntando a lista `Ideias de melhorias GitGatcha.txt`.
> Atualizado em 02/11/2026, depois da página para devs saírem do jogo (PR #78: `/remove-my-card`, com prova pelo GitHub; a carta vira anônima para quem já tem). Antes, as partidas de colocação (PR #77: as 5 primeiras batalhas valendo rating de cada temporada mexem 2× mais no rating, e o `recompute-ratings` passou a entender temporadas). Antes, o PT-BR das batalhas (PR #76: o log do replay e a origem dos fragmentos na Forja saem no idioma de quem joga). Antes, o dono respondeu todas as decisões pendentes (PR #75: tudo mantido, menos a carta viva, que agora só sobe). Antes, a rodada de notificações e textos do banco em PT-BR (PR #74: a lista de notificações tem teto, e notificações e histórico de BITS saem no idioma de quem joga). No mesmo dia, o backup diário do banco foi configurado e testado (o dono abriu o primeiro arquivo com a chave dele). Antes disso, a quarta rodada da Liga Dev (PR #72: o convite da Liga na Loja e o link de convite que sobrevive ao login). A Liga está jogável. **Ondas 1 a 7 completas**; a onda 8 (engenharia) segue intercalada e a onda 9 começou. O backlog está organizado em **ondas** (ver "Ondas de melhorias"); decisões em aberto na tabela "Decisões pendentes" (vazia desde 02/11; as respondidas ficam logo abaixo, como referência).
> Inclui as ideias tiradas do **GitPacks**, jogo parecido (MIT), marcadas com 🅶. Análise completa e links para o código dele em [`docs/analise-gitpacks.md`](docs/analise-gitpacks.md).

**Legenda:** 🔴 P0 urgente · 🟠 P1 quebrado · 🟡 P2 melhoria importante · 🟢 P3 feature nova
**Esforço:** P = horas a 1 dia · M = alguns dias · G = 1 semana ou mais

---

## 👉 Como continuar (leia primeiro)

### Estado atual
- **Ondas 1 a 5 completas e em produção** (`main`, deploy na Vercel em git-gacha.vercel.app), e a onda 6 inteira (Torre, Sprints, eventos semanais, treino de cartas, coleções e cosméticos). Resumo de cada PR na seção "✅ Concluído".
- 20 jogadores, ~740 cartas únicas, ~880 cartas em coleções. 26 migrações, todas aditivas (a do histórico de BITS também grava o saldo de abertura de cada jogador).
- Histórico de BITS conferido em produção em 01/11/2026 (20 jogadores, 188 linhas, 0 diferenças).
- **Backup diário funcionando desde 02/11/2026** (workflow "Database backup", 06:30 UTC): `pg_dump` da produção criptografado com a chave `age` do dono, guardado 30 dias nas Actions. A primeira execução (à mão) gerou 504 KB e o dono conseguiu abri-la. A chave privada fica só com o dono; sem ela os backups não abrem. Como restaurar: [`docs/backup.md`](docs/backup.md).
- 283 testes (`npm test`) e 11 cenários de concorrência (`npm run test:concurrency`, contra o dev), `tsc` sem erros e lint zerado (0 erros e 0 avisos; qualquer erro novo reprova o CI). O CI (GitHub Actions) roda tudo em cada PR.

### Ambiente
> **Contas de teste locais (branch dev):** credenciais em `.env.local` (ignorado pelo git): `TEST_ACCOUNT_EMAIL`/`_PASSWORD` (usuário `qaguestdc3a88`) e `TEST_ACCOUNT_2_EMAIL`/`_PASSWORD` (usuário `qaref71c99f`; desde a PR #72 o navegador do app ficou logado na conta 1, para ver o convite da Liga na Loja). As duas são amigas entre si; a 2 foi convidada pela 1. O login local redireciona para `NEXTAUTH_URL` (porta 3000); com o servidor na 3005 (`.claude/launch.json`, nome `gitgacha-dev`), volte para a 3005 depois de entrar.
>
> **Banco de dev:** em 13/10/2026 foi restaurado como cópia da produção (depois de um erro meu, ver "Lições"). Desde então recebeu as migrações #38–#47 e dados de teste: a temporada 1 foi fechada à força (o dev está na temporada 2), há batalhas Ranked/Torre/desafios das contas de teste, e o Sprint diário `daily:2026-10-12` (Ruby Day) foi criado e fechado à mão para testar o pagamento (7 jogadores receberam BITS de sprint). Depois recebeu a migração da PR #50; a conta 2 comprou e abriu um Scripting Week Pack, e o Dev da Semana de `weekly:2026-10-12` é `holman`. Depois recebeu a migração da PR #51; a conta 2 treinou `matyhtf` até o nível 1. Depois recebeu a migração da PR #52; a conta 2 foi colocada no nível 12 à mão (para testar os cosméticos) e está com o título Contributor e a moldura Silver. Depois recebeu a migração da PR #66 (presentes); a conta 2 deu `Lucas Bruno` para a conta 1. Depois recebeu a migração da PR #67 (trocas); a conta 1 foi colocada no nível 5 à mão (para poder trocar) e as duas trocaram `Joko Eliyanto` por `Jovanka Samudra`. Depois recebeu a migração da PR #69 (Liga Dev); as rodadas `2026-10-12` e `2026-10-19` existem e o mercado da `2026-10-19` foi precificado à mão (`scripts/league-maintain.ts`). Para testar a tela, as duas contas ganharam escalações na rodada `2026-10-12` inseridas direto no banco (fora do orçamento) e a conta 2 salvou uma escalação para a `2026-10-19` pela página. Depois recebeu a migração da PR #71 (ligas privadas); em 01/11 a manutenção da Liga rodou à mão: fechou e pagou as rodadas `2026-10-12` e `2026-10-19` e repetiu a escalação da conta 2 na `2026-10-26`. Existe a liga privada "Liga de teste" (dona: conta 2; a conta 1 também está nela). Depois recebeu a migração da PR #74 (`detailText` no histórico de BITS); a conta 1 ganhou quatro notificações de exemplo (presente, troca, elo, Sprint) e três linhas de exemplo no histórico (+1, +1, −2, saldo igual), e comprou um Pack da Semana de Sistemas. Em 02/11 a conta 1 jogou uma batalha rápida e uma Ranked (perdeu para Rob na colocação: 1008 → 976). Depois recebeu a migração da PR #78 (`DevRemoval` e `Card.removedAt`); para testar, o dev `papillard` (Boris Paillard, Epic) foi removido direto pelo serviço: a carta virou "Anonymous Dev" (2 contas têm, uma delas a conta 1) e 3 batalhas foram limpas. A conta 1 também comprou e abriu um Junk Drawer. As rodadas simuladas de setembro de 2025 foram apagadas, mas os BITS que pagaram às duas contas ficaram (1050 e 650, pelo histórico). Para voltar a uma cópia limpa da produção: Neon → branch `dev` → Backup & Restore (ou "Reset from parent") e depois `npx prisma migrate deploy`.

| O quê | Como está |
|---|---|
| Banco de **desenvolvimento** | Branch `dev` do Neon (`ep-weathered-hill…`). `.env` e `.env.local` apontam para ela. `npm run dev`, Prisma CLI e testes locais usam essa cópia. |
| Banco de **produção** | Branch `production` do Neon (`ep-floral-salad…`). Só pelo `.env.prod`, usado de propósito pelos scripts: `node --env-file=.env.prod --import tsx scripts/<script>.ts` |
| Deploy | Vercel com Fluid compute. O build `scripts/vercel-build.mjs` só migra no deploy de **produção**, só quando há migração pendente, pela conexão **direta** do Neon (o pooler prendia a trava do Prisma, erro P1002). |
| Cron | `/api/cron/rebuild-fallback-pool`, diário (`vercel.json`), protegido por `CRON_SECRET` (já configurado na Vercel). Até 300 s; retoma de onde parou. |
| GitHub | `GITHUB_TOKEN` do servidor: 5.000 req/h core e 30/min de busca. O login com GitHub funciona; o OAuth App tem callback `https://git-gacha.vercel.app/api/auth/callback/github`. |

### Regras de ouro do projeto
1. **Sorteio justo é o núcleo do jogo.** Dentro do filtro do booster, todo dev da raridade sorteada (com ≥1 repositório público) tem a **mesma chance**, inclusive o próprio jogador. Nunca trocar por um pool curado. Os testes de qui-quadrado em `src/lib/devSampler.test.ts` precisam continuar passando.
2. **A raridade precisa poder virar filtro de busca do GitHub.** Hoje ela vem da faixa de seguidores (0–49 / 50–199 / 200–999 / 1.000–4.999 / 5.000+), com +1 nível por estrelas (1k/3k/10k/30k). Sem isso o sorteio uniforme não funciona.
3. **Moeda e campos JSON do usuário só mudam dentro de `withUserLock`** (`src/lib/userLock.ts`). Nada lento, como chamadas ao GitHub, dentro da trava. **BITS só mudam por `addBits` / `spendBits`** (`src/lib/bitsLedger.ts`), que gravam o histórico na mesma transação; um teste falha se outro arquivo mexer em `currency` direto.
4. **Ao mudar a fórmula de status, os multiplicadores ou as regras do pool**, subir `STAT_VERSION` (`src/lib/cardStats.ts`) e rodar `scripts/recalculate-cards.ts --apply` logo depois do deploy.
5. **Escrita em produção só com aprovação do dono** e sempre com `--env-file=.env.prod`. Migrações devem ser aditivas; o deploy de produção as aplica.
6. **Consultas ao `User` pedem só as colunas que usam** (`select`). A linha inteira carrega o banner em base64 e todos os JSON, e um `update` sem `select` devolve tudo isso. O hash da senha é omitido de toda consulta pelo client (`src/lib/prisma.ts`); só o login por senha e a checagem de desconectar o GitHub pedem `select: { password: true }`.
7. Números de jogo vivem em `src/lib/rarity.ts`, `battleConfig.ts`, `cardStats.ts`, `loginCalendar.ts`, `pity.ts` e `achievementUtils.ts`. A **wiki é gerada deles**; não duplicar números na UI.

### Scripts úteis
| Comando | Para quê |
|---|---|
| `npm test` | Testes puros, sem banco nem rede (~90 s, por causa do simulador) |
| `npm run test:concurrency` | Rajadas de requisições paralelas contra o servidor de dev (`npm run dev -- -p 3005` rodando) e o banco **dev**: compra, abertura, daily, criação e aceite de desafio, presentes (a mesma carta em rajada; dois amigos presenteando um ao outro ao mesmo tempo), trocas (aceites em rajada; aceitar uma troca enquanto a mesma carta é presenteada), fechamento da Liga Dev (4 ao mesmo tempo, paga uma vez), ligas privadas (um jogador a uma liga do teto entrando em várias ao mesmo tempo). Cria jogadores descartáveis e apaga no fim; recusa rodar fora da branch dev ou de localhost. Não roda no CI |
| `npm run lint` | Lint (o mesmo do CI): reprova com qualquer erro |
| `node --env-file=.env.prod --import tsx scripts/check-bits-ledger.ts` | Só leitura: confere se o histórico de BITS de cada jogador soma o saldo |
| `node --import tsx scripts/balance-sim.ts [seed] [fame\|impact]` | Simulador de balanceamento |
| `node --env-file=.env --env-file=.env.local --import tsx scripts/league-maintain.ts [segundos] [agora ISO]` | Roda à mão a manutenção diária da Liga Dev (a mesma do cron): abre rodadas, repete escalações, fecha e paga, parciais, preços. **Escreve** no banco do env; com uma data passada simula rodadas |
| `node --env-file=.env --env-file=.env.local --import tsx scripts/league-sample.ts [porRaridade] [AAAA-MM-DD] [semanasDeForma]` | Só leitura: sorteia devs que são cartas, lê uma semana de atividade no GitHub e aplica a pontuação candidata da Liga Dev (com a forma das semanas anteriores) |
| `node --import tsx scripts/stat-examples.ts` | Status de devs conhecidos nas duas fórmulas |
| `node --env-file=.env.prod --import tsx scripts/recalculate-cards.ts [--apply] [--only=a,b]` | Recalcula cartas; contas apagadas recebem a mediana da raridade |
| `node --env-file=.env.prod --import tsx scripts/recompute-ratings.ts [--apply]` | Refaz ratings pelo histórico PvP com as regras de hoje: colocação e a volta pela metade em cada temporada fechada. Batalhas antigas também são refeitas com a colocação (não existia antes da PR #77), então ler o dry run antes do `--apply` |
| `node --env-file=.env.prod --import tsx scripts/dedupe-user-cards.ts [--apply]` | Junta cartas duplicadas, que viram fragmentos |
| `node --env-file=.env.prod --import tsx scripts/backfill-card-profiles.ts [--apply]` | Preenche o retrato do perfil no GitHub das cartas (só as colunas de perfil; status não mudam). 2–4 chamadas REST por carta |
| `node --env-file=.env.prod scripts/seed-changelog.js` | Seed do changelog (cria entradas novas) |

---

## ▶️ Próximo passo

**Onda 9 (grandes apostas)**, uma PR por rodada. Feito: feed de amigos (PR #62), carta viva (PR #63), replay e animações de batalha (PR #65), presentes de cartas (PR #66), trocas (PR #67). Ordem sugerida para o resto:
1. **Liga Dev, estilo Cartola** (3.2), plano em [`docs/liga-cartola.md`](docs/liga-cartola.md) (PR #68; o dono aceitou os padrões L1–L12). Feito: **dados e pontuação** (PR #69), **a página `/league`** (PR #70: mercado, escalação com capitão e orçamento, parciais da rodada, ranking global e entre amigos, link "Liga Dev" no menu, seção na wiki) **ligas privadas com código** (PR #71) e **o convite na Loja** (PR #72). **Em produção (conferido em 01/11, só leitura):** o cron fecha as rodadas na segunda por volta das 06:48 UTC e o mercado sai completo (755 de 755 devs), mas **ninguém escalou ainda**: 0 escalações nas rodadas de 12/10, 19/10 e 26/10, então nenhum BITS foi pago. A atividade geral também está baixa: 11 a 13 jogadores mexeram em BITS por semana desde 19/10, e houve 0 batalhas nos últimos 14 dias. *(Correção de 23/12/2026: esses jogadores não estavam ativos. Eram contas paradas recebendo prêmio automático de Sprint; só 1 conta teve ação voluntária desde outubro.)* A PR #72 pôs um cartão de convite no topo da Loja para quem não tem escalação; depois do deploy, olhar na rodada de 09/11 se apareceram escalações. Próximo acabamento, quando o dono quiser: histórico de pontos por dev e a escalação abrindo direto na Coleção.
2. **Monetização** (Fase 4): só com parecer jurídico (ver os avisos na seção).

**Onda 8 (engenharia de fundo)**, intercalada, uma PR por rodada (ver 2.8). Feito: índices, `select` e `proxy.ts` (PR #58); zod em todas as rotas e erros da API traduzidos (PR #59); headers de segurança, CSP em report-only e avatares no tamanho certo (PR #60); testes de concorrência (PR #61); lint zerado (PR #64). Próximas, em ordem sugerida:
1. **Ligar a CSP de verdade:** depois de alguns dias sem linhas `[CSP]` nos logs da Vercel, trocar `CSP_ENFORCED` para `true` (`src/lib/securityHeaders.ts`). Se aparecer algo legítimo, liberar a origem antes.
2. Maiores, pedem planejamento: Sentry (precisa de conta do dono), upgrade Prisma/Auth.js, JSON → tabelas, CSP com nonce (sem `'unsafe-inline'`).

Depois: **onda 9** (grandes apostas e monetização).

**Pendências do dono (fora do código), deixadas para o fim, junto com as decisões:**
- Olhar os logs da Vercel (Logs → buscar `[CSP]`) alguns dias depois do deploy da #60 e me passar o que aparecer, para decidir se a CSP pode passar a bloquear.

**Como trabalhamos (para o próximo chat):**
- Conversa em português; código e interface em inglês. Uma rodada = uma branch + uma PR com descrição em português; **merge só com OK do dono e com o CI verde** (esperar o "Types, lint, tests and build" passar).
- Testar no navegador do app com o servidor de dev e o banco de dev; escrever em produção só com OK explícito.
- Decisões de produto (valores, regras) **não travam a rodada**: entra o padrão sensato e a decisão vai para a tabela abaixo.
- Atualizar este ROADMAP ao fim de cada rodada (estado, concluído, backlog, decisões).

**Lições (não repetir):**
- **Nunca** passar uma URL de banco real como `--shadow-database-url` do Prisma: ele limpa o banco (apagou o dev em 13/10/2026). Para conferir schema × migrações, escrever o SQL da migração à mão e aplicar com `npx prisma migrate deploy` no dev.
- Scripts de edição longos com apóstrofos dentro de heredoc no Bash do Windows quebram; gravar o script num arquivo e rodar com `python arquivo.py`.
- `git push`/merge de PR antes do CI terminar já aconteceu uma vez (#39); conferir o status antes.
- **`eslint --fix` para tirar comentários `eslint-disable` que sobraram deixa lixo** (`{ }` no JSX, linha em branco). Apagar essas linhas à mão.
- **Ao adicionar dependência, gerar o lock com o npm do CI** (Node 22 → npm 10): `npx -y npm@10.9.2 install --package-lock-only`. O npm 11 local omite dependências opcionais que o `npm ci` do CI exige, e o CI falha no Install (aconteceu na #55).

## 🗳️ Decisões pendentes (o dono responde tudo de uma vez)

O dono respondeu as anteriores em 02/11/2026 (PR #75). As novas ficam aqui, com o padrão que já foi para o ar.

| PR | Decisão | Padrão no ar | Onde mudar |
|---|---|---|---|
| #78 | Remoção de carta: o que fica com quem já tem | A carta **vira anônima** ("Anonymous Dev", foto neutra, sem login nem números do GitHub) e **mantém status, raridade e linguagem**; ninguém perde a carta nem ganha reembolso. A outra opção seria apagar a carta e devolver BITS/fragmentos | `anonymizedCardData` (`devRemoval.ts`) |
| #78 | Remoção de carta: como o dev prova quem é | **Só entrando com a conta do GitHub** da carta (cria uma conta no jogo). Sem e-mail de contato para quem não consegue entrar (ex.: apagou a conta do GitHub); se quiser um, me passe o endereço e ele entra na página | `RemoveCardClient.tsx` |
| #78 | Remoção de carta: dá para voltar atrás? | **Não pelo jogo.** Voltar seria apagar a linha em `DevRemoval` à mão; a carta anônima não recupera nome e foto sozinha | `devRemovalService.ts` |
| Auditoria | Onze decisões de rumo (D-01 a D-11): nome, missões do GitHub, prêmio automático, mecânica central, sistemas sem uso, portão, rival à vista, lealdade, cadastro por e-mail, limites da monetização, repositório público | Nada mudou no jogo. Cada uma tem recomendação no Master Roadmap | [`roadmap.json`](docs/planning/roadmap.json), campo `decisions` |
| #77 | Partidas de colocação: quantas e quanto valem | As **5** primeiras batalhas valendo rating de cada temporada (Ranked e desafios) mexem **2×** no rating de quem está na colocação (K 64 em vez de 32); o rating do adversário anda pelo K dele. Vale também para jogador novo | `PLACEMENT_BATTLES`, `PLACEMENT_K_MULTIPLIER` (`seasons.ts`) |

### Decisões tomadas (referência)

Valores e regras no ar, confirmados pelo dono. Mudar qualquer um continua sendo só trocar a constante indicada.

| PR | Decisão | No ar | Onde mudar |
|---|---|---|---|
| #39 | Bônus do primeiro compartilhamento | 100 BITS | `SHARE_BONUS` (`shareBonus.ts`) |
| #40 | Indicação de amigos | 200 BITS cada, teto de 10 indicações pagas | `REFERRAL_BONUS`, `REFERRAL_CAP` (`referral.ts`) |
| #40 | Pesos do Ranking Colecionador | Common 1 · Uncommon 2 · Rare 5 · Epic 12 · Legendary 30 | `COLLECTOR_POINTS` (`collectorScore.ts`) |
| #41 | Troca de fragmento coringa | 3 fragmentos → 1 coringa | `WILDCARD_EXCHANGE_RATE` (`fragments.ts`) |
| #41 | Repetida que rola Shiny | A carta vira Shiny (outra opção: dar algo extra) | `addCardToUser` (`boosterService.ts`) |
| #42 | Missões semanais / de time | 800–1000 / 150–200 BITS | `WEEKLY_MISSION_POOL`, `TEAM_MISSION_POOL` (`missionUtils.ts`) |
| #42 | Troca de missão diária | 1 por dia | `rerollDailyMission` (`economyService.ts`) |
| #42 | Botão de resgatar missões | Não feito: missões pagam sozinhas ao completar | — |
| #44 | Faixas dos elos | Silver 1050 · Gold 1150 · Platinum 1300 · Diamond 1450 | `RANK_TIERS` (`ranks.ts`) |
| #44 | Recompensas do Ranked | 60 BITS vitória / 10 derrota; defesa que segura +20 | `LEAGUES.RANKED`, `RANKED_DEFENSE_WIN_BITS` (`battleConfig.ts`) |
| #44 | Time atacado perde rating mesmo offline? | Sim (ELO normal dos dois lados) | `resolveRankedBattle` (`battleService.ts`) |
| #45 | Promoção de elo na temporada | Silver +100 · Gold +200 · Platinum +400 · Diamond +800 | `PROMOTION_BITS` (`seasons.ts`) |
| #45 | Fim de temporada | Pelo **pico**: Bronze +100 … Diamond +1200 | `SEASON_REWARD_BITS` (`seasons.ts`) |
| #45 | Reset de temporada | Metade do caminho até 1000 | `softResetRating` (`seasons.ts`) |
| #46 | Aposta máxima em desafio | 500 BITS cada | `CHALLENGE_STAKE_MAX` (`battleConfig.ts`) |
| #46 | Desafio direto só entre amigos | Sim (para os outros, link) | `areFriends` na rota `api/battle/challenge` |
| #47 | Recompensas da Torre por andar | 40 · 50 · 60 · 80 · **200** · 100 · 120 · 150 · 200 · **600** (5 e 10 são chefes) | `TOWER_FLOORS` (`tower.ts`) |
| #47 | Composição dos andares | Commons no andar 1 até 3 Legendaries no 10 | `TOWER_FLOORS` (`tower.ts`) |
| #47 | Tentativas na Torre | Ilimitadas (só custam stamina); o ranking desempata por menos tentativas | `fightTower` (`towerService.ts`) |
| #49 | Recompensas dos Sprints | Diário: 1º 200 · 2º 120 · 3º 80 · 4º–10º 30. Semanal: 1º 1000 · 2º 600 · 3º 400 · 4º–10º 150 | `SPRINT_REWARDS` (`sprints.ts`) |
| #49 | Pontuação do Sprint | Soma de ATK+DEF+HP das **3 melhores** cartas do tema (outra opção, a do GitPacks: a melhor de cada raridade, até 5) | `SPRINT_TEAM_SIZE`, `sprintStandings` (`sprintService.ts`) |
| #49 | Cartas que contam | Todas as que o jogador tinha **antes do fim** do Sprint, inclusive as de antes do início (outra opção: só as tiradas durante o Sprint) | `sprintStandings` (`sprintService.ts`) |
| #49 | Temas | Diário: 15 linguagens em rodízio. Semanal: 6 famílias (Web, Sistemas, Dados, JVM & .NET, Scripting, Mobile). Sem tema de org por enquanto (poucas cartas) | `DAILY_SPRINT_LANGUAGES`, `WEEKLY_SPRINT_FAMILIES` (`sprints.ts`) |
| #50 | Pack do evento semanal | 5 cartas, 350 BITS, ≥1 Rare; só à venda na semana do tema | `EVENT_PACK_COST`, `EVENT_PACK_MIN_RARITY` (`weeklyEvents.ts`) |
| #50 | Desconto do Dev da Semana na forja | 50% em fragmentos e BITS | `FEATURED_DEV_DISCOUNT` (`weeklyEvents.ts`) |
| #50 | Quem pode ser Dev da Semana | Sorteio uniforme entre as cartas do tema já existentes no jogo, Rare ou melhor (qualquer raridade se não houver) | `FEATURED_DEV_MIN_RARITY` (`weeklyEvents.ts`), `drawFeaturedDev` (`weeklyEventService.ts`) |
| #50 | Rate-up anunciado | **Não feito**: dar mais chance a certos devs fere a regra de ouro 1. O dono confirmou em 02/11: fica sem rate-up | — |
| #51 | Teto de treino por raridade | Common 8 · Uncommon 4 · Rare 4 · Epic 3 · Legendary 3 (+2% por nível). Medido no simulador: treino completo ≈ empata com a raridade de cima | `TRAINING_MAX_LEVEL`, `TRAINING_BONUS_PER_LEVEL` (`training.ts`) |
| #51 | Custo do treino | Nível n = n × passo; passo Common 50 · Uncommon 100 · Rare 200 · Epic 400 · Legendary 800 BITS + n × fragmentos de uma repetida (5/10/20/40/80) | `TRAINING_BITS_PER_STEP`, `TRAINING_FRAGMENTS_PER_STEP` (`training.ts`) |
| #51 | Teto da Liga Balanced com cartas treinadas | Conta o poder **base** (como a fidelidade já fazia) | rota `api/battle` e `TeamBuilderUI` |
| #52 | O que é uma coleção | Uma por linguagem de combate (18), com uma vaga por raridade. "Completar o elenco de um pack" não existe: os packs sorteiam entre milhões de devs, sem lista fechada | `COLLECTION_LANGUAGES`, `collectionProgress` (`collections.ts`) |
| #52 | Títulos e molduras | Títulos: nível 10/25/50, 1/3/10 coleções e "<Linguagem> Collector". Molduras: nível 5/10/20/35, 1 e 5 coleções | `TITLES`, `FRAMES` (`collections.ts`) |
| #52 | Coleção completa paga BITS? | Não, só cosméticos (pagar exigiria guardar quem já recebeu) | — |
| #52 | Níveis liberando modos | Não feito: travaria modos que hoje são livres. Os níveis liberam títulos e molduras | — |
| #55 | Como escolher o idioma | Cookie `NEXT_LOCALE`, sem `/pt` na URL; o primeiro acesso segue o navegador (qualquer `pt` vira PT-BR). Seletor "EN/PT" no topo e no menu | `pickLocale` (`src/i18n/locales.ts`) |
| #55 | Termos do PT-BR | "pack", "booster", "Shiny", "stamina", "Ranked", "rating" e "Daily Standup" ficam em inglês (jargão de jogo/dev); Forja, coringa, lealdade, treino, elo, temporada, Torre em português; "Changelog" virou "Novidades". Glossário completo em `docs/i18n.md` | `messages/pt-BR/*.json` |
| #55 | Nomes das raridades | Em inglês por enquanto (Common… Legendary), também em PT-BR. Traduzir (Comum/Incomum/Raro/Épico/Lendário) entra na parte 3 se o dono quiser | — |
| #57 | Nomes de packs, passivas e títulos em PT-BR | Traduzidos ("O Covil do JavaScript", "A Caixa Misteriosa", "Força Bruta", "Escudo de Ferro"); jargão de dev fica em inglês (Hot Reload, Double Callback, Null Safety, Cron Job, Type Safety; Pythonistas, Rust or Bust, Indie Hackers, Core Team). Mudar é só editar `messages/pt-BR/game*.json` | `messages/pt-BR/gamePacks.json`, `gameBattle.json`, `gameAchievements.json` |
| #63 | Carta viva muda a raridade? | **Não**: raridade e linguagem ficam; só os status (e só enquanto o dev continua na mesma faixa). Um novo sorteio do mesmo dev num pack continua atualizando a carta inteira | `livingCardUpdate` (`livingCards.ts`) |
| #63 | Status podem cair? | **Não, só sobem** (decidido em 02/11, PR #75): cada status fica no maior entre o atual e o recalculado. Um novo sorteio do mesmo dev num pack ainda reescreve a carta inteira | `livingCardUpdate` (`livingCards.ts`) |
| #63 | Frequência | Cada carta a cada 7 dias no máximo; 3 cartas a cada 5 min com tráfego + 30 no cron diário | `LIVING_CARD_*` (`livingCards.ts`) |
| #74 | Teto da lista de notificações | Até 50 por jogador; as já lidas somem depois de 7 dias. Passando de 50, saem primeiro as lidas e depois as não lidas mais antigas | `NOTIFICATIONS_KEPT`, `READ_NOTIFICATION_DAYS` (`notifications.ts`) |
| #74 | Textos antigos do banco | Notificações e linhas do histórico gravadas antes da PR #74 continuam em inglês (só têm a frase pronta). Reescrever as antigas da produção seria um script de escrita; não vale a pena, porque as notificações somem com o teto e o histórico antigo é curto | — |
| #72 | Convite da Liga | Cartão no topo da **Loja** (onde todos caem depois de entrar), só para quem não tem escalação na rodada atual nem na próxima e só quando o mercado da próxima já abriu. Fechar esconde até a rodada seguinte (no navegador). Sem notificação no sino: quem não entra no jogo não veria, e quem entra já cai na Loja | `leagueInvite` (`leagueService.ts`), `LeagueInvite.tsx` |
| #71 | Ligas privadas: limites | Até 50 jogadores por liga; cada jogador em até 10 ligas e dono de até 3 | `LEAGUE_GROUP_MAX_MEMBERS`, `LEAGUE_GROUP_MAX_PER_PLAYER`, `LEAGUE_GROUP_MAX_OWNED` (`league.ts`) |
| #71 | Ligas privadas pagam BITS? | **Não**: só o ranking (prêmio por liga criaria um jeito de fabricar BITS com contas e ligas de mentira) | — |
| #71 | Placar geral da liga | Soma as rodadas **fechadas** desde a rodada em que a liga foi criada, para todos os membros, mesmo quem entrou depois (outra opção: só desde a entrada de cada um) | `listGroups` (`leagueGroupService.ts`) |
| #71 | Quem entra | Qualquer um com o código, sem nível mínimo nem amizade (outra opção: só amigos) | `joinGroup` (`leagueGroupService.ts`) |
| #71 | Poderes do dono | Remover membros e trocar o código (o antigo para de funcionar). Se o dono sai, a liga passa para o membro mais antigo; o último a sair apaga a liga. Sem banimento: o removido volta se ainda tiver o código | `leagueGroupService.ts` |
| #71 | Código | 8 caracteres sem os que se confundem (0/O, 1/I/L), mostrado como `XXXX-XXXX`; aceita minúsculas e sem hífen | `LEAGUE_GROUP_CODE_*` (`league.ts`) |
| #67 | Taxa da troca | Cada lado paga a taxa de presente das cartas que entrega (então uma troca "desigual" custa o mesmo que o presente equivalente) | `tradeFee` (`trades.ts`) |
| #67 | Tamanho e limites | Até 3 cartas de cada lado, pelo menos 1 de cada; 3 trocas concluídas por dia por jogador; 5 propostas abertas; expira em 72 h | `TRADE_MAX_CARDS`, `TRADE_DAILY_LIMIT`, `TRADE_MAX_PENDING`, `TRADE_EXPIRY_HOURS` (`trades.ts`) |
| #67 | Quem pode trocar | Amigos, os dois a partir do nível 5 (o mesmo dos presentes) | `TRADE_MIN_LEVEL` (`trades.ts`) |
| #67 | A proposta reserva as cartas? | Não: nada fica preso enquanto espera; tudo é conferido de novo no aceite (se uma carta saiu, a troca falha com o motivo) | `respondTrade` (`tradeService.ts`) |
| #67 | Contraproposta | Não feita: quem recebe só aceita ou recusa (e pode mandar outra proposta) | — |
| #66 | Taxa do presente (paga por quem dá, sai do jogo) | Common 25 · Uncommon 60 · Rare 150 · Epic 400 · Legendary 1000 BITS | `GIFT_FEE` (`gifts.ts`) |
| #66 | Quem pode presentear | Só entre amigos aceitos, a partir do nível 5 (contas novas não repassam o pack inicial para a conta principal) | `GIFT_MIN_LEVEL` (`gifts.ts`), `sendGift` (`giftService.ts`) |
| #66 | Limite diário | 3 enviados e 3 recebidos por jogador por dia (UTC) | `GIFT_DAILY_SEND_LIMIT`, `GIFT_DAILY_RECEIVE_LIMIT` (`gifts.ts`) |
| #66 | O que é "carta ganha" | Toda carta, menos a Signature (o perfil do próprio jogador). Como não há venda por dinheiro, todas as outras foram ganhas jogando | `giftBlock` (`gifts.ts`) |
| #66 | A carta sai de quem dá? | Sim: cada dev existe uma vez por jogador (as repetidas já viraram fragmentos), então presentear passa a única cópia. Outra opção seria só "repetidas" (quantidade ≥ 2) com quem dá ficando com a carta, mas isso criaria cartas do nada (a repetida já pagou fragmentos) | `sendGift` (`giftService.ts`) |
| #66 | O que vai junto | Shiny e stamina (com o relógio dela). Treino, lealdade, estatísticas e vitrine ficam com quem deu e zeram (senão o treino viraria um jeito de passar BITS) | `giftedCopy` (`gifts.ts`) |
| #66 | Amigo que já tem o dev | Bloqueado (outra opção: virar fragmentos para ele) | `sendGift` (`giftService.ts`) |
| #66 | Precisa aceitar? | Não: o presente chega na hora, com notificação | `sendGift` (`giftService.ts`) |
| #65 | Quem pode ver um replay | Qualquer um com o link (o id é um UUID, não dá para adivinhar), sem login; mostra os nomes dos dois jogadores e os times, como o perfil já mostra | `src/app/replay/[id]/page.tsx` |
| #65 | A página do replay mostra o vencedor antes de assistir? | Sim (título, prévia do link e selo "Vencedor"); outra opção: esconder até o fim do replay | `src/app/replay/[id]/page.tsx`, `opengraph-image.tsx` |
| #62 | O que entra no feed de amigos | Cartas Epic/Legendary e Shiny de Rare para cima; conquistas; pódio de Sprint (top 3); Torre conquistada. Últimos 14 dias, até 40 eventos | `FEED_*` (`activityFeed.ts`) |
| #62 | Quem vê o feed | Só amigos aceitos; o próprio jogador não aparece no próprio feed; sem opção de esconder a própria atividade | `getFriendsFeed` (`activityFeedService.ts`) |
| #46 | Seletor de liga na aba de desafio | Continua aparecendo, mas não muda nada nos desafios entre amigos (já era assim) | `TeamBuilderUI` |

---

## 🌊 Ondas de melhorias (ordem sugerida)

Cada onda junta itens do backlog abaixo que fazem sentido juntos e cabem em 1–3 rodadas (uma PR por rodada). Os números entre parênteses apontam para a seção do backlog.

| Onda | Tema | O que entra | Tamanho |
|---|---|---|---|
| **1** | 🧹 Casa arrumada | ✅ Pontas soltas (PR #34), CI e backup (PR #35), bônus por zebra (PR #36). Common × Uncommon (82%) fica como está, por decisão do dono. Chave do backup configurada em 02/11/2026 | feito |
| **2** | 👋 Primeira impressão | ✅ Onboarding, pack inicial e boas-vindas (PR #37); pack de visitante, compra com odds, estados vazios e skeleton (PR #38) | feito |
| **3** | 📣 Crescimento | ✅ Compartilhar (PR #39); indicação de amigos, comparar coleção e Ranking Colecionador (PR #40) | feito |
| **4** | 🃏 Coleção e economia | ✅ Repetidas, Shiny em repetidas, coringa (PR #41); missões semanais, de dev e troca diária (PR #42); histórico de BITS (PR #43) | feito |
| **5** | ⚔️ Competitivo | ✅ Elos e Ranked "fantasma" (PR #44), temporadas (PR #45), desafios com link, aposta e revanche (PR #46) ; partidas de colocação (PR #77) · fica no backlog: melhor de 3 | feito |
| **6** | 🗼 Modos e cartas | ✅ Torre (PR #47), Sprints 🅶 (PR #49), eventos semanais (PR #50), treino de cartas (PR #51), coleções e cosméticos (PR #52) | feito |
| **7** | 📱 Celular, acessibilidade e idioma | ✅ barra de abas, PWA e páginas sem vazamento lateral (PR #53); teclado, modais, contraste AA, volume e sons de Epic/Legendary (PR #54); PT-BR completo: telas (PR #55, #56), dados do jogo e wiki (PR #57) | feito |
| **8** | 🔧 Engenharia de fundo | Índices, `select` nas consultas quentes, zod nas rotas, Sentry, CSP, lint, `proxy.ts`, testes de concorrência, upgrade Prisma/Auth.js, JSON → tabelas (2.8). **Pode ser intercalada** com as outras ondas | contínua |
| **9** | 🚀 Grandes apostas | ✅ feed de amigos (PR #62), carta viva (PR #63), replay e animações de batalha (PR #65), presentes (PR #66), trocas (PR #67), Liga Dev estilo Cartola (PR #69, #70, #71, #72) · falta: acabamentos da Liga; depois **monetização** (Fase 4, com o histórico de BITS da onda 4 e parecer jurídico) | G |

**Por que essa ordem:** a onda 1 tira dinheiro preso e bugs de balanceamento antes de trazer gente nova, e o CI protege as ondas seguintes. A onda 2 vem antes da 3 porque não adianta divulgar se o jogador novo se perde no primeiro minuto. A onda 4 dá o que fazer com as cartas repetidas, e a 5 dá sentido ao rating que já está correto.

---

## ✅ Concluído

### Fase 0 — Segurança e integridade (PR #19, #21, #26)
- `postinstall` que rodava `prisma db push --accept-data-loss` removido; migrações versionadas (baseline `0_init`).
- `benchmark.ts` (apagava tabelas) removido. `prisma/dev.db` (e-mails e hash de senha) apagado do histórico do git.
- BITS, packs, daily, missões, forja, stamina, desafios, notificações e recompensas atômicos (`withUserLock`). Pack que falha antes de entregar cartas é devolvido.
- Rota de login legada removida. Limite de tentativas (`RateLimitHit`) em cadastro, login (por e-mail+IP e IP), forja, loja, daily e batalha.
- Validação das imagens de perfil. `/inventory` e `/forge` protegidos. Cron protegido por `CRON_SECRET`.
- Cartas duplicadas juntadas e restrição única `UserCard(userId, cardId)`.
- Banco de desenvolvimento separado (branch `dev` no Neon).

### Sorteio justo (PR #19, #20, #23, #24)
- `src/lib/devSampler.ts`, com três estratégias, todas uniformes:
  - **por ID de conta:** Commons dos packs amplos;
  - **por janelas de busca sobre a curva de cadastro do GitHub:** com limite de rejeição, o que contorna o teto de 1.000 resultados sem viés;
  - **por membros de organizações:** pack Big Tech (Google, Microsoft, Meta, AWS, Apple, Netflix, GitHub, Vercel, Shopify, Stripe, OpenAI).
- Exige ≥1 repositório público. Aceita logins antigos (`LingDong-`, `a--b`).
- **Reserva consumível** (`boosterReserve.ts`): devs pré-sorteados, cada um usado uma vez e repostos em segundo plano. Boosters instantâneos, aguentam picos.
- **Token do próprio jogador:** quem conecta o GitHub usa a própria cota de busca.
- Cache no banco (`GithubCache`), tirados recentemente (`RecentPull`), pools de orgs (`OrgMember`).

### Conectar GitHub e carta Signature (PR #20, #21)
- Painel no perfil, com +300 BITS na primeira conexão.
- O jogador ganha **a própria carta na edição Signature** (foil exclusiva, nunca sai em booster nem na forja).
- Login com GitHub corrigido: o GitHub passou a mandar o parâmetro `iss` (RFC 9207), que o next-auth v4 recusava. Agora ele é validado e removido na rota de auth.

### Fase 1 — Bugs e UX (PR #21)
- **Ranking:** rating só muda em PvP; desempate; só aparece quem já jogou; Rivais = amigos. Ratings refeitos pelo histórico.
- **Missões diárias:** pool de 16, renovam à meia-noite UTC; "Collect Rare" conta raridades maiores.
- **Batalha:**
  - stamina com piso 0, recuperando para todas as cartas;
  - desafio não expõe o time, e uma carta não fica em dois desafios;
  - oponente PvE aleatório; regra de empate única;
  - liga Legendary paga 900 (taxa de 500).
- **Booster e interface:**
  - booster sem dica cobrindo os status;
  - áudio desbloqueia no primeiro gesto, com mute salvo;
  - toasts globais, BITS sincronizados (evento `bits:refresh`), painel "como ganhar BITS";
  - level up sem recarregar; link da forja abre o pack certo; Amigos no menu.
- **Wiki** gerada do código. Limpeza do repositório, dependências, README e `.env.example`.
- **Acessibilidade:** respeita "reduzir movimento"; zoom liberado no celular.

### Fase 2 — Balanceamento e progressão (PR #22)
- **Fórmula "fama"** (`cardStats.ts`): status crescem com estrelas+forks, repositórios e idade, em escala log/raiz. Multiplicadores de raridade quase planos.
- **Combate:** DEF com mitigação percentual; 9 linguagens novas com passiva (Java, C#, Kotlin, Swift, Shell, HTML, PHP, Dart, Jupyter); tabela de tipos ampliada.
- **Simulador com metas testadas:** Legendary vence Common ~100%; raridades vizinhas 71–76%; mesma raridade ~50%.
- **Booster estilo pack físico:** rasgar o pack, pilha para virar e arremessar, suspense para Epic/Legendary, "Revelar tudo", sons, pular o mini-game.
- **Cartas:** moldura por raridade e brilho holográfico (mouse ou inclinação) em Epic+ e Shiny.
- **Progressão:**
  - calendário de login de 7 dias (Mystery Box no 7º);
  - 10 conquistas Bronze/Prata/Ouro, pagas uma vez por nível (as já cumpridas foram pagas como presente de lançamento);
  - pity com Legendary garantida em até 30 packs.

### Identidade visual (PR #29)
- **Logo** (`src/components/Logo.tsx`): cápsula de gacha cortada pela linha de commits; o botão é um commit. Favicon em `src/app/icon.svg`.
- **Paleta e fontes** (`globals.css`, `layout.tsx`): as escalas `slate` e `indigo` do Tailwind foram retingidas (tinta violeta e violeta da marca), então todo o jogo mudou sem mexer em cada tela. Marca `brand-a/brand-b` (#7C4DFF → #FF4FA3), `commit` (#3DDC97). Fontes: Unbounded (logo/títulos), Chakra Petch (interface), JetBrains Mono (números), Caveat (autógrafo).
- **Carta nova** (`Card.tsx` + `.gg-*` no `globals.css`): cantos chanfrados, material por raridade (Epic/Legendary com moldura girando), trilha de commits de 1 a 5 nós como raridade, hash de série, emblema de linguagem, **passiva escrita na carta** (`cardPassive` em `battleConfig.ts`, mesmos números da wiki), flavor como mensagem de commit, 3D seguindo o mouse.
- **Booster:** verso e arte do pack com o logo. Galeria só de desenvolvimento em `/dev/cards` (404 em produção). Proposta original em `docs/visual-proposta.html`.

### Títulos nas cartas 🅶 (PR #30, #32)
- **Retrato do perfil no GitHub** salvo em `Card` (seguidores, estrelas, forks, estrelas do repo principal, repos, gists, nº de linguagens, criação da conta), migração aditiva `20261017000000_card_github_profile`. Preenchido em toda busca ao vivo (booster, forja, Signature) via `toCardData`; as cartas antigas, por `scripts/backfill-card-profiles.ts`.
- **`cardTitle`** (`src/lib/cardVisuals.ts`): o traço mais forte do dev em 4 níveis (estrelas, repo principal, seguidores, forks, repos, linguagens, gists, idade). Idade só a partir de 14 anos de conta (Pre-Cloud Elder, Remembers SVN).
- Combinações engraçadas (Side Project Graveyard, Fork Bomb, Social Butterfly, Ancient Lurker) e piadas por linguagem ou genéricas para perfis quietos. Passar o mouse mostra o motivo.
- Só cosmético: calculado na hora, não sobe `STAT_VERSION`. Cartas sem retrato ficam com "linguagem + patente".

### Booster rasgável (PR #31)
- Arrastar pela faixa de cima rasga o pack; a luz vaza na cor da melhor carta, com faíscas de foil. Tocar, Enter ou Espaço rasgam de uma vez.
- Depois do rasgo, o maço sobe para fora do pack e a embalagem cai (modo de entrada `emerge`). O rasgo completa mesmo sem áudio.
- Galeria `/dev/cards` ganhou um booster de teste (não gasta BITS nem salva) e `?autoplay=Rare|Epic|Legendary`.

### Onda 1 — pontas soltas (PR #34)
- **Taxa da liga Legendary:** a batalha contra o computador e os BITS dela são salvos numa transação só; qualquer erro antes disso devolve a taxa. XP, stamina e fidelidade depois da batalha só registram erro, não derrubam o resultado.
- **Pack com 0 cartas:** vira erro (`EmptyPackError`) antes de entregar algo, então o pack volta para o inventário e o pity consumido continua valendo.
- **Fidelidade das cartas:** `processPostBattleCardStats` trava as linhas das cartas (em ordem de id) antes de ler; batalhas paralelas com a mesma carta não perdem incremento.
- **Pity:** o pack do pity não zera de novo o contador (ele já foi zerado ao consumir o pity), então o +1 de um pack aberto em paralelo não se perde.
- **Rust × Go:** as cartas entram juntas: primeiro o Escudo de Ferro, depois todos os Primeiros Golpes ao mesmo tempo. O escudo dura o turno de entrada inteiro (como a descrição sempre disse), então o erro do CSS não o gasta.
- **Sinergia Python:** cada carta cura pela maior taxa entre a própria e a da sinergia; 3 Python agora curam 12% em vez de 10%.
- **Contagem das missões:** o servidor manda o tempo restante, não a hora; relógio do celular adiantado não trava mais.
- **iOS:** a inclinação holográfica pede permissão no primeiro toque.
- `resolve3v3Battle` usa o tamanho dos times em vez de 3 fixo (prepara a Torre).

### Bônus por zebra (PR #36)
- Vencer um time de raridade média maior paga **+25% de BITS por nível de diferença, até +100%** (`UPSET_BONUS` em `battleConfig.ts`); XP não muda. Vale em todas as ligas e nos desafios entre amigos.
- A tela de resultado mostra "Upset! +N%"; a wiki explica a regra.

### Onda 2 — onboarding (PR #37)
- **Pack inicial:** ao escolher o nome de usuário pela primeira vez, o jogador ganha **The Open Source Heroes** (Rare ou melhor garantida). Jogadores antigos não entram no onboarding (`User.onboarding` nulo, migração `20261018000000_onboarding`).
- **Tela de boas-vindas 🅶** (`WelcomeModal`): o presente com "Open it now" e todas as formas de ganhar BITS e packs, com os números lidos das constantes (`src/lib/earnGuide.ts`).
- **Checklist "Getting started"** (`OnboardingChecklist`, `src/lib/onboarding.ts`): abrir o pack (+50), ver a coleção (+50), montar um time de 3 (+100) e jogar a primeira batalha (+200). O progresso vem dos dados do jogo; só "viu a coleção" é guardado. Recolhe no celular, pode ser escondido.
- **BITS iniciais unificados em 1.000** (`STARTING_BITS`): o cadastro por e-mail dava 500 e o por Google/GitHub dava 1.000. Um teste garante que o default do schema continua igual.
- **Bugs do cadastro corrigidos:** o nome do próprio jogador não conta mais como "já em uso" na tela de configuração, e dois e-mails com o mesmo prefixo (`joao@a.com`, `joao@b.com`) não derrubam mais o segundo cadastro.

### Onda 2 — pack de visitante e loja (PR #38)
- **Pack de visitante 🅶** (`/try`, botão na página inicial): 1 Mystery Box sem cadastro, com o sorteio uniforme normal (reserva → GitHub → carta existente, via `drawPackDevs`, compartilhado com os boosters). As cartas ficam numa `GuestPull` (migração `20261019000000_guest_pull`) com o id num cookie httpOnly por 7 dias; ao escolher o nome de usuário, **só contas novas** recebem as cartas (`claimGuestPull`), e a tela de boas-vindas avisa. Limites: o mesmo cookie não sorteia de novo, 3 por IP por dia, 120 por hora no total.
- **Confirmação de compra:** custo, saldo depois e a chance de vir pelo menos uma carta de cada raridade **naquele pack** (`packAtLeastOdds` em `rarity.ts`, componente `PackOdds`), com o pity; botões "Buy" e "Buy & open" (`/inventory?open=<pack>`). O toast pós-compra virou "Open now".
- **Odds na abertura:** o inventário mostrava odds escritas à mão (e "??? Unknown Odds" na Mystery Box); agora usa o mesmo `PackOdds`, calculado das constantes.
- **Estados vazios com ação** (`EmptyState`): coleção vazia ou busca sem resultado, forja sem fragmentos, amigos, histórico de batalhas.
- **Skeleton** na grade de packs enquanto o catálogo carrega.

### Onda 3 — compartilhar (PR #39)
- **Páginas públicas, sem login:** `/card/<login>` (a carta, título, passiva, quem tem a Signature, convite para o pack grátis) e `/u/<username>` (nível, rating, coleção por raridade, Signature e as 6 melhores cartas). O `/profile/<username>` continua sendo o perfil completo, só para quem está logado.
- **Imagens de preview** (`next/og`): `opengraph-image` das duas páginas (1200×630) e `/api/card-image/<login>[?edition=signature]` (PNG 400×560 da carta, cache de 1 dia). A carta das imagens é uma versão simplificada do `Card.tsx` em `src/lib/shareCard.tsx`, porque o satori só entende estilos inline.
- **Compartilhar:** `ShareButtons` (copiar link, X, compartilhamento nativo do celular) nas páginas públicas; "Share" no detalhe da carta na coleção; o compartilhar do perfil agora copia o link público. Sem permissão de área de transferência, o link aparece numa caixa para copiar à mão.
- **"Copy for README"** da carta Signature no painel do GitHub: markdown com a imagem e o link para a página pública.
- **Bônus único de compartilhar:** 100 BITS na primeira vez (`SHARE_BONUS`, coluna `shareBonusGranted`, migração `20261020000000_share_bonus`).
- `Card.tsx` passou a ter `'use client'` (usa hooks e agora aparece em páginas de servidor). `metadataBase` no layout vem de `siteUrl()` (`NEXT_PUBLIC_SITE_URL` › `VERCEL_PROJECT_PRODUCTION_URL` › `NEXTAUTH_URL`).

### Onda 3 — indicação, comparar coleção, colecionadores (PR #40)
- **Indicação de amigos 🅶** (`referral.ts`, `referralService.ts`): o código é o nome de usuário, num link `/try?ref=<nome>` (leva ao pack grátis). O `?ref` fica num cookie por 30 dias (`ReferralCapture`) e preenche o campo "Invited by" do modal de nome. Ao escolher o nome, **só contas novas** guardam quem convidou (`User.referredById`, sem autoindicação, uma vez só; migração `20261021000000_referrals`). Quando o indicado **conecta o GitHub** (evento `linkAccount`, ou na hora se entrou com GitHub), os dois ganham **200 BITS** (`REFERRAL_BONUS`); quem convidou recebe por no máximo **10** indicações (`REFERRAL_CAP`). Pagamento atômico com as duas linhas travadas, e notificação para os dois. Painel "Invite friends" em Amigos, com o link e as contagens.
- **Comparar coleção 🅶:** botão em cada amigo abre "They have, you don't" / "You have, they don't" (`/api/friends/compare`, só entre amigos aceitos, as 120 mais raras de cada lado), com link para a página pública de cada carta.
- **Ranking Colecionador 🅶:** aba "Collectors" no ranking. Pontos por carta única: Common 1 · Uncommon 2 · Rare 5 · Epic 12 · Legendary 30 (`collectorScore.ts`), somados num SQL só. O bônus por set fica para quando existirem sets (3.3).

### Onda 4 — repetidas e fragmentos (PR #41)
- **Repetidas contadas:** puxar uma carta que já tem soma 1 em `UserCard.quantity` (x2, x3… na carta; "Total Pulls" da coleção soma as repetidas). Os 29 registros antigos de repetidas não dizem qual carta era, então a contagem vale daqui para frente.
- **Shiny em repetidas:** toda puxada rola os mesmos 5% (`SHINY_CHANCE`); uma repetida de carta não-Shiny a transforma em Shiny ("Duplicate turned Shiny!" na revelação). A forja usa a mesma constante.
- **Fragmento coringa** (`src/lib/fragments.ts`): 3 fragmentos de qualquer linguagem → 1 coringa (`/api/forge/exchange`). Na invocação, a linguagem paga primeiro e os coringas completam (`planFragmentPayment`).
- **Caso Keslley:** a forja recusava devs **sem linguagem principal** ("Developer lacks a primary language"). Agora eles são invocáveis, pagos só com coringas.
- **Constantes de fragmentos** (`DUPLICATE_FRAGMENTS`, `PACK_DROP_CHANCE`, `PACK_DROP_FRAGMENTS`, `SHINY_CHANCE`) saíram do `boosterService` para `fragments.ts`; a wiki usa as mesmas (e deixou de dizer que todo booster solta fragmentos: é 15%).
- **"Comprar carta da wishlist" já existia:** a forja invoca qualquer dev do GitHub com fragmentos + BITS. "Wishlist aumenta chance" não foi feito (feriria a regra de ouro 1).

### Onda 4 — missões semanais e de dev (PR #42)
- **Períodos de missão** (`UserMission.period`, migração `20261022000000_mission_periods`): cada um tem o próprio conjunto, trocado quando o período vira (`ensureMissions` em `economyService.ts`).
  - **daily:** 3 por dia, como antes.
  - **weekly:** 2 por semana, renovadas segunda 00:00 UTC (`WEEKLY_MISSION_POOL`: 10 boosters, 8 vitórias, 3 Epic+, 10 Rare+; 800–1000 BITS). Contam os mesmos eventos das diárias.
  - **dev 🅶:** 1 por dia, só para quem conectou o GitHub (`DEV_MISSION_POOL`: commit, abrir PR, abrir issue, revisar PR, comentar; 150–200 BITS). O botão "Check GitHub" busca `GET /users/{login}/events/public` com o token do jogador e paga uma vez se a atividade de hoje (UTC) estiver lá (`githubActivityDone`). Só atividade pública; o GitHub pode demorar alguns minutos.
- **Troca diária:** 1 missão diária não concluída pode ser trocada por dia (`User.missionRerollAt`, `/api/missions/reroll`).
- A seção de missões da loja virou `MissionsPanel` (hoje · esta semana · dev). As missões continuam pagando sozinhas ao completar; só a de dev tem botão, porque precisa consultar o GitHub.

### Onda 4 — histórico de BITS (PR #43)
- **`BitsTransaction`** (migração `20261023000000_bits_ledger`): uma linha por mudança de saldo, com valor (com sinal), saldo depois, motivo (`bitsReasons.ts`) e detalhe. A migração grava o **saldo de abertura** de cada jogador, então a soma do histórico sempre bate com o saldo.
- **`addBits` / `spendBits`** (`src/lib/bitsLedger.ts`) são a única forma de mudar BITS: saldo e linha na mesma transação; `spendBits` é um UPDATE condicional (`currency >= valor`) com `RETURNING`. Os 16 pontos que mexiam em BITS foram convertidos (compra, forja, stamina, taxa e reembolso de liga, batalhas, missões, daily, level up, conquistas, GitHub, compartilhar, onboarding, indicação, BITS iniciais — o cadastro por OAuth é registrado no evento `createUser`).
- **Guarda:** `bitsLedger.test.ts` falha se algum arquivo além do ledger escrever em `currency`.
- **Tela `/bits`** (link "History" no painel de BITS do menu): cada ganho e gasto com motivo, detalhe, valor e saldo, 50 por página.
- **`scripts/check-bits-ledger.ts`**: confere, só lendo, se o histórico de cada jogador soma o saldo.

### Onda 5 — elos e Ranked "fantasma" (PR #44)
- **Elos** (`src/lib/ranks.ts`, `RankBadge`): Bronze (início, 1000) · Silver 1050+ · Gold 1150+ · Platinum 1300+ · Diamond 1450+. Aparecem no ranking, no perfil, na página pública e no resultado da batalha.
- **Ranked** (liga `RANKED` em `battleConfig.ts`, `resolveRankedBattle` em `battleService.ts`): o adversário é o **time ativo salvo** de um jogador com rating próximo (±100, abrindo para ±200, ±400 e qualquer um), pulando os últimos 3 adversários quando dá e contas sem nome de usuário. O dono do time não precisa estar online; o time dele luta descansado e não gasta stamina.
  - Os **dois ratings mudam** (ELO); a batalha conta no `recompute-ratings` (não é `isRandom`).
  - Recompensa: 60 BITS / 100 XP na vitória, 10 / 30 na derrota (+ zebra). Quem defende ganha **20 BITS** quando o time segura (`RANKED_DEFENSE_WIN_BITS`) e sempre recebe uma notificação com a variação de rating.
  - Tela de resultado: "Ranked vs <jogador> · 1000 → 1016 (+16) · <elo>".
- O seletor de ligas virou 6 colunas; botão e confirmação dizem "Battle Ranked". Notificações viraram um helper comum (`src/lib/notifications.ts`).
- Corrigido: o pulso das sinergias no montador de time lançava erro do framer-motion (spring com 3 keyframes).

### Onda 5 — temporadas (PR #45)
- **Temporada = mês do calendário (UTC)** (`Season`, migração `20261024000000_seasons`, que abre a temporada 1 no deploy até o dia 1º do mês seguinte).
- **Promoção:** a primeira vez que o pico da temporada passa de um elo paga Silver +100 · Gold +200 · Platinum +400 · Diamond +800 BITS, com notificação (`recordSeasonProgress`, chamado dentro do `applyPvpRating`, que também conta as batalhas PvP e o pico da temporada no `User`).
- **Fim da temporada** (`closeDueSeasons` em `seasonService.ts`): quem jogou PvP na temporada ganha pelo **pico** (Bronze +100 · Silver +200 · Gold +400 · Platinum +700 · Diamond +1200), o resultado fica em `SeasonResult` (no perfil: "S1 Gold"), e todo rating volta **metade** do caminho até 1000. Abre a próxima temporada.
  - Sem cron novo: fecha quando alguém abre o ranking, joga Ranked/desafio, ou no cron diário que já existe. Idempotente (linha da temporada travada e conferida).
- **Interface:** faixa da temporada no ranking (tempo restante, seu pico, tabela de recompensas), temporadas passadas no perfil e na página pública, regra na wiki.
- **Partidas de colocação** ficaram para depois: mudam o K por jogador e quebrariam o `recompute-ratings` (feitas na PR #77).

### Onda 5 — desafios melhores (PR #46)
- **Só entre amigos:** a API passou a exigir amizade aceita no desafio direto (antes só a interface filtrava).
- **Desafio por link:** "Anyone with a link" no modal de amigo cria um desafio aberto (`Battle.isOpen`, sem defensor); a página pública `/challenge/<id>` mostra quem desafia, as raridades do time, a aposta e o botão de aceitar (ou criar conta). O primeiro a aceitar leva (`joinChallenge`, atômico).
- **Aposta** (`Battle.stake`, 0–500 BITS, migração `20261025000000_challenge_stakes`): quem desafia paga ao criar, quem aceita paga ao aceitar, o vencedor leva o dobro (`challenge_payout`). Expirado ou cancelado devolve (`challenge_refund`); se a batalha falhar depois do aceite, a aposta de quem aceitou volta. Tudo pelo histórico de BITS.
- **Cancelar** desafio pendente (DELETE, com reembolso) e **copiar link** na lista de enviados; **Rematch** no histórico abre o desafio contra o mesmo jogador com a mesma aposta.
- `challengeService.ts`: `parseStake`, `areFriends`, `expireChallenges` (com reembolso, uma vez só), `cancelChallenge`, `joinChallenge` / `releaseDefender`.

### Onda 6 — a Torre (PR #47)
- **10 andares** (`TOWER_FLOORS` em `tower.ts`): de 3 Commons até 3 Legendaries, mini-chefe no 5 e chefe final no 10 (os Legendaries mais fortes do tema).
- **Semana temática** (segunda 00:00 UTC): "The Rust Gauntlet", "The Python Gauntlet"… em rodízio (`TOWER_THEMES`). Os times de cada andar são sorteados uma vez por semana com semente e guardados (`TowerFloorTeam`), iguais para todos; você vê os adversários antes de lutar.
- **Progresso** (`TowerRun`, migração `20261026000000_tower`): sempre o próximo andar; o primeiro clear da semana paga os BITS do andar (`tower_reward`, pelo histórico); tentativas ilimitadas, só custam stamina. **Ranking semanal**: andar mais alto, depois menos tentativas.
- **Aba "Tower" na Arena** (`TowerPanel`), reaproveitando o montador de time (nova prop `quickAction`) e a replay; a validação do time saiu da rota de batalha para `src/lib/playerTeam.ts`.

### Onda 6 — Sprints 🅶 (PR #49)
- **Dois Sprints com tema** (`src/lib/sprints.ts`): o **diário** (meia-noite a meia-noite UTC) com uma linguagem em rodízio (`DAILY_SPRINT_LANGUAGES`, 15) e o **semanal** (segunda a segunda) com uma família de linguagens (`WEEKLY_SPRINT_FAMILIES`: Web, Sistemas, Dados, JVM & .NET, Scripting, Mobile).
- **O jogador não monta nada:** a pontuação é a soma de ATK+DEF+HP das **3 melhores** cartas dele no tema (`SPRINT_TEAM_SIZE`), calculada na hora num SQL só (`sprintStandings` em `sprintService.ts`). Só contam cartas que ele tinha antes do fim, então fechar atrasado não muda nada. Empates dividem a posição (1, 1, 3; `rankWithTies`).
- **Fechamento** (`closeDueSprints`): paga cada posição da tabela `SPRINT_REWARDS` pelo `addBits` (`sprint_reward`), guarda as 100 primeiras posições em `SprintResult` e notifica quem ganhou. Idempotente (linha do Sprint travada e conferida). Migração `20261027000000_sprints` (`Sprint`, `SprintResult`).
  - Sem cron novo: a linha do Sprint (com o tema) nasce na primeira visita ou no cron diário, que também fecha os vencidos (`maintainSprints`). Fecha também quando alguém abre a aba.
- **Interface:** aba **"Sprints"** no ranking (`SprintBoard`): tema, tempo restante, tabela de BITS, sua posição e "+N BITS se acabar agora", as 3 cartas que contam, os boosters com cartas do tema, o top 20 ao vivo e o resultado do Sprint anterior. Wiki e tela de boas-vindas explicam a regra com os números das constantes.

### Onda 6 — eventos semanais (PR #50)
- **Pack do evento** (`EVENT_PACKS` em `packDefinitions.ts`, regras em `weeklyEvents.ts`): um por tema do Sprint semanal ("Web Week Pack", "Scripting Week Pack"…), com o filtro das linguagens do tema; dentro dele o sorteio continua uniforme (regra de ouro 1). Só o da semana aparece na loja (aba **Weekly Event**, primeira e aberta por padrão, com "On sale for 4d 22h"); a rota de compra recusa os outros com 410. Quem comprou abre depois da semana sem problema (`getPackById` acha todos).
  - A reserva só é preenchida para o pack desta semana e o da próxima (`upcomingEventPackIds`), no cron e depois de cada abertura, para não gastar cota do GitHub com os outros quatro.
- **Dev da Semana**: na primeira visita da semana (ou no cron), sorteia uma carta do tema já existente no jogo, Rare ou melhor, e guarda na linha do Sprint semanal (`Sprint.featuredDev`, migração `20261028000000_weekly_events`; só grava se ainda estiver vazio, então dois pedidos juntos concordam). Na forja custa metade (fragmentos e BITS) até a semana acabar; a busca mostra o preço cheio riscado e o histórico marca "(Dev of the Week)".
- **Interface:** destaque na forja (`/forge?dev=<login>` já abre a busca), linha do evento no quadro do Sprint semanal com links para o pack e para a forja, e seção "Weekly events" na wiki com os números das constantes.

### Onda 6 — treino de cartas (PR #51)
- **Regras** em `src/lib/training.ts`: cada nível dá +2% de ATK, DEF e HP na batalha, por cima da fidelidade (`UserCard.trainingLevel`, migração `20261029000000_card_training`). Não mexe na fórmula de geração, então o `STAT_VERSION` não muda.
  - Teto por raridade: Commons vão mais longe. Os números saíram do simulador: com o teto de 10/8/6/5/4 que eu tinha pensado, um Uncommon treinado vencia um Rare sem treino 66% das vezes. Com 8/4/4/3/3, um time totalmente treinado fica entre 37% e 57% contra a raridade de cima e vence ~70% da própria raridade sem treino.
  - Custo: BITS + fragmentos da linguagem da carta (coringas cobrem o resto), a mesma moeda em que as repetidas viram. Nível n custa n passos.
- **Batalha:** o `resolve3v3Battle` aplica o treino junto com a fidelidade; o nível chega por todos os caminhos (PvE, Ranked e o time fantasma, Torre, desafios entre amigos e por link). O teto da Liga Balanced continua no poder base.
- **Rota** `POST /api/collection/train`: confere e paga tudo dentro do `withUserLock`, com histórico de BITS (`card_training`) e de fragmentos.
- **Interface:** painel "Training" no detalhe da carta na coleção (nível, barra, status antes → depois, custo e botão) e selo "+N%" na lista. Wiki explica com os números das constantes.
- **Simulador:** nova seção "Fully trained team vs untrained" e um teste que segura o treino dentro da faixa.
- **Download da carta em PNG** (pedido do dono): botão "Download PNG" no bloco da carta Signature do perfil e "PNG" no detalhe de qualquer carta na coleção (`CardDownloadButton`, usa a rota `/api/card-image/<login>` que já existia).

### Onda 6 — coleções e cosméticos (PR #52)
- **Coleções por linguagem** (`src/lib/collections.ts`): como os packs sorteiam do GitHub inteiro, não existe "elenco do pack" para completar. Cada linguagem de combate (18) vira uma coleção com 5 vagas, uma por raridade; a Forja preenche qualquer vaga. Painel **"Language sets"** na coleção, com as gemas de raridade e a %.
- **Títulos e molduras de avatar**, liberados por nível e por coleções completas. Nada é gravado como "desbloqueado": cartas nunca saem da coleção e o nível nunca cai, então o desbloqueio é calculado na hora. Só fica gravado o que está equipado (`User.title`, `User.frame`, migração `20261030000000_profile_cosmetics`).
- **Seletor "Title & frame"** no próprio perfil (`GET/POST /api/profile/cosmetics`; a rota recusa com 403 o que ainda está bloqueado). O título aparece abaixo do nome e a moldura em volta do avatar, no perfil e na página pública `/u/<username>`, junto com "N/18 sets".
- Wiki explica com os números das constantes.
- **Bug corrigido de passagem:** o mapa de IDs antigos do inventário trocava `the-fossils` (o ID real do The Fossils, que vem nas recompensas de nível) por `fossils`, que não existe, e o pack abria como genérico. Agora o mapa faz o caminho inverso e conserta quem já foi afetado.

### Onda 7 — celular (PR #53)
- **Barra de abas inferior** em telas menores que 1024px (`Navbar.tsx`): Gacha, Packs, Cards, Battle e "More", que abre o menu com todas as páginas (o botão de menu do topo saiu). Respeita a área segura do iPhone (`viewport-fit=cover`).
  - A variável CSS `--bottom-nav-h` (`globals.css`) dá espaço embaixo do conteúdo e sobe o que é fixo no rodapé: a lista "Getting started", os avisos de notificação e o aviso de compra da loja. No desktop vale 0.
- **PWA:** `src/app/manifest.ts` (abre na loja, tela cheia, atalhos para packs, batalha e coleção), ícones 192/512, "maskable" e o da Apple, gerados do `icon.svg` por `scripts/build-app-icons.mjs`; `theme-color` e metadados de app no iPhone. Sem service worker: o Chrome não exige mais um para instalar, e um cache mal feito mostraria dados velhos do jogo.
- **Vazamento lateral:** varri as páginas principais em 375px e 320px. Vazavam as abas da Forja e da Arena (agora quebram linha ou rolam) e a tabela de stamina da Wiki (agora rola dentro do quadro, como as outras).

### Onda 7 — acessibilidade (PR #54)
- **Modais** (`src/lib/useDialog.ts`): um hook único com o comportamento de diálogo do WAI-ARIA. Esc fecha, Tab e Shift+Tab ficam presos dentro, o foco entra ao abrir e volta para quem abriu ao fechar (lembrado num listener global, porque um `autoFocus` dentro do modal roubava o foco antes do efeito). Aplicado aos 14 modais: menu do celular, painel de BITS, compra de pack, abrir pack, carta da coleção, changelog, comparar coleções, editar perfil, os três do montador de time, boas-vindas, level up e apelido (esses dois últimos sem Esc, porque o jogador precisa concluir). Todos com `role="dialog"`, `aria-modal` e título ligado.
  - O BoosterReveal e a tela de batalha ocupam a tela inteira como fluxos, não modais; ficaram como estavam.
- **Teclado:** packs da loja e do inventário e as cartas da grade da coleção usam `pressable()` (botão com Enter/Espaço); as linhas da tabela da coleção abrem com Enter/Espaço sem perder a semântica de tabela. Anel de foco visível padrão em tudo que recebe teclado (`globals.css`). Botões só com ícone ganharam `aria-label` (páginas da coleção, remover do time, buscar na forja, ordenar na Arena); uma varredura nas páginas principais não acha mais controles sem nome.
- **Contraste AA:** o `slate-500` (texto secundário em 196 lugares) foi de 57% para 64% de luminosidade: 5,9:1 no fundo e 5,4:1 nos painéis (antes 4,5 e 4,1). Os textos em `slate-600` (2,8:1) passaram para `slate-500`.
- **Som:** botão de som no topo com volume (salvo no navegador) e mudo, ligado ao ganho mestre do `audioManager`. Epic e Legendary ganharam sons próprios sintetizados por cima do de Rare: arpejo subindo no Epic, arpejo com acorde sustentado e brilho no Legendary.

### Onda 8 — banco e segurança, rodada 1 (PR #58)
- **Senha fora por padrão:** o client do Prisma omite `User.password` de toda consulta (`omit` global). Só o login por senha (que agora devolve o usuário **sem** o hash ao NextAuth; antes o hash ia junto no objeto do `authorize`) e a checagem de desconectar o GitHub pedem a senha com `select`.
- **`select` nas consultas quentes:** 23 `update` do usuário cujo resultado era descartado devolviam a linha inteira (banner em base64, inventário, notificações, fragmentos…) a cada notificação, batalha, XP e compra; agora devolvem só o `id`. 8 leituras que carregavam a linha toda (amigos, pedido de amizade, lista de desejos, cadastro) pedem só o que usam.
- **Índices** (migração `20261031000000_hot_path_indexes`): `Battle` por desafiante/defensor + status, vencedor e expiração; `Friendship (friendId, status)`; `Card (rarity, primaryLanguage)` e `(primaryLanguage)`. Conferido com `prisma migrate diff` contra o dev (sem shadow DB): schema e banco iguais.
- **`middleware.ts` → `proxy.ts`** (convenção do Next 16), mesmo comportamento.

### Página para devs saírem do jogo (PR #78)
- **Por quê:** as cartas usam nome, foto e números públicos de pessoas reais (risco de LGPD e direito de imagem, ver a Fase 4). Faltava um jeito de a pessoa sair.
- **Página `/remove-my-card`** (pública, en/pt-BR): explica o que acontece e pede para entrar com o GitHub da carta. O jogo confirma com o próprio GitHub (token do login) qual conta é, mostra a carta de hoje e quantos jogadores a têm, e remove depois de uma caixa de confirmação. Links na tela de login e na wiki (Cartas). Rota `/api/dev-removal` (GET situação, POST remover; só a própria conta).
- **O que a remoção faz** (`devRemovalService.ts`, migração aditiva: tabela `DevRemoval` e `Card.removedAt`):
  - guarda o login e o id numérico do GitHub (pega também quem trocou de login depois);
  - a carta vira "Anonymous Dev" (foto neutra `/anonymous-dev.svg`, sem `@login`, sem link do GitHub, sem página pública) e mantém status, raridade e linguagem;
  - apaga o dev da reserva e dos pools de packs, dos "puxados recentemente", dos membros de orgs e das listas de desejos;
  - troca nome e foto nas batalhas gravadas (replays são públicos), em lotes.
- **Onde ele some:** packs (as três fontes recusam o dev e sorteiam de novo, então a chance continua igual para todos os outros), Forja (busca, invocação e lista de desejos: "Este dev pediu para sair"), carta Signature, oponentes do computador, Torre, Dev da Semana, mercado da Liga, carta viva (nunca mais atualiza pelo GitHub) e os scripts que releem o GitHub.
- **Fica como estava:** históricos privados com o nome antigo (notificações de presente/troca, histórico de fragmentos). O feed de amigos lê a carta na hora, então já mostra a versão anônima.
- **Testes:** reconhecer o dev pelo login ou pelo id, carta anônima sem nada que identifique, limpeza de times, status e log das batalhas; 283 testes e os 11 cenários de concorrência.
- **Testado no dev:** remoção de `papillard` pelo serviço (o passo depois da prova do GitHub): carta anônima na coleção (sem link nem PNG), replay com "Anonymous Dev", Forja recusando, página antiga da carta em 404, rodar de novo não faz nada; a página no estado "entrou sem GitHub"; abrir um pack continua funcionando. **Não testado:** o login real com GitHub (não posso entrar com uma conta GitHub de verdade); vale o dono testar com a própria conta em produção só se quiser mesmo sair, porque não volta.
- **Decisões:** três padrões em "Decisões pendentes".

### Partidas de colocação (PR #77)
- **Por quê:** a cada temporada o rating volta pela metade, e quem é novo começa em 1000; com K 32 fixo, levava muitas batalhas para cada um chegar ao seu nível.
- **Regra** (`seasons.ts`): as primeiras `PLACEMENT_BATTLES` (5) batalhas valendo rating de cada temporada usam `RATING_K_FACTOR × PLACEMENT_K_MULTIPLIER` (32 × 2 = 64) para o rating de quem está na colocação. Cada lado tem o seu K (`calculateNewRatings` ganhou o K do perdedor), então um veterano que enfrenta um novato anda o normal. A contagem é a `seasonBattles` que já existia (zera no fechamento da temporada).
- **`recompute-ratings`** agora refaz a colocação e a volta pela metade em cada temporada fechada (no `closedAt`), também quando a temporada fecha depois da última batalha. A trava `--force` saiu. O dry run no dev (11 batalhas, 2 temporadas fechadas) funciona; não apliquei nada.
- **Na tela:** a faixa da temporada no ranking mostra "Colocação 1/5: seu rating anda 2× mais" enquanto a colocação dura; a wiki (Ligas) explica a regra.
- **Testes:** K por número de batalhas, colocação dos dois lados e de um lado só, viradas de temporada no replay (no meio e depois da última batalha); 279 testes.
- **Testado no dev:** uma Ranked da conta 1 na colocação perdeu 32 pontos (1008 → 976; com a regra antiga seriam 16), e a faixa passou de 0/5 para 1/5.
- **Decisão:** os valores (5 batalhas, 2×) estão em "Decisões pendentes".

### PT-BR das batalhas e da origem dos fragmentos (PR #76)
- **Por quê:** depois da PR #74, os últimos textos gravados no banco em inglês eram as frases do log de batalha (mostradas no replay) e a origem de cada linha do histórico de fragmentos da Forja.
- **Log de batalha:** cada evento do motor (`battleResolver.ts`) grava também a chave da frase e os valores (`say(...)`), além da frase em inglês de sempre. As 38 frases estão em `gameBattle.log` (en/pt-BR); o replay (`BattleReplay`) traduz o log e o aviso de passiva. Ex.: "Desafiante: sinergia de time misto! +8% de ATK para todos.", "O DEFENSOR VENCE A BATALHA!".
- **Fragmentos:** as linhas novas do histórico usam o mesmo padrão da PR #74 (`fragmentLogEntry` em `src/lib/fragmentLog.ts`, chaves no bloco `storedText`): drop de pack (com o nome do pack traduzido), repetida, treino, troca por coringa e invocação (com "Dev da Semana").
- **Batalhas e linhas antigas** não têm chave e continuam mostrando a frase em inglês, como antes. Sem migração.
- **Teste novo** (`battleLog.test.ts`): 600 batalhas sorteadas mais 3 travadas no limite de turnos; todo evento tem chave, o inglês traduzido é igual à frase gravada e todas as 38 frases aparecem e saem em português.
- **Testado no dev:** uma batalha rápida nova e o replay dela em português; o histórico da Forja com uma linha de cada tipo (gravadas à mão na conta 1 e apagadas depois) e uma linha antiga em inglês; 275 testes.

### Decisões pendentes respondidas (PR #75)
- O dono respondeu as 68 decisões em aberto, agrupadas em quatro blocos: economia; competitivo e cartas; social; ligas privadas e idioma. A da Liga Dev (#68) já tinha sido aceita em 16/10 e saiu da tabela.
- **Tudo mantido**, inclusive: sem rate-up no evento semanal, raridades em inglês também no PT-BR, replay mostrando o vencedor, valores de economia como estão.
- **Uma mudança:** a carta viva não enfraquece mais. `livingCardUpdate` (`livingCards.ts`) fica com o maior valor de cada status, entre o atual e o recalculado pelo GitHub. Teste novo e o texto da wiki (en/pt-BR) atualizados. Um novo sorteio do mesmo dev num pack continua reescrevendo a carta inteira (precisa bater com a raridade sorteada).
- A tabela virou "Decisões tomadas (referência)"; a de pendentes está vazia.

### Backlog — notificações com teto e textos do banco em PT-BR (PR #74)
- **Por quê:** a lista de notificações (coluna JSON do jogador) crescia sem fim, e notificações e histórico de BITS eram gravados como frase pronta em inglês, então quem joga em português via inglês.
- **Teto:** `pruneNotifications` (`notifications.ts`, com testes) roda a cada notificação nova, a cada subida de nível e ao marcar como lida. Valores na tabela de decisões.
- **Chave + valores no lugar da frase** (`src/lib/storedText.ts`):
  - cada notificação e cada detalhe do histórico de BITS grava a chave da mensagem e os valores (bloco `storedText` em `messages/*/notifications.json`);
  - nomes do jogo (elo, liga, Torre, Sprint, pack, conquista, missão, passo do onboarding) vão como referência à tradução que as telas já usam, com o inglês de reserva;
  - a frase em inglês continua gravada ao lado (`message` da notificação, `detail` do histórico), para ler no banco e para quem só entende a frase;
  - migração aditiva: `BitsTransaction.detailText` (JSON).
- **Na tela:** o sino e os toasts (`useStoredText`) e a página `/bits` (`getStoredText`) traduzem. Linhas antigas de compra de pack também saem traduzidas (o nome em inglês é convertido de volta para o id). Pedidos de amizade e desafios do sino também. O "Anonymous" do ranking virou "Anônimo".
- **Testado no dev:** sino em português ("Você subiu para Ouro!", "Sprint semanal · Semana Web: você terminou em 2º"), `/bits` em português e em inglês, uma compra de pack de verdade ("Pack da Semana de Sistemas"), 271 testes e os 11 cenários de concorrência (trocas, presentes, Liga).
- O log das batalhas e a origem dos fragmentos ficaram para a PR #76.

### Onda 9 — Liga Dev, rodada 4: a Liga na Loja e o convite que sobrevive ao login (PR #72)
- **Por quê:** a conferência de produção em 01/11 mostrou 0 escalações em três rodadas; a Liga só aparecia no menu.
- **Cartão "Novidade: a Liga Dev"** no topo da Loja:
  - aparece só para quem não tem escalação na rodada atual nem na próxima (quem já jogou tem a escalação repetida sozinha) e só com o mercado da próxima rodada aberto;
  - diz o que é, quanto paga (participação e 1º lugar, lidos das constantes), quando as escalações fecham (no fuso de quem joga) e quantos já escalaram;
  - tem o botão "Escalar meu time", e o "x" esconde o cartão até a rodada seguinte.
  - A consulta só lê (três contagens), roda a cada visita à Loja e, se falhar, a Loja abre sem o cartão.
- **Login respeita o destino:** a página de login usava sempre a Loja. Agora segue o `callbackUrl` que o proxy manda (por exemplo `/league?join=CÓDIGO`), por e-mail, GitHub, Google ou cadastro novo. *(Correção de 23/12/2026: conta nova ainda termina na Loja, porque a escolha do apelido não leva o destino; ver GG-GROWTH-001.)* `safeCallbackPath` (`callbackPath.ts`, com testes) guarda só o caminho, então nunca leva para outro site e evita `/login`, `/api/` e endereços que o navegador leria como outro host.
- **Testado no dev:**
  - a conta 2 (com escalação) não vê o cartão; a conta 1 (sem escalação) vê;
  - esconder sobrevive a recarregar;
  - celular (375 px, sem rolagem lateral);
  - link de convite aberto deslogado → login → volta para `/league?join=…` (no dev o next-auth troca a porta para a 3000 de `NEXTAUTH_URL`, como já acontecia; em produção é o mesmo endereço).

### Onda 9 — Liga Dev, rodada 3: ligas privadas (PR #71)
- **Aba "Ligas privadas"** em `/league`:
  - criar uma liga (nome de 3 a 32 caracteres) e receber o código de convite;
  - entrar com o código, vendo antes o nome, o tamanho e o dono;
  - cada liga mostra o código, com botões para copiar o código e o link de convite (`/league?join=CÓDIGO`, que abre a aba já com a prévia; entrar ainda pede um clique);
  - placar com duas visões: **esta rodada** (parciais) e **geral** (rodadas fechadas desde a criação da liga, com quantas cada um jogou); empates dividem a posição.
- **Regras** (`league.ts`): até 50 jogadores por liga, 10 ligas por jogador, 3 como dono. A liga só ranqueia as escalações que todos já jogam; não tem escalação nem BITS próprios.
- **Dono** (coroa na tabela): remove membros e troca o código, com confirmação em dois cliques. Se ele sai, a liga passa para o membro mais antigo; o último a sair apaga a liga.
- **Notificações:** o dono fica sabendo quando alguém entra, e o removido é avisado (ícone novo no sino).
- **Tabelas** (migração `20261104000000_dev_league_groups`, aditiva): `LeagueGroup` (nome, código único, dono, rodada inicial) e `LeagueGroupMember`.
- **API:**
  - `GET/POST /api/league/groups`: as suas ligas com os pontos de cada membro, ou criar uma;
  - `GET/POST /api/league/groups/join`: prévia por código, ou entrar;
  - `POST /api/league/groups/[id]`: sair, remover ou trocar o código.

  Consultar e entrar por código têm limite de 20 por minuto, para ninguém adivinhar códigos.
- **Concorrência:** entrar trava o jogador e depois a linha da liga, então os tetos de membros e de ligas por jogador valem com pedidos em rajada (cenário novo no `test:concurrency`). Nada trava um jogador segurando a liga; as notificações saem depois do commit.
- **Wiki:** um item novo na seção da Liga Dev, lido das constantes.
- **Testado no dev:**
  - criar, entrar (pelo serviço, com o código em minúsculas e com hífen), código inválido e repetido;
  - placar geral conferido à mão (866 + 449 = 1315 em 2 rodadas contra 875 em 1);
  - troca de código (o link antigo responde "nenhuma liga tem esse código");
  - remoção pela tela e as duas notificações;
  - dono saindo (a liga passa para a conta 1) e o último saindo (a liga some);
  - celular (375 px, sem rolagem lateral).

### Onda 9 — Liga Dev, rodada 2: a página (PR #70)
- **Página `/league`** ("Liga Dev" no menu, logo depois de Rankings), protegida por login.
- **Aba "Escalação"**, para a rodada que começa na próxima segunda:
  - o mercado inteiro, com busca por nome ou login, ordenação por forma, preço ou nome e o filtro "só cartas que eu tenho";
  - cada dev mostra raridade, linguagem, forma (pontos por semana), preço e o bônus de ter a carta (+10%, ou +20% Shiny);
  - cinco vagas, a coroa do capitão (×2) e a barra do orçamento (fica vermelha e mostra quanto passou);
  - salvar recusa com o motivo; você não aparece como opção (não dá para escalar a si mesmo);
  - quem não mexer vê a escalação atual, que se repete;
  - o prazo aparece no fuso de quem joga (a meia-noite UTC de segunda).
- **Aba "Rodada atual"**:
  - a sua escalação com os pontos de cada dev e os números por trás (commits, PRs, revisões, issues, dias ativos), já com capitão e bônus;
  - total, posição entre todos, ranking "Entre amigos" e o top 10.

  O resultado da sua última rodada fechada aparece no topo.
- **API**: o estado da Liga ganhou a sua posição, o ranking entre amigos e a última rodada fechada.
- **Wiki**: seção nova "Liga Dev" (14; o glossário virou a 15) com rodadas, mercado, pontuação, capitão e coleção, prêmios e dados, todos lidos das constantes de `league.ts`.
- **De passagem**: os links do cabeçalho não quebram mais em duas linhas (com 9 links, "Liga Dev" quebrava em 1280 px).
- **Testado no dev**:
  - mercado de 847 devs (API em ~1,3 s, 205 KB);
  - escalação montada pela busca, capitão trocado e escalação salva;
  - aba da rodada com parciais reais;
  - celular (um estouro de largura corrigido antes do PR), link no menu e wiki. Nenhum erro no console.

### Onda 9 — Liga Dev, rodada 1: dados e pontuação (PR #69)
- **Ainda sem tela**: esta rodada monta tudo o que a página vai usar. O plano e as decisões estão em [`docs/liga-cartola.md`](docs/liga-cartola.md).
- **Regras** (`src/lib/league.ts`, testadas com os exemplos do plano):
  - rodada de segunda a segunda (UTC);
  - pontuação com tetos semanais; a atividade privada conta só em dias ativos;
  - preço pela forma das 3 semanas anteriores (C$ 2 a 20, orçamento C$ 50);
  - 5 devs diferentes do mercado, um capitão (×2), sem escalar a si mesmo;
  - +10% por ter a carta (+20% se for Shiny);
  - 50 BITS de participação mais a tabela do Sprint semanal para o top 10, com empates dividindo a posição.
- **Tabelas** (migração `20261103000000_dev_league`, aditiva): `LeagueRound`, `LeaguePrice` (preço 0 = conta apagada, fora do mercado), `LeagueDevScore` (pontos e números brutos por dev e rodada) e `LeagueLineup`.
- **GitHub** (`leagueGithub.ts`): `contributionsCollection` de 10 devs por consulta. Uma conta apagada derruba só a si mesma (refaz um a um); limite de cota ou erro de rede ficam para a próxima execução.
- **Ciclo** (`leagueService.ts`):
  - os preços da rodada R saem quando a R-1 começa;
  - a escalação da R é editável durante toda a R-1;
  - quem não mexeu repete a anterior;
  - as parciais são atualizadas uma vez por dia;
  - 6 h depois do fim, a rodada fecha com os pontos finais, ranqueia e paga uma vez (a linha da rodada fica travada, como nos Sprints).
- **Cron:** passo novo `maintainLeague`, com até 90 s, antes do reabastecimento do sorteio, que fica com o resto dos 270 s. A ordem é fechar, depois as parciais (poucos devs), depois os preços (muitos, e continuam no dia seguinte se faltar tempo). No dev, o mercado inteiro (843 devs) levou cerca de 3 min; em produção ele fica completo no segundo dia, e a API avisa quando ainda está incompleto.
- **API:** `GET /api/league` (mercado da próxima rodada com preço e forma, as suas escalações com as parciais de cada dev, o top 10 da rodada) e `POST /api/league/lineup` (cartas e capitão; recusa com o motivo).
- **Achado na simulação:** com pouco tempo, os preços gastavam o orçamento inteiro e as parciais nunca andavam; por isso a ordem ficou parciais antes de preços.
- **Testado no dev**, simulando setembro de 2025 com dados reais do GitHub:
  - mercado precificado (500 devs parados a C$ 2, mitchellh e alexcrichton a C$ 20, 6 contas apagadas fora);
  - escalações salvas e orçamento recusado;
  - parciais conferidas à mão (220 = 32×2 + 135 + 15 + 0 + 6);
  - fechamento pagando 1050 e 650 BITS;
  - escalações repetidas na rodada seguinte.

  Concorrência: 4 fechamentos ao mesmo tempo pagam uma vez só.

### Onda 9 — trocas de cartas (PR #67)
- **Propor uma troca** pela comparação de coleções em Amigos: o botão "Propor troca" transforma as duas listas ("Você ainda não tem" e "Só você tem") em seleção (até 3 de cada lado, com contador). Cartas que não podem mudar de dono (Signature, time ativo) aparecem travadas; o rodapé mostra quantas cartas cada um dá e as duas taxas.
- **Painel "Trocas"** na página de Amigos (`#trades`): propostas recebidas (aceitar / recusar), enviadas (cancelar), quantas trocas você já fez hoje e as últimas 10 encerradas (feita, recusada, cancelada, expirou). Notificação no sino para a proposta e para a resposta.
- **Regras** (`src/lib/trades.ts`, testadas; na wiki, seção da Forja): até 3 cartas de cada lado e pelo menos 1 de cada (dar sem receber é presente), cada lado paga a taxa de presente das cartas que entrega, os dois a partir do nível 5, 3 trocas por dia, 5 propostas abertas, expira em 72 horas. Vale tudo o que vale para presentes: Signature, time ativo e desafio em aberto bloqueados; Shiny e stamina vão junto; treino e lealdade zeram.
- **Nada fica reservado** enquanto a proposta espera. No aceite, uma transação com as travas dos dois jogadores confere tudo de novo (as cartas ainda estão com cada um, ninguém já tem o que vai receber, limites, níveis, os BITS das duas taxas) e só então move as cartas. A troca é marcada como feita dentro da mesma transação: dois aceites ao mesmo tempo não rodam duas vezes.
- **Código:** a parte comum com os presentes saiu para `src/lib/cardTransfer.ts` (travar os jogadores sempre na mesma ordem, cartas presas em desafio, mover a carta). Tabela nova `CardTrade` (migração `20261102000000_card_trades`, aditiva, conferida com `prisma migrate diff` contra o dev). O feed de amigos também ignora cartas recebidas em troca.
- **Concorrência** (2 cenários novos, 9 no total, todos passam): 6 aceites da mesma proposta → 1 passa, as cartas trocam uma vez e cada lado paga uma vez; aceitar uma troca enquanto quem propôs presenteia a mesma carta a outro amigo → só um dos dois acontece, nenhuma carta duplica.
- Testado no dev: proposta pela comparação (cartas travadas, contadores, taxas), proposta recebida aceita pelo painel (as cartas trocaram de dono, taxa dos dois lados, notificações), cancelamento e a wiki.

### Onda 9 — presentes de cartas (PR #66)
- **Presentear uma carta a um amigo** pelo detalhe da carta na Coleção (painel "Presentear um amigo", como o de treino) ou pelo "Só você tem" da comparação de coleções em Amigos (botão de presente em cada carta, com o amigo já escolhido). O painel mostra a taxa, quantos presentes ainda dá para mandar hoje e quais amigos podem receber (quem já tem o dev ou já recebeu o máximo do dia aparece desabilitado); a confirmação diz o que fica para trás (treino e lealdade, quando há).
- **Regras** (`src/lib/gifts.ts`, testadas; números e regras na wiki, seção da Forja): só entre amigos, a partir do nível 5, 3 enviados e 3 recebidos por dia, taxa por raridade paga por quem dá (sai do jogo). A Signature, as cartas do time ativo (o time salvo do Ranked) e as de um desafio em aberto não podem ser presenteadas. A carta sai de quem dá; vão junto o Shiny e a stamina; treino, lealdade, estatísticas e vitrine zeram.
- **Transferência segura** (`giftService.ts`): uma transação com as travas dos **dois** jogadores, sempre na mesma ordem (dois amigos presenteando um ao outro ao mesmo tempo não travam). Tudo é conferido de novo dentro dela; a taxa sai pelo histórico de BITS (motivo novo "Presente de carta").
- **Tabela nova `CardGift`** (migração `20261101000000_card_gifts`, aditiva, escrita à mão e conferida com `prisma migrate diff` contra o dev): guarda cada presente, para os limites do dia e para o feed de amigos não mostrar o presente como carta tirada de pack.
- **Notificação** para quem recebe (sino com ícone de presente, "Você ganhou um presente!"). A frase vai em inglês, como as outras notificações gravadas no banco.
- **Concorrência** (`npm run test:concurrency`, 2 cenários novos): 6 presentes da mesma carta ao mesmo tempo para 2 amigos → 1 passa, a carta existe uma vez e a taxa é paga uma vez; dois amigos mandando 4 cartas cada um para o outro ao mesmo tempo → 3 de cada passam (limite), nenhuma carta some ou duplica, sem deadlock. Os 7 cenários passam.
- Testado no dev: presente pela Coleção (a carta sumiu de quem deu e chegou ao amigo com treino e lealdade zerados, taxa no histórico, notificação), carta do time ativo bloqueada com o motivo, presente pela comparação em Amigos e a wiki.

### Onda 9 — replay e animações de batalha (PR #65)
- **Replay de qualquer batalha 3v3** em `/replay/<id>`, página pública (sem login, como `/u/<jogador>`): os dois times, o vencedor, a liga e a data, o botão "Assistir ao replay" e os botões de compartilhar. O link tem prévia própria (os dois times lado a lado e o vencedor). Reaproveita o log que toda batalha já grava; não precisou de migração. As 208 batalhas do sistema antigo 1v1 (no dev) não têm log e não ganham replay (a página responde 404 e não aparece botão).
- **Onde aparece:** "Compartilhar o replay" no resultado de toda batalha (liga, Ranked, Torre e desafio aceito), "Assistir" em cada batalha do histórico da Arena e "Assistir ao replay" nas batalhas recentes do perfil.
- **De que lado:** quem jogou assiste da própria cadeira (o defensor de um desafio vê o próprio time embaixo, como já acontecia ao aceitar); quem não jogou assiste do lado do desafiante, com os nomes dos dois no topo e "Fulano venceu!" no fim. Rever não paga nada nem repete toasts; o resultado de quem assiste mostra só o resumo da batalha.
- **"Assistir de novo"** no fim de todo replay, inclusive logo depois de lutar.
- **Animações** (3.5): pausa no impacto (mais longa no crítico), tremida da tela fraca no golpe normal e forte no crítico, o card atingido pisca, o KO se desfaz em estilhaços da cor da raridade e a barra de HP tem rastro (a parte perdida fica clara e drena depois). Quem pede menos movimento no sistema (`prefers-reduced-motion`) não recebe tremidas nem estilhaços.
- **Código:** o replay saiu do `BattleClient` (de ~1.500 para ~600 linhas) para `src/components/BattleReplay.tsx`; tipos, validação do log, troca de lado e placar em `src/lib/battleReplay.ts` (testados), leitura do banco em `battleReplayService.ts`.
- **Achado de passagem:** o placar das batalhas recentes do perfil saía sempre 0–0 (procurava um formato de log antigo); agora conta os nocautes. O perfil também parou de mandar o log inteiro de 10 batalhas na resposta.
- Testado no dev: replay de batalha entre jogadores (lado e nomes certos, Derrota para quem perdeu), de batalha de outro jogador (modo espectador), sem login, 404 em batalha antiga, prévia do link, compartilhar no resultado de uma batalha nova, histórico, perfil e celular.
- As frases do log de batalha ficaram em inglês até a PR #76, que as traduziu.

### Onda 8 — lint zerado (PR #64)
- **De 98 erros e 56 avisos para 0 e 0.** Os 93 `any` viraram tipos de verdade: a rota do perfil e o `battleService` usam os tipos do Prisma; a Arena, o perfil, a coleção, a forja e a página de amigos ganharam tipos para o que a API devolve (resultado e resumo da batalha, histórico, cartas do perfil, busca da forja, amigos). Colunas JSON usam `asJson` / `asArray` (`userLock.ts`) e tipos exportados (`StoredNotification`, `SavedMilestone`, `LifetimeStats`, `SerializablePack`).
- **Hooks do React:** o número de dano flutuante sorteia a posição uma vez só (antes, a cada render); o "há 5 min" do sino usa um relógio em estado que anda a cada minuto. O sequenciador do replay e o polling do sino ficam com o aviso desligado e o motivo escrito (são máquinas de tempo de propósito). O `useGameText` agora é estável entre renders, o que deixou pôr as dependências certas nos efeitos sem repetir o som de vitória.
- **Perfil:** a consulta do perfil pedia a linha inteira do usuário; agora pede só as colunas que usa (regra de ouro 6). Com as dependências certas, o perfil busca de novo só quando o nome ou a sessão mudam.
- **Achado de passagem:** a lista de amigos não mandava o avatar (a página sempre mostrava a letra); agora manda. Desafios entre amigos não carregam mais a linha inteira dos dois jogadores.
- Código morto removido (ícones e constantes não usados na Arena e na coleção, `getGridSize` do minigame, prop de oponentes recentes sempre vazia). O aviso de `<img>` foi desligado no `eslint.config.mjs`: as imagens são avatares do GitHub já pedidos no tamanho certo ou uploads em data URL, e o `next/image` só os mandaria para o otimizador pago da Vercel.
- **CI:** o orçamento de lint saiu; o passo agora é `npm run lint`, que reprova com qualquer erro.
- Testado no dev: perfil (sem busca repetida), batalha rápida até o resumo, amigos, detalhes da carta na coleção, busca na forja e o sino.

### Onda 9 — carta viva (PR #63)
- **As cartas acompanham o dev de verdade** (`src/lib/livingCards.ts`, `livingCardService.ts`): a cada 7 dias uma carta é atualizada pelo perfil do GitHub: status (fórmula atual), nome, avatar, bio e o retrato que dá o título da carta. Wiki explica, com o número da constante.
- **Rodízio sem cron novo, no padrão do GitPacks 🅶:** uma vaga global a cada 5 minutos (reaproveita a tabela do limite de requisições, sem migração), disparada depois da resposta da chamada de saldo que toda página faz (`after()` em `/api/user/currency`); 3 cartas por vaga, sempre as atualizadas há mais tempo (`FOR UPDATE SKIP LOCKED`, então duas instâncias nunca pegam a mesma). O cron diário atualiza mais 30, para andar mesmo sem tráfego. Cada instância só tenta a vaga uma vez por minuto.
- **Raridade e linguagem nunca mudam no rodízio** (coleções, sets, ranking de colecionador e tipo de batalha dependem delas). Os status são recalculados para a raridade da própria carta; o teste garante que, na mesma raridade, dá exatamente o mesmo número de um sorteio novo.
  - **Dev que mudou de faixa** (a carta é Common, mas o perfil hoje é Epic) **mantém os status**: recalcular com o multiplicador de Common e números de Epic faria uma Common fortíssima e quebraria "Legendary vence Common". Só nome, avatar e retrato são atualizados.
  - **Achado:** tirar de novo num pack um dev que já tem carta já reescrevia a carta inteira, inclusive raridade e linguagem (`upsertCard`). Isso continua, de propósito: a carta entregue precisa ter a raridade que o pack sorteou.
- **Conta apagada ou renomeada** (o GitHub responde 404): a carta fica como está e vai para o fim da fila. No dev, as 5 cartas mais antigas eram desses casos (por isso nunca tinham retrato). **GitHub sem cota:** a carta volta para o lugar dela na fila.
- Testado no dev: 12 Legendaries conhecidas atualizadas, 2 mudaram um ponto (`hiteshchoudhary` 72/139/737 → 72/140/738); as contas que não existem mais foram para o fim da fila.

### Onda 9 — feed de amigos (PR #62)
- **"Atividade dos amigos"** na página de Amigos: o que os amigos aceitos fizeram nos últimos 14 dias, do mais novo para o mais antigo (até 40 eventos), com avatar, link para o perfil, link para a página pública da carta e "há 3 horas" no idioma do jogador.
- **Sem tabela nova e sem escrita no banco:** o feed é montado na hora (`src/lib/activityFeedService.ts`, rota `GET /api/feed`) a partir do que já tem data e estrutura. Por isso já nasce com o histórico das últimas duas semanas:
  - **cartas tiradas** (`UserCard.createdAt`): Epic ou Legendary, ou Shiny de Rare para cima (Shiny Common/Uncommon sai em ~5% das cartas e viraria ruído). A Signature não conta (é presente por conectar o GitHub);
  - **conquistas** desbloqueadas, com nome e nível (Bronze/Prata/Ouro) traduzidos;
  - **pódio de Sprint** (1º a 3º), com o nome do Sprint e do tema traduzidos;
  - **Torre conquistada** (último andar da semana).
- Marcos de nível e promoções de elo ficaram de fora: só existem como texto livre em inglês no histórico de BITS. Entram se um dia houver uma tabela de eventos.
- Regras puras com teste (`src/lib/activityFeed.ts`). Testado no navegador com dados temporários de cada tipo na conta de teste 1 (removidos depois), nos dois idiomas.

### Onda 8 — testes de concorrência, rodada 4 (PR #61)
- **`scripts/concurrency-test.ts`** (`npm run test:concurrency`): dispara rajadas de requisições paralelas nas rotas de verdade do servidor de dev, logado como jogadores descartáveis criados no banco de dev (cookie de sessão gerado com o `NEXTAUTH_SECRET`; BITS iniciais entram pelo histórico). Apaga tudo no fim, inclusive os `RecentPull` que não têm chave estrangeira. Recusa rodar se o `DATABASE_URL` não for a branch dev ou se o servidor não for localhost.
- **Cenários e o que confere:**
  - compra: 10 compras com BITS para 3 → exatamente 3 passam, 3 packs no inventário, saldo e histórico batem;
  - abertura: 5 aberturas do único pack → 1 abre, as outras dizem "pack não está no inventário", toda carta sorteada está na coleção (se o GitHub falhar, o pack precisa ter voltado);
  - daily: 8 resgates → 1 paga, sequência sobe 1 dia;
  - criação de desafio: 5 desafios com as mesmas cartas → 1 criado, aposta cobrada uma vez;
  - aceite de desafio aberto: 2 jogadores × 3 aceites → 1 vence, batalha concluída uma vez, apostas somam zero, quem perdeu a corrida não paga nada;
  - em todos: histórico de BITS = saldo e nenhum erro 500.
- **Tudo passou de primeira**: as travas das ondas anteriores seguram. Rodado 3 vezes seguidas sem falha.
- **Ajuste de UX encontrado pelo teste:** quem perde a corrida num desafio aberto recebia, conforme o momento, "Battle is no longer pending", "You are not the defender" ou "Someone else accepted this challenge first". Agora é sempre a última (`takenByAnother` em `challengeService.ts`).

### Onda 8 — headers de segurança, CSP e imagens, rodada 3 (PR #60)
- **Headers em todas as respostas** (`src/lib/securityHeaders.ts`, ligado no `next.config.ts`): `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (o jogo não pode ser embutido em outro site), `Referrer-Policy`, `Permissions-Policy` (sem câmera, microfone, localização, pagamento; a inclinação holográfica continua liberada), `Cross-Origin-Opener-Policy`, HSTS de 2 anos (fora do dev) e sem o `X-Powered-By`.
- **CSP em modo report-only:** não bloqueia nada; o navegador manda o que bloquearia para `/api/csp-report`, que grava uma linha `[CSP] <diretiva> blocked <url> on <página>` no log (limite de 30 por minuto por IP, corpo até 16 KB). Imagens só do próprio site, `data:`, avatares do GitHub e fotos do Google (conferido no banco: são os únicos hosts em uso); formulários só para o site, GitHub e Google (login); nada de `<object>` nem framing. Ainda precisa de `'unsafe-inline'` em scripts e estilos (Next.js e os estilos inline do jogo); tirar exige nonce por requisição.
  - Só `report-uri`, sem `report-to`: com os dois, o Chrome usa a Reporting API, que segura os relatórios por até um minuto, e o navegador do app nem entregava.
  - Testado com o build de produção local: 11 telas sem nenhuma violação; uma imagem de outro host gerou a linha no log.
- **Avatares no tamanho certo** (`sizedAvatar`, `src/lib/avatarUrl.ts`): as miniaturas pedem ao próprio GitHub o dobro do tamanho mostrado (`?s=88` para 44px) em vez do avatar padrão de 460px. No montador de time são dezenas de avatares por tela. Aplicado na Arena, Torre, Forja, perfil, comparar coleção, Sprints e montador. **Sem `next/image` de propósito:** a otimização da Vercel cobra por imagem de origem, e os packs sorteiam entre milhões de devs.

### Onda 8 — zod e erros da API traduzidos, rodada 2 (PR #59)
- **zod em todas as rotas que recebem corpo** (as 23 rotas; ao todo 40 rotas passaram pelo novo tratamento de erro, e só o cron ficou de fora, por não ser do jogador). `readBody(req, schema)` (`src/lib/apiResponse.ts`) lê e valida; corpo ausente ou que não é JSON vira 400, em vez do 500 que várias rotas davam ao quebrar no `req.json()`. Textos e listas têm tamanho máximo (ids até 100, e-mail até 254, senha até 200, até 1000 ids no changelog). Os schemas aceitam exatamente o que as telas mandam hoje (conferido em cada `fetch`).
- **Erros no idioma do jogador:** toda resposta de erro é `{ error, code }`. O `error` já vem traduzido pelo cookie de idioma (as telas mostram como antes, sem mudança nos clientes) e o `code` é a chave estável em `messages/<idioma>/apiErrors.json` (142 chaves, por área: `common`, `store`, `battle`, `challenge`, `friends`…). Inclui o 429 do limite de requisições, as mensagens de imagem do perfil e a recompensa diária.
- **`UserFacingError` recebe a chave**, não o texto (`new UserFacingError('forge.alreadyOwned')`); as chaves são tipadas, então chave errada quebra o `tsc`. O `routeError` do fim de cada rota traduz esses erros e registra o resto. A parte pura (`parseBody`) tem teste próprio. Guia em `docs/i18n.md` ("API errors").
- **Mudanças pequenas de comportamento:** erros internos não vazam mais o `err.message` (o "Failed to respond to challenge: …" do desafio); as corridas de aceitar o mesmo desafio agora dizem "Battle is no longer pending" em vez do erro genérico; "Insufficient BITS" da recuperação de carta virou o "Not enough BITS" comum; números nas mensagens seguem o idioma (1.000 em PT). Desafio direto sem destinatário dá 404 em vez de 500.
- Feito por 3 agentes em paralelo (batalha; economia; social e conta), com a infra e 5 rotas de referência antes.

### Onda 7 — PT-BR, parte 3: dados do jogo e wiki (PR #57)
- **Como funciona** (`src/i18n/gameText.ts`): os catálogos continuam em inglês em `src/lib` (servidor, testes e banco usam esse texto) e são traduzidos **onde aparecem**, pelo id do item (`packs.<id>.name`, `achievements.<id>.name`, `leagues.<MODO>.rules`…), com o inglês do código como reserva. Números vêm das constantes como `{variáveis}`, então a wiki e as cartas continuam seguindo `src/lib` (regra de ouro 7). Regras no `docs/i18n.md`.
- **Feito em duas fases, por 10 agentes:** primeiro os catálogos (4 namespaces novos: `gamePacks`, `gameAchievements`, `gameBattle`, `game`; ~440 chaves, cada um conferido por script contra o texto do código), depois as telas (cada agente com arquivos exclusivos) e a wiki inteira (~190 chaves).
- **Traduzido:** nomes, descrições e filtros dos packs (inclusive os de evento, "Pack da Semana Web"); missões (reconstruídas pelo tipo e alvo, porque a descrição fica gravada em inglês); conquistas, níveis, marcos de lealdade, títulos e molduras; regras das ligas, passivas (texto longo e curto da carta), elos, Torre, Sprints (com a legenda "1º 200 · 2º 120…"); títulos e motivos das cartas (também no PNG e nas prévias para redes sociais); primeiros passos, guia de BITS e motivos do histórico; o aviso de conquista desbloqueada (`useNotifyAchievements`); e a wiki inteira.
- **Mudanças no inglês, de propósito:** a liga Legendary aparece como "LEGENDARY ONLY" (o nome oficial) no resultado; cosméticos e tiers de lealdade com inicial maiúscula; a recompensa de nível "JavaScript Coven" passa a mostrar o nome da loja, "The JavaScript Coven". Na wiki, alguns números que estavam escritos no texto agora vêm das constantes (desafio em 24 h, PHP em 1 HP, andar do mini-chefe).
- **Ainda em inglês** (backlog 2.5): o que está gravado no banco (notificações, histórico de BITS, fragmentos, log das batalhas), mensagens de erro das APIs, e as raridades (decisão pendente).

### Onda 7 — PT-BR, parte 2 (PR #56)
- **Traduzido (~520 textos), por 5 agentes em paralelo seguindo `docs/i18n.md`:** montador de time (namespace novo `teamBuilder`), Arena com replay, resultado, desafios, apostas e revanche, Torre; perfil, editar perfil, conectar GitHub e convites; ranking (abas, temporada, Sprints) e amigos com comparar coleção; início, login, pack de visitante, perfil e carta públicos (com as imagens de prévia), desafio por link e histórico de BITS. Agora **toda a interface tem português**; o que ainda aparece em inglês vem dos dados do jogo (parte 3).
- Datas seguem o idioma (histórico de BITS, desafios, conquistas). A data de expiração do desafio passou de `toUTCString` para um formato legível nos dois idiomas, com "UTC" no fim.
- Revisão: 6 botões só com ícone ganharam rótulo (fechar tabela de tipos e remover filtro no montador, câmera e compartilhar no perfil, aceitar/recusar/cancelar pedido de amizade); "Só seu amigo tem" virou "Você ainda não tem" (sem gênero). O lint caiu para 98 erros (o perfil perdeu 3 antigos) e o orçamento acompanhou.

### Onda 7 — PT-BR, parte 1 (PR #55)
- **Infra** (`src/i18n`): next-intl 4.14.7 sem prefixo na URL. O idioma vem do cookie `NEXT_LOCALE` ou, no primeiro acesso, do `Accept-Language` do navegador. Mensagens em `messages/<idioma>/<área>.json`, um arquivo por área (15 namespaces, os da parte 2 e 3 já criados vazios), importadas estaticamente.
  - **As chaves são tipadas a partir do inglês** (`global.d.ts`): chave errada quebra o `tsc`. O português precisa ter as mesmas chaves, e o `messages.test.ts` confere chaves, campos `{variáveis}` e textos vazios nos dois idiomas.
- **Seletor de idioma** ("EN"/"PT") no topo, no menu do celular e para visitantes.
- **Traduzido nesta parte (~460 textos):** topo, barra de abas e painel de BITS; som; loja (calendário, chances, compra, categorias, missões); inventário, abertura de packs e o minigame; coleção (tabela, carta, lealdade, treino, coleções por linguagem, títulos e molduras); Forja; boas-vindas, primeiros passos, apelido, level up; notificações e novidades; a carta e os botões de compartilhar. Números seguem o idioma (1.000 em PT).
- **Topo em telas médias:** o topo já vazava em 1280px antes desta rodada (1462px de conteúdo em 1265). Agora o menu completo aparece a partir de 1280px, com links mais juntos e sem os textos "Novidades"/nome de usuário abaixo de 1536px; abaixo de 1280px valem a barra de abas e o menu "Mais".
- **Ainda em inglês** (partes 2 e 3): as outras telas e os textos que vêm dos dados do jogo (nomes de packs, missões, conquistas, passos do "Primeiros passos", raridades, mensagens das APIs).

### Infra (PR #25)
- Build seguro: os previews não tocam o banco; as migrações vão pela conexão direta, e só quando há alguma pendente.

### CI e backup (PR #35)
- **CI** (`.github/workflows/ci.yml`): em todo PR e push na `main`, roda `tsc`, lint, `npm test` e `next build`, sem banco.
- **Orçamento de lint** (`scripts/lint-budget.mjs`): reprova só se o número de erros passar do orçamento. Baixar o número sempre que cair. *(Aposentado na PR #64: com o lint zerado, o CI roda `npm run lint` puro.)*
- **Backup diário** 🅶 (`.github/workflows/backup.yml`): `pg_dump` da produção, gzip e criptografia com age antes de tocar o disco; artifact por 30 dias. Configuração e restauração em [`docs/backup.md`](docs/backup.md). *(Chave configurada em 02/11/2026; até lá o workflow falhava todo dia por falta dela.)*

---

## 📋 Backlog pendente

### Pontas soltas conhecidas (pequenas)
| Item | Prioridade | Esforço |
|---|---|---|
| Liga Diversity paga 120 sem teto de força (3 Legendaries de linguagens diferentes valem) — avaliar junto com a economia | 🟢 | P |
| Pedir ao suporte do GitHub a remoção das refs internas das PRs #1–#18 (ainda guardam o `dev.db` antigo) | 🟡 | P |
| Suíte de testes lenta (~90 s, simulador) — separar testes rápidos e lentos | 🟢 | P |

### 2.4 Economia e progressão (restante)
| Item | Esforço |
|---|---|
| ~~Níveis desbloqueiam algo além de packs~~ | ✅ títulos e molduras (PR #52) |

### 2.5 UX geral
| Item | Esforço |
|---|---|
| ~~Notificações: limitar e limpar a lista, que cresce sem fim~~ | ✅ PR #74 (até 50; lidas somem em 7 dias) |
| ~~**Português (PT-BR)** com next-intl~~ | ✅ PR #55, #56, #57 |
| ~~PT-BR do que ainda saía em inglês~~ | ✅ notificações, histórico de BITS e "Anonymous" (PR #74); log das batalhas e origem dos fragmentos (PR #76); erros das APIs (PR #59). Só o "Rewards claimed" de `/api/rewards/claim` segue em inglês, e não aparece na tela |

### 2.6 Áudio (restante)
| Item | Esforço |
|---|---|
| ~~Slider de volume~~ | ✅ PR #54 (botão de som no topo) |
| ~~Sons próprios de Epic/Legendary~~ | ✅ PR #54 (sintetizados) · falta só a música curta de batalha | P |

### 2.7 Acessibilidade e mobile
| Item | Esforço |
|---|---|
| ~~Packs e cartas como botões, `aria-label`, foco preso e Esc nos modais~~ | ✅ PR #54 |
| ~~Contraste AA~~ | ✅ PR #54 |
| ~~Carta com tamanho responsivo~~ | ✅ não precisou: com 256px a carta cabe até em 320px; o que vazava eram abas e uma tabela (PR #53) |
| ~~Barra de abas inferior no celular~~ | ✅ PR #53 |
| ~~PWA (instalar na tela inicial)~~ | ✅ PR #53 (manifest e ícones; sem service worker) |

### 2.8 Engenharia
| Item | Esforço |
|---|---|
| ~~Testes de concorrência (compra, abertura, daily, desafio) contra a branch dev~~ | ✅ PR #61 (`npm run test:concurrency`) |
| Mover JSON (inventário, notificações, fragmentos) para tabelas próprias | G |
| ~~Índices restantes~~ | ✅ PR #58 |
| ~~`select` nas consultas quentes~~ | ✅ PR #58 (e a senha omitida por padrão) |
| ~~Validação com zod em todas as rotas~~ | ✅ PR #59 (e os erros traduzidos) |
| Sentry/logs estruturados + registrar os headers de limite do GitHub | P |
| ~~`next.config.ts`: otimização de imagens e headers de segurança (CSP)~~ | ✅ PR #60 (CSP em report-only; falta ligar) |
| ~~Reduzir os 98 erros de lint (quase todos `any`)~~ | ✅ PR #64 (0 erros e 0 avisos) |
| ~~Migrar `middleware.ts` para `proxy.ts`~~ | ✅ PR #58 |
| Atualizar Prisma 6 → 7/8 e next-auth v4 → Auth.js v5 (planejar) | M |

---

## 🟢 Fase 3 — Novas features

### 3.1 Competitivo
| Feature | Descrição | Esforço |
|---|---|---|
| ~~**Partidas de colocação**~~ | ✅ PR #77 (5 batalhas com K dobrado por temporada; `recompute-ratings` entende temporadas) | — |
| **Melhor de 3** | Os desafios já têm link, aposta e revanche (PR #46). Falta a série melhor de 3 | M |
| **Escolhas táticas na batalha** | Antes de cada confronto, trocar a carta ou escolher uma postura (Agressivo / Defensivo / Habilidade) | G |

### 3.2 Modos de jogo
| Feature | Descrição | Esforço |
|---|---|---|
| ~~**Liga pessoal estilo Cartola**~~ | ✅ PR #69, #70, #71, #72 (Liga Dev com mercado, escalação, rankings, ligas privadas e o convite na Loja). Falta: histórico de pontos por dev e a escalação a partir da Coleção | — |
| ~~**Eventos semanais**~~ | ✅ PR #50 (pack do evento e Dev da Semana). Rate-up: não, por decisão do dono (02/11) | — |
| ~~**Sprints 🅶**~~ | ✅ PR #49 (diário por linguagem, semanal por família). Tema de org (Big Tech) só quando houver mais cartas de membros de orgs | — |

### 3.3 Cartas e coleção
| Feature | Descrição | Esforço |
|---|---|---|
| ~~**Treinar cartas**~~ | ✅ PR #51 | — |
| ~~**Coleções/sets**~~ | ✅ PR #52 (por linguagem, uma vaga por raridade) | — |
| **Wishlist ativa** | Itens da wishlist com chance levemente maior (cuidado com a regra de ouro 1: seria um viés explícito e anunciado) | P |
| ~~**Carta "viva"**~~ | ✅ PR #63 (rodízio a cada 5 min + cron; raridade e linguagem fixas) | — |

### 3.4 Social
| Feature | Descrição | Esforço |
|---|---|---|
| ~~Presentear cartas~~ | ✅ PR #66 (entre amigos, com taxa em BITS e limite diário) | — |
| ~~Trocas entre jogadores~~ | ✅ PR #67 (proposta pela comparação de coleções, aceite na página de Amigos) | — |
| ~~Feed de atividade de amigos~~ | ✅ PR #62 (cartas, conquistas, Sprints, Torre) | — |

### 3.5 Visual de batalha
| Feature | Descrição | Esforço |
|---|---|---|
| ~~Animações de combate~~ | ✅ PR #65 (pausa no impacto, tremida mais forte no crítico, KO em estilhaços, HP com rastro) | — |
| ~~Replay de batalha~~ | ✅ PR #65 (`/replay/<id>`, público, com prévia; no resultado, histórico e perfil) | — |

---

## 🟢 Fase 4 — Monetização (só depois da Fase 3 e do histórico de BITS)

> **Atenção legal (confirmar com advogado antes):**
> - Lei 15.211/2025 (ECA Digital) proíbe loot boxes em jogos voltados ou acessíveis a menores → vender **packs aleatórios por dinheiro real** exige verificação de idade, ou simplesmente não fazer.
> - CDC: transparência de odds e preço, e direito de arrependimento de 7 dias.
> - Sem saque/troca por dinheiro, para não cair na regulação de apostas (Lei 14.790/2023).
> - As cartas usam nome e foto de pessoas reais: monetizar isso tem risco de direito de imagem e LGPD. Oferecer opt-out/remoção para os devs.

| Item | Esforço |
|---|---|
| ~~Pré-requisito: histórico de transações de BITS~~ ✅ (PR #43) | — |
| Pix (Mercado Pago / Pagar.me) ou Stripe, com webhook idempotente | M |
| Vender cosméticos, passe de temporada premium e itens diretos — não packs aleatórios | M |
| Passe de temporada (trilha grátis + premium), junto com o sistema de elos | G |
| ~~Página para devs pedirem a remoção da própria carta~~ | ✅ PR #78 (`/remove-my-card`) |

---

## Lista original de ideias → status

| Ideia | Status |
|---|---|
| Revelação uma carta por vez (Pokémon/MTG) | ✅ pack físico (2.1) e rasgável (PR #31) |
| Verificar se a API está funcionando / mesmos devs | ✅ sorteio uniforme (1.1) |
| O que fazer quando o usuário não tem fragmentos (Keslley) | ✅ fragmento coringa (PR #41) |
| Sistema de elos | ✅ elos, Ranked e temporadas (PR #44, #45) |
| Sincronizar BITS | ✅ |
| Métodos de pagamento | pendente (Fase 4) |
| Treinar as cartas | ✅ treino com BITS + fragmentos (PR #51) |
| Melhorar os desafios | ✅ bugs, só amigos, link, aposta, revanche, cancelar (PR #46); melhor de 3 no backlog |
| Arrumar o ranking | ✅ |
| Efeitos sonoros | ✅ booster, batalha e sons próprios de Epic/Legendary (PR #54); falta só a música curta de batalha (2.6) |
| Modo torre (Mortal Kombat) | ✅ Torre semanal (PR #47) |
| Melhorar as missões | ✅ diárias, semanais, de dev pelo GitHub e troca diária |
| Ligas pessoais tipo Cartola | ✅ Liga Dev (PR #69–#72); acabamentos no backlog (3.2) |
| Áudio da batalha só inicia após clicar no som | ✅ |
| Melhorar os achievements | ✅ |
| "Tap to reveal" em cima dos status | ✅ |