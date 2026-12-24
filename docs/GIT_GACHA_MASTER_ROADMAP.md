# Git Gacha: Master Roadmap

> **Gerado** de [`planning/roadmap.json`](planning/roadmap.json) por `npm run roadmap`. Não edite este arquivo. Atualizado em 2026-12-23.
> O histórico das PRs #1 a #78, as regras de ouro e o ambiente continuam no [`ROADMAP.md`](../ROADMAP.md) da raiz.

**Tamanho:** P = 1 rodada (1 PR) · M = 2 a 4 rodadas · G = 5 ou mais rodadas. **Prioridade:** P0 Crítica · P1 Essencial · P2 Alto impacto · P3 Complementar · P4 Experimental · ICEBOX Ideia preservada.

## Visão geral

| Fase | Nome | Objetivo | Estado | Tarefas | Feitas |
| --- | --- | --- | --- | ---: | ---: |
| F0 | Auditoria | Saber o que existe, o que funciona e se alguém joga. | DONE | 1 | 1 |
| F1 | Integridade e confiança | Nada que tenha prazo, risco de plataforma ou número enganoso continua aberto. | READY | 7 | 4 |
| F2 | Primeira sessão sem quebras | Um desconhecido vai da página inicial ao fim da primeira batalha no celular sem travar, sem perder o time e sem apanhar. | READY | 11 | 2 |
| F3 | Porta de entrada: a sua carta | Digitar um @ e ver a própria carta em segundos, sem login, com uma história para contar. | PLANNED | 8 | 0 |
| F4 | Repo do Dia | Um motivo de verdade para voltar amanhã: um repositório real por dia, igual para todos, vencível com time emprestado. | PLANNED | 3 | 1 |
| F5 | Teste com pessoas e decisão | Descobrir se alguém volta antes de construir mais. | PLANNED | 2 | 0 |
| F6 | Batalha com decisão | Levar para as batalhas permanentes o que o Repo do Dia provar: rival visível, sinergias de stack, resultado explicado. | PLANNED | 6 | 0 |
| F7 | Cartas com história | A carta guarda quando foi tirada e quem a pessoa era naquele dia. | PLANNED | 4 | 0 |
| F8 | Consolidação e versão 1.0 | Produto coerente, acessível, testado e operável por uma pessoa. | PLANNED | 8 | 0 |
| F9 | Hackathon | Partida longa sem coleção: o Repo do Dia vira uma sequência de fases com escolhas. | RESEARCH | 1 | 0 |
| F10 | Comunidade e operação contínua | Calendário leve, social e apoio financeiro. | IDEA | 5 | 0 |
| F11 | Expansões e gaveta | Ideias boas demais para jogar fora e caras demais para agora. | IDEA | 7 | 0 |

```mermaid
flowchart LR
  F0[F0 Auditoria] --> F1[F1 Integridade] --> F2[F2 Primeira sessão] --> F4[F4 Repo do Dia]
  F1 --> F3[F3 Sua carta] --> F4 --> F5{F5 Portão: alguém volta?}
  F5 -- sim --> F6[F6 Batalha com decisão] --> F9[F9 Hackathon] --> F10[F10 Comunidade]
  F5 -- sim --> F7[F7 Cartas com história] --> F8[F8 Versão 1.0]
  F5 -- quase --> F4
  F5 -- não --> P[Parar de adicionar recursos]
```

**Caminho crítico:** `GG-PVE-001` → `GG-QA-001` → `GG-PVE-002` → `GG-GROWTH-004` → `GG-BATTLE-005` → `GG-SYNERGY-001` → `GG-RUN-001` → `GG-PVP-001`

## Próximas tarefas, em ordem

| # | ID | Tarefa | Prior. | Tam. | Prazo | Depende de | Quem |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 3 | [GG-INFRA-001](#gg-infra-001) | Avisar se o backup falhar e testar uma restauração | P0 | P | 2027-02-21 | — | dono + agente |
| 5 | [GG-ADMIN-001](#gg-admin-001) | Ser avisado quando algo quebra | P1 | P | Próximos 7 dias | — | agente |
| 10 | [GG-UI-003](#gg-ui-003) | Manter o time e a ordem | P1 | P | Próximos 7 dias | — | agente |
| 11 | [GG-QA-001](#gg-qa-001) | Playtest com 5 a 8 pessoas | P1 | P | Próximos 30 dias | GG-PVE-001, GG-UI-001, GG-UI-002, GG-UI-003 | dono |
| 12 | [GG-BATTLE-001](#gg-battle-001) | Primeiras batalhas vencíveis | P1 | P | Próximos 7 dias | — | agente |
| 13 | [GG-BATTLE-002](#gg-battle-002) | Stamina que não pune quem quer jogar mais | P1 | P | Próximos 7 dias | — | agente |
| 14 | [GG-GROWTH-001](#gg-growth-001) | O convite sobrevive ao cadastro | P1 | P | Próximos 7 dias | — | agente |
| 15 | [GG-UI-004](#gg-ui-004) | Página inicial que mostra o jogo, com prévia de link | P1 | P | Próximos 7 dias | — | agente |
| 16 | [GG-SEC-002](#gg-sec-002) | Conta: recuperação de acesso, exclusão e política de privacidade | P1 | M | Próximos 30 dias | — | agente |
| 17 | [GG-PACK-001](#gg-pack-001) | Packs e Forja que cumprem o que anunciam | P1 | P | Próximos 30 dias | — | agente |
| 18 | [GG-UI-005](#gg-ui-005) | Cortar o excesso do primeiro dia | P2 | M | Próximos 30 dias | — | agente |
| 19 | [GG-UI-006](#gg-ui-006) | Não estragar a surpresa | P2 | P | Próximos 30 dias | — | agente |
| 20 | [GG-BATTLE-003](#gg-battle-003) | Replay de 30 a 40 segundos | P2 | P | Próximos 30 dias | — | agente |
| 21 | [GG-CARD-001](#gg-card-001) | Identidade estável: id numérico do GitHub | P1 | P | Próximos 30 dias | — | agente |
| 22 | [GG-CARD-002](#gg-card-002) | Guardar retratos das cartas (CardSnapshot) | P1 | M | Próximos 30 dias | GG-CARD-001 | agente |
| 23 | [GG-INFRA-003](#gg-infra-003) | Cache nas páginas públicas e menos consultas de fundo | P1 | P | Próximos 30 dias | — | agente |
| 24 | [GG-GROWTH-002](#gg-growth-002) | Ver a própria carta sem login | P1 | M | Próximos 30 dias | GG-UI-004, GG-INFRA-003 | agente |
| 25 | [GG-CARD-003](#gg-card-003) | A carta conta por que a pessoa importa | P1 | M | Próximos 30 dias | — | agente |
| 26 | [GG-INFRA-002](#gg-infra-002) | Aguentar um pico sem culpar o visitante | P1 | M | Próximos 30 dias | — | agente |
| 27 | [GG-GROWTH-003](#gg-growth-003) | Compartilhar no momento certo e saber quem trouxe | P2 | P | Próximos 30 dias | GG-ANALYTICS-001 | agente |
| 28 | [GG-CORE-001](#gg-core-001) | Decidir o nome público antes de divulgar | P1 | P | Próximos 30 dias | — | dono |
| 29 | [GG-PVE-002](#gg-pve-002) | Repo do Dia, versão 1 | P1 | G | Próximos 90 dias | GG-QA-001, GG-GROWTH-002, GG-ANALYTICS-001 | agente |
| 30 | [GG-GROWTH-004](#gg-growth-004) | Soft launch no Brasil e portão de decisão | P1 | M | Próximos 90 dias | GG-PVE-002, GG-CORE-001, GG-INFRA-002, GG-SEC-001, GG-SEC-002, GG-GITHUB-001 | dono + agente |
| 31 | [GG-BATTLE-004](#gg-battle-004) | Explicar por que venci ou perdi | P2 | M | Próximos 90 dias | — | agente |
| 32 | [GG-BATTLE-005](#gg-battle-005) | Rival à vista nas batalhas | P2 | M | Próximos 90 dias | GG-UI-003, GG-GROWTH-004 | agente |
| 33 | [GG-SYNERGY-001](#gg-synergy-001) | Build Your Stack: sinergias por família | P2 | M | Próximos 90 dias | GG-BATTLE-005 | agente |

## Decisões do dono

| ID | Assunto | Opções | Recomendação | Estado | Resposta |
| --- | --- | --- | --- | --- | --- |
| D-01 | Nome público | Manter com risco, pedir permissão ou trocar antes de divulgar | Escolher um nome novo antes do soft launch | PENDENTE | — |
| D-02 | Missões por atividade no GitHub | Remover, trocar ou manter | Trocar por missões dentro do jogo | APROVADA | Trocar por missões dentro do jogo (23/12/2026) |
| D-03 | Prêmio automático de Sprint, Liga e temporada | Automático ou por resgate | Guardar 7 dias e pagar no resgate | APROVADA | Guardar 7 dias e pagar no resgate (dono, 24/12/2026) |
| D-04 | Mecânica central | Repo do Dia, Hackathon, Liga Dev ou coleção | Repo do Dia, com o Hackathon como expansão | APROVADA | Repo do Dia (dono, 23/12/2026) |
| D-05 | Sistemas sem uso | Remover, esconder por progresso ou manter | Esconder sem apagar dados: Forja, Ranked e Torre por progresso; Liga Dev, trocas, presentes e Sprints até haver população | PENDENTE | — |
| D-06 | Portão do soft launch | Qual resultado manda seguir, iterar ou parar | Seguir com D1 ≥ 20% e D7 ≥ 6%; iterar uma vez se D1 ficar entre 10 e 20% ou se D7 ficar abaixo de 6%; com D1 abaixo de 10%, parar de adicionar recursos | PENDENTE | — |
| D-07 | Mostrar o time do rival | Mostrar tudo, só linguagens ou manter secreto | Mostrar linguagens, raridade e ordem | PENDENTE | — |
| D-08 | Lealdade e treino no Ranked | Manter, reduzir ou desligar | Lealdade desligada no Ranked, treino contando até o nível 2 e lealdade limitada a +5% fora dele | PENDENTE | — |
| D-09 | Cadastro por e-mail e senha | Criar recuperação ou pausar cadastro novo | Pausar cadastro novo e manter quem já usa | PENDENTE | — |
| D-10 | Limites da monetização | O que nunca será vendido | Nunca vender packs, BITS, sorte ou itens com devs | PENDENTE | — |
| D-11 | Repositório público | Continuar público, sem licença, ou fechar | Continuar público com licença escolhida e documentos sensíveis fora do git | PENDENTE | — |
| D-12 | O que o visitante vê primeiro | Pack grátis ou desafio do dia | Pack grátis primeiro, desafio logo depois | APROVADA | Pack primeiro: o jogo é um gacha (dono, 23/12/2026) |
| D-13 | Ordem do começo | F1 inteira primeiro, ou protótipo antes | Atualização de segurança, protótipo do Repo do Dia e então o resto da F1 | APROVADA | Segurança, protótipo, resto da F1 (dono, 23/12/2026) |
| D-14 | Quem pode escalar na Liga Dev | Só quem conectou o GitHub, todos com prêmio só de participação, ou como estava | Só quem conectou o GitHub: garante que ninguém pontua com a própria atividade | APROVADA | Exigir GitHub conectado (dono, 23/12/2026) |

## Por prazo

- **Concluído:** Auditoria estratégica, técnica e matemática (`GG-CORE-000`).
- **Próximos 7 dias:** Avisar se o backup falhar e testar uma restauração (`GG-INFRA-001`); Atualizar as dependências principais (Next.js e autenticação) (`GG-SEC-001`); Trocar as missões de atividade no GitHub por missões dentro do jogo (`GG-GITHUB-001`); Ser avisado quando algo quebra (`GG-ADMIN-001`); Medir pessoas, não pagamentos automáticos (`GG-ANALYTICS-001`); Parar de pagar quem não joga (`GG-ECON-001`); Replay utilizável no celular (`GG-UI-001`); Primeiros passos não podem cobrir o pack (`GG-UI-002`); Manter o time e a ordem (`GG-UI-003`); Primeiras batalhas vencíveis (`GG-BATTLE-001`); Stamina que não pune quem quer jogar mais (`GG-BATTLE-002`); O convite sobrevive ao cadastro (`GG-GROWTH-001`); Página inicial que mostra o jogo, com prévia de link (`GG-UI-004`); Protótipo jogável do Repo do Dia (`GG-PVE-001`).
- **Próximos 30 dias:** Conta: recuperação de acesso, exclusão e política de privacidade (`GG-SEC-002`); Packs e Forja que cumprem o que anunciam (`GG-PACK-001`); Cortar o excesso do primeiro dia (`GG-UI-005`); Não estragar a surpresa (`GG-UI-006`); Replay de 30 a 40 segundos (`GG-BATTLE-003`); Identidade estável: id numérico do GitHub (`GG-CARD-001`); Guardar retratos das cartas (CardSnapshot) (`GG-CARD-002`); Ver a própria carta sem login (`GG-GROWTH-002`); A carta conta por que a pessoa importa (`GG-CARD-003`); Aguentar um pico sem culpar o visitante (`GG-INFRA-002`); Cache nas páginas públicas e menos consultas de fundo (`GG-INFRA-003`); Compartilhar no momento certo e saber quem trouxe (`GG-GROWTH-003`); Decidir o nome público antes de divulgar (`GG-CORE-001`); Playtest com 5 a 8 pessoas (`GG-QA-001`); Consertar passivas e sinergias que não fazem nada (`GG-BATTLE-006`); Calendário de login que perdoa (`GG-ECON-002`).
- **Próximos 90 dias:** Repo do Dia, versão 1 (`GG-PVE-002`); Explicar por que venci ou perdi (`GG-BATTLE-004`); Soft launch no Brasil e portão de decisão (`GG-GROWTH-004`); Rival à vista nas batalhas (`GG-BATTLE-005`); Build Your Stack: sinergias por família (`GG-SYNERGY-001`); Progresso sem vantagem de veterano no Ranked (`GG-BATTLE-007`); Ligas com propósito (`GG-ECON-003`); Testes de ponta a ponta e de banco no CI (`GG-QA-002`); Pendências de integridade e limites por jogador (`GG-SEC-003`).
- **Próximos 6 meses:** Edições e legado (`GG-CARD-004`); GitDex com conjuntos que terminam (`GG-COLLECTION-001`); Abrir vários packs sem cansar (`GG-PACK-002`); Levar a identidade da carta para o jogo inteiro (`GG-ART-001`); Ligar os sons que já existem (`GG-AUDIO-001`); Acessibilidade em batalha, revelação e login (`GG-UI-007`); Módulos e colunas JSON (`GG-CORE-002`); Central de Desenvolvimento (`GG-ADMIN-002`); Configuração por dados e chaves de emergência (`GG-ADMIN-003`); Modo Hackathon (`GG-RUN-001`).
- **Próximos 12 meses:** Reivindicar e personalizar a própria carta (`GG-CARD-005`); Calendário que se monta sozinho (`GG-EVENT-001`); Reabrir Liga Dev e ligas privadas (`GG-SOCIAL-001`); Ranked por draft (`GG-PVP-001`); Retrospectiva 2027 (`GG-GROWTH-005`); Apoio voluntário e apoiador cosmético (`GG-MON-001`).
- **Longo prazo:** Modo Startup (empresa offline) (`GG-LAB-001`); Ship It como jogo próprio (`GG-LAB-002`); Mercado e leilão (`GG-LAB-003`); Guildas e raids (`GG-LAB-004`); Cartas vivas com eventos reais (`GG-LAB-005`); Postura com dívida técnica antes da luta (`GG-LAB-006`); Aplicativo nas lojas (`GG-LAB-007`).

## Detalhe por fase

### F0. Auditoria

**Objetivo.** Saber o que existe, o que funciona e se alguém joga.

**Por quê.** Base para todas as decisões seguintes.

#### GG-CORE-000

**Auditoria estratégica, técnica e matemática** · P0 · DONE · research · tamanho G · Concluído · agente

- **Por quê:** Decidir com evidência.
- **Para o jogador:** Nenhuma mudança visível.
- **Solução:** Ver docs/RELATORIO_EXECUTIVO.md.
- **Arquivos:** `docs/`
- **Pronto quando:** Relatório, documentos e roadmap.json publicados na pasta docs.
- **Testes:** Achados P0 a P2 rechecados por verificadores independentes.
- **Depende de:** — · **Libera:** —

### F1. Integridade e confiança

**Objetivo.** Nada que tenha prazo, risco de plataforma ou número enganoso continua aberto.

**Por quê.** Nada disso aparece na tela, mas qualquer um destes itens pode parar o jogo ou esconder que ele parou.

#### GG-INFRA-001

**Avisar se o backup falhar e testar uma restauração** · P0 · TESTING · ops · tamanho P · até 2027-02-21 · dono + agente

- **Por quê:** O GitHub desativa tarefas agendadas de repositório público após 60 dias sem atividade. O merge de 23/12/2026 reiniciou a contagem. O backup nunca foi restaurado de verdade.
- **Para o jogador:** Coleções protegidas.
- **Solução:** Um commit na main reinicia a contagem. Além disso, abrir uma issue para o dono quando o backup falhar ou não carregar, avisar por webhook quando não rodar por 48 horas, e restaurar um arquivo num Postgres descartável no computador do dono, com a chave dele.
- **Alternativa:** Mover o agendamento para o cron da Vercel, que não tem essa regra.
- **Arquivos:** `.github/workflows/backup.yml`, `.github/scripts/`, `scripts/restore-test.mjs`, `src/lib/backupHealth.ts`, `src/lib/alertService.ts`, `docs/backup.md`
- **Pronto quando:** Execução agendada continua verde; Uma restauração completa registrada em docs/backup.md com data e contagens; Falha de backup gera aviso ao dono.
- **Testes:** O workflow Backup test roda os scripts com banco e chave falsos. Falta o dono rodar scripts/restore-test.mjs com a chave privada e ligar o webhook.
- **Métrica:** Dias desde o último backup válido (meta: até 1).
- **Risco:** Perder a coleção de todos numa falha do banco.
- **Depende de:** — · **Libera:** —

#### GG-SEC-001

**Atualizar as dependências principais (Next.js e autenticação)** · P0 · DONE · debt · tamanho P · Próximos 7 dias · agente

- **Por quê:** As versões instaladas têm avisos públicos já corrigidos em versões novas.
- **Para o jogador:** Nenhuma mudança visível.
- **Solução:** Next.js 16.5.3, next-auth 4.24.15, axios, zod, uuid e o adaptador do Prisma nas versões corrigidas. O lint continua na versão anterior: a nova traz regras que apontam 19 trechos antigos de tela.
- **Arquivos:** `package.json`, `package-lock.json`
- **Pronto quando:** npm audit --omit=dev sem item crítico ou alto aplicável; CI verde; Três formas de login conferidas.
- **Testes:** Tipos, lint, 283 testes, build, 11 cenários de concorrência e roteiro de login, pack e batalha num servidor local. Em produção desde 23/12/2026 (PR #80), com login real por GitHub e Google conferido pelo dono.
- **Métrica:** Avisos críticos ou altos aplicáveis: 0.
- **Risco:** Regressão em login.
- **Depende de:** — · **Libera:** `GG-GROWTH-004`

#### GG-GITHUB-001

**Trocar as missões de atividade no GitHub por missões dentro do jogo** · P0 · DONE · feature · tamanho P · Próximos 7 dias · agente · decisão D-02

- **Por quê:** O jogo depende da API e do login do GitHub. Prêmio por atividade lá não combina com o espírito da plataforma e pode incomodar mantenedores.
- **Para o jogador:** Missões que se cumprem jogando, como visitar o projeto de uma carta nova.
- **Solução:** Uma missão de time por dia, para todos e sem depender de vencer: lutar 3 batalhas, lutar com 3 linguagens, encarar a Torre ou levar um dev de uma linguagem que a pessoa tem. Ficaram fora a história da carta (a tela não existe) e a Liga (o calendário tornaria a missão impossível em alguns dias).
- **Alternativa:** Remover sem substituir.
- **Arquivos:** `src/lib/missionUtils.ts`, `src/lib/economyService.ts`, `src/app/store/MissionsPanel.tsx`
- **Pronto quando:** Nenhuma recompensa depende de commit, PR, issue, revisão, comentário ou estrela; Wiki e textos atualizados nos dois idiomas.
- **Testes:** missionUtils.test.ts e dois cenários novos em concurrency-test.ts: paga uma vez só com batalhas ao mesmo tempo, troca a missão antiga aberta e preserva a que já foi paga. Na Liga Dev, escalar exige o GitHub conectado (D-14), para ninguém pontuar com a própria atividade: cenário testLeagueGithub.
- **Métrica:** Recompensas por atividade externa: 0.
- **Risco:** Perda de acesso à plataforma.
- **Depende de:** — · **Libera:** `GG-GROWTH-004`

#### GG-ADMIN-001

**Ser avisado quando algo quebra** · P1 · TESTING · ops · tamanho P · Próximos 7 dias · agente

- **Por quê:** Hoje, se os packs pararem de abrir à noite, ninguém fica sabendo; o cron responde sucesso mesmo com falha parcial.
- **Para o jogador:** Problemas resolvidos em horas, não em semanas.
- **Solução:** Um webhook (Discord) para erro 500, falha de etapa do cron, reserva vazia e backup atrasado, com limite de repetição.
- **Alternativa:** Sentry no plano grátis (precisa de conta do dono).
- **Arquivos:** `src/app/api/cron/rebuild-fallback-pool/route.ts`, `src/lib/apiResponse.ts`
- **Pronto quando:** Falha de qualquer etapa do cron gera aviso e resposta de erro; Erro 500 em abertura de pack gera um aviso com a rota, sem dado pessoal.
- **Testes:** failureAlert.test.ts e falhas provocadas em dev com um webhook de mentira: banco fora do ar, token do GitHub inválido e CRON_SECRET ausente. Falta um aviso real chegar ao Discord do dono.
- **Métrica:** Tempo até saber de uma falha.
- **Risco:** Excesso de avisos.
- **Depende de:** — · **Libera:** —

#### GG-ANALYTICS-001

**Medir pessoas, não pagamentos automáticos** · P1 · DONE · feature · tamanho M · Próximos 7 dias · agente

- **Por quê:** O ROADMAP contava 11 a 13 jogadores ativos por semana. Eram contas paradas recebendo prêmio de Sprint. A atividade real desde outubro é de 1 pessoa.
- **Para o jogador:** Nenhuma mudança visível.
- **Solução:** Tabela ProductEvent sem IP nem texto livre, com expurgo. Nove eventos, listados em ANALYTICS.md; own_card_preview entra com a GG-GROWTH-002. Painel semanal em npm run metrics e página /privacy, onde a medição pode ser desligada.
- **Alternativa:** PostHog ou Umami no plano grátis.
- **Arquivos:** `prisma/schema.prisma`, `docs/product/ANALYTICS.md`
- **Pronto quando:** D1, D7 e funil saem de um comando só, em números agregados; Pagamento automático não conta como atividade; Política de privacidade cita a coleta.
- **Testes:** productEvents.test.ts e o cenário testMeasurement em concurrency-test.ts: prêmio automático não conta, visitante que cria conta é uma pessoa só, quem pede para não ser medido não é.
- **Métrica:** Eventos com pergunta definida: 100%.
- **Risco:** Coletar mais do que precisa.
- **Depende de:** — · **Libera:** `GG-GROWTH-003`, `GG-PVE-002`

#### GG-ECON-001

**Parar de pagar quem não joga** · P1 · DONE · feature · tamanho P · Próximos 7 dias · agente · decisão D-03

- **Por quê:** Desde 13/10 os Sprints pagaram 68.050 BITS em 654 prêmios a 13 contas, quase todas paradas. É nove vezes o saldo inicial de todos os jogadores.
- **Para o jogador:** O prêmio vira motivo de volta: "você tem 2 prêmios guardados, resgate".
- **Solução:** O prêmio fica guardado por 7 dias e só entra no saldo quando a pessoa abre o jogo e resgata. Escalação da Liga repete no máximo 2 rodadas sem visita. Vale também para o que a defesa automática ganha.
- **Alternativa:** Exigir uma batalha na semana para pontuar.
- **Arquivos:** `src/lib/sprintService.ts`, `src/lib/leagueService.ts`, `src/lib/seasonService.ts`
- **Pronto quando:** Conta sem visita não recebe BITS; Resgate paga uma vez; Mensagem de retorno mostra o que ficou guardado.
- **Testes:** storedPrizes.test.ts e o cenário testStoredPrizes em concurrency-test.ts: fechamento guarda uma vez, resgate paga uma vez, prêmio vence em 7 dias, escalação para depois de 2 repetições. Continuam imediatos o desafio que a pessoa mandou e o convite aceito.
- **Métrica:** BITS pagos a contas sem visita: 0.
- **Risco:** Perder o efeito de surpresa.
- **Depende de:** — · **Libera:** —

#### GG-SEC-002

**Conta: recuperação de acesso, exclusão e política de privacidade** · P1 · READY · debt · tamanho M · Próximos 30 dias · agente · decisão D-09

- **Por quê:** Quem esquece a senha perde a coleção. Também não há como apagar a própria conta nem uma página que explique o uso dos dados.
- **Para o jogador:** Confiança para criar conta.
- **Solução:** Pausar cadastro novo por e-mail e senha (GitHub e Google continuam) até existir recuperação. Criar exclusão de conta, privacidade, termos e um canal de contato, com link em cada carta.
- **Alternativa:** Link mágico por e-mail (Resend no plano grátis).
- **Arquivos:** `src/app/login/page.tsx`, `src/lib/auth.ts`
- **Pronto quando:** Ninguém novo entra por um caminho sem recuperação; Conta pode ser apagada pela própria pessoa; Privacidade e termos nos dois idiomas, com contato.
- **Testes:** Excluir conta de teste e conferir que nada pessoal sobra.
- **Métrica:** Pedidos de acesso perdido.
- **Risco:** Perder quem não quer usar GitHub nem Google.
- **Depende de:** — · **Libera:** `GG-GROWTH-004`

### F2. Primeira sessão sem quebras

**Objetivo.** Um desconhecido vai da página inicial ao fim da primeira batalha no celular sem travar, sem perder o time e sem apanhar.

**Por quê.** Trazer gente antes disto desperdiça a única primeira impressão.

#### GG-UI-001

**Replay utilizável no celular** · P1 · DONE · bug · tamanho P · Próximos 7 dias · agente

- **Por quê:** Em 375 px, pausar, velocidade e pular ficam fora da tela. O log aberto cobre 280 dos 375 px.
- **Para o jogador:** Dá para ver a luta e pular quando quiser.
- **Solução:** Barra em duas linhas ou com os controles fixos à direita, log fechado por padrão no celular e "Pular" sempre visível.
- **Arquivos:** `src/components/BattleReplay.tsx`
- **Pronto quando:** Pausar, velocidade e pular tocáveis em 320 px; As duas cartas em luta visíveis sem fechar nada.
- **Testes:** Medido no navegador em 320x460, 320x568, 375x667, 430x932, 667x375 e 1280x800, com cliques reais em 320 px. Falta um aparelho físico (GG-QA-001).
- **Métrica:** Batalhas terminadas no celular.
- **Depende de:** — · **Libera:** `GG-QA-001`

#### GG-UI-002

**Primeiros passos não podem cobrir o pack** · P1 · DONE · bug · tamanho P · Próximos 7 dias · agente

- **Por quê:** Na primeira abertura, a lista fica por cima do pack e os botões ficam atrás da barra de abas.
- **Para o jogador:** O melhor momento do jogo fica inteiro na tela.
- **Solução:** Esconder a lista durante abertura e batalha. Corrigir o passo "Abra seu pack inicial", que fica resgatável antes de abrir porque conta as cartas de visitante.
- **Arquivos:** `src/components/OnboardingChecklist.tsx`, `src/components/BoosterReveal.tsx`, `src/lib/onboarding.ts`
- **Pronto quando:** Nenhum elemento sobre o pack em 375 px; "Revelar todas" visível sem rolar; Passo 1 só completa ao abrir o pack inicial.
- **Testes:** onboarding.test.ts, o cenário testStarterStep em concurrency-test.ts e o pack inicial aberto de verdade por contas novas em 320x568, 375x553, 375x667, 390x844, 667x375 e 1280x800. Falta um aparelho físico (GG-QA-001).
- **Métrica:** Pack inicial aberto por conta nova.
- **Depende de:** — · **Libera:** `GG-QA-001`

#### GG-UI-003

**Manter o time e a ordem** · P1 · READY · bug · tamanho P · Próximos 7 dias · agente

- **Por quê:** "Lutar de novo" volta com o time vazio, trocar de liga apaga o time salvo e a ordem escolhida nunca é guardada.
- **Para o jogador:** O time que montei continua lá.
- **Solução:** Guardar a posição (activeSlot), recarregar cartas depois da batalha e não salvar time vazio por troca de liga. Torre e desafios não sobrescrevem o time de defesa.
- **Arquivos:** `src/components/TeamBuilderUI.tsx`, `src/app/battle/BattleClient.tsx`, `src/app/api/team/route.ts`, `prisma/schema.prisma`
- **Pronto quando:** Mesmo time e ordem depois da batalha; Olhar outra liga não altera o time salvo; Defesa do Ranked usa a ordem do dono.
- **Testes:** Fluxo lutar, voltar, lutar de novo; troca de liga; ordem da defesa no Ranked.
- **Métrica:** Segunda batalha na mesma sessão.
- **Depende de:** — · **Libera:** `GG-QA-001`, `GG-BATTLE-005`

#### GG-BATTLE-001

**Primeiras batalhas vencíveis** · P1 · READY · feature · tamanho P · Próximos 7 dias · agente

- **Por quê:** O rival sai do banco inteiro, onde 54% das cartas são Epic ou Legendary. O trio do pack inicial vence cerca de 36% da primeira luta e 9% da terceira.
- **Para o jogador:** A primeira luta ensina em vez de humilhar.
- **Solução:** Sortear vários times e escolher um com força relativa à do jogador: meta de 65% de vitória nas 3 primeiras lutas e 50 a 55% depois.
- **Arquivos:** `src/lib/battleService.ts`, `src/lib/opponentPicker.ts`
- **Pronto quando:** Pack inicial vence de 60 a 70% nas 3 primeiras; Coleção de 30 cartas fica entre 50 e 65% na Open.
- **Testes:** Teste estatístico no simulador, com o mix real da tabela Card.
- **Métrica:** Vitória na primeira batalha.
- **Depende de:** — · **Libera:** —

#### GG-BATTLE-002

**Stamina que não pune quem quer jogar mais** · P1 · READY · feature · tamanho P · Próximos 7 dias · agente

- **Por quê:** A segunda luta seguida já cai de 50% para 31% de vitória, e a tela diz que a penalidade só começa abaixo de 60.
- **Para o jogador:** Posso jogar 3 ou 4 lutas seguidas sem castigo escondido.
- **Solução:** Sem penalidade até 40 de stamina. Abaixo disso a carta avisa antes da luta. Texto e selo iguais à regra. No mesmo passo, limitar a recuperação paga a 3 cartas por dia.
- **Alternativa:** Remover a stamina e limitar só a recompensa.
- **Arquivos:** `src/lib/battleResolver.ts`, `src/lib/staminaUtils.ts`, `messages/pt-BR/battle.json`, `src/app/api/collection/recover/route.ts`
- **Pronto quando:** 3 lutas seguidas com força cheia; Texto, selo e motor usam a mesma constante; Recuperação paga tem limite diário e não cobra de carta cheia.
- **Testes:** staminaUtils.test.ts e simulador.
- **Métrica:** Batalhas por sessão.
- **Depende de:** — · **Libera:** —

#### GG-GROWTH-001

**O convite sobrevive ao cadastro** · P1 · READY · bug · tamanho P · Próximos 7 dias · agente

- **Por quê:** Desafio por link e convite de liga terminam na Loja e quem criou não fica sabendo do resultado.
- **Para o jogador:** Cliquei no desafio do meu amigo e caí no desafio.
- **Solução:** Levar o destino pelo login e pela escolha do apelido. Quem não tem 3 cartas recebe um time emprestado para responder.
- **Arquivos:** `src/app/challenge/[id]/page.tsx`, `src/components/SetupProfileModal.tsx`, `src/app/api/battle/challenge/[id]/route.ts`
- **Pronto quando:** Conta nova criada por um desafio termina no desafio; Quem criou é avisado do resultado.
- **Testes:** Fluxo deslogado, conta nova e conta existente.
- **Métrica:** Desafios por link aceitos.
- **Depende de:** — · **Libera:** —

#### GG-UI-004

**Página inicial que mostra o jogo, com prévia de link** · P1 · READY · feature · tamanho P · Próximos 7 dias · agente

- **Por quê:** A página tem logo e três botões, com "Entrar" em destaque. Promete "batalhas de repositório", que não existem. O link principal não tem imagem de prévia.
- **Para o jogador:** Entendo em 5 segundos e tenho o que clicar.
- **Solução:** Uma carta real em destaque, frase correta, "Abrir um pack grátis" como ação principal, openGraph padrão, robots.txt e sitemap.
- **Arquivos:** `src/app/page.tsx`, `src/app/layout.tsx`
- **Pronto quando:** Primeira ação não é "Entrar"; Prévia com imagem em /, /try e /challenge; Nenhuma promessa de recurso inexistente.
- **Testes:** Conferir as tags no HTML e a prévia num validador.
- **Métrica:** Visita que vira primeira carta.
- **Depende de:** — · **Libera:** `GG-GROWTH-002`

#### GG-PACK-001

**Packs e Forja que cumprem o que anunciam** · P1 · READY · bug · tamanho P · Próximos 30 dias · agente

- **Por quê:** O pack inicial anuncia ">100 seguidores" sem filtrar, "Heróis" e "Maintainers" são o mesmo pack, o selo "≥1 Rare" não muda nada e a sigla CA traz a Califórnia para o pack do Canadá. A Forja pode cobrar uma raridade e entregar outra.
- **Para o jogador:** Confio no que está escrito.
- **Solução:** Gerar o texto do filtro a partir do pool, separar ou fundir os packs iguais, tirar o selo sem efeito, limpar as siglas ambíguas e mostrar 100% quando a garantia estiver pendente. Na Forja, usar a raridade gravada na busca, no preço e na revelação.
- **Arquivos:** `src/lib/packDefinitions.ts`, `messages/*/gamePacks.json`, `src/app/inventory/InventoryClient.tsx`, `src/app/api/forge/invoke/route.ts`
- **Pronto quando:** Texto do filtro gerado do pool; Sem dois packs com o mesmo pool e preço; Chance mostrada inclui a garantia pendente; Preço, revelação e carta da Forja com a mesma raridade.
- **Testes:** Teste que compara o texto com o filtro aplicado.
- **Métrica:** Divergências texto x regra: 0.
- **Depende de:** — · **Libera:** —

#### GG-UI-005

**Cortar o excesso do primeiro dia** · P2 · READY · feature · tamanho M · Próximos 30 dias · agente · decisão D-05

- **Por quê:** São 9 páginas, 11 medidores, 6 ligas e um modal com 10 formas de ganhar antes da primeira carta.
- **Para o jogador:** Uma coisa por vez.
- **Solução:** Boas-vindas só com o pack. "Abrir agora" abre mesmo. Sem confirmação para abrir e lutar. Forja, Ranked e Torre aparecem conforme a pessoa joga. Liga Dev, ligas privadas, trocas, presentes e Sprints ficam fora do menu até haver gente; quem já usa continua com acesso. Sair com "Comprar BITS, em breve" e com o "+50 XP" mostrado ao visitante, e trocar "Adicionar à coleção" por "Continuar".
- **Arquivos:** `src/components/WelcomeModal.tsx`, `src/components/Navbar.tsx`, `src/app/battle/BattleClient.tsx`
- **Pronto quando:** Até 10 toques da conta criada ao fim da primeira batalha; Até 5 itens no menu do dia 1.
- **Testes:** Conta nova do zero à primeira batalha em até 10 toques.
- **Métrica:** Primeira batalha em 24 h.
- **Depende de:** — · **Libera:** —

#### GG-UI-006

**Não estragar a surpresa** · P2 · READY · bug · tamanho P · Próximos 30 dias · agente

- **Por quê:** O saldo do topo sobe no turno 3 e entrega a vitória. Conquista e nível aparecem antes de virar a carta. No replay, a vida cai antes do golpe.
- **Para o jogador:** O suspense volta a funcionar.
- **Solução:** Segurar saldo, conquistas e nível até o fim da revelação ou do replay. Vida e placar mudam no impacto. Na abertura de pack, conquistas e desejos já esperam o fim (GG-UI-002).
- **Arquivos:** `src/components/BattleReplay.tsx`, `src/app/inventory/InventoryClient.tsx`, `src/components/LevelUpModal.tsx`
- **Pronto quando:** Nada na tela revela o resultado antes do fim; Vida muda junto com o golpe.
- **Testes:** Conferir no navegador com reprodução lenta.
- **Métrica:** Relatos em playtest.
- **Depende de:** — · **Libera:** —

#### GG-BATTLE-003

**Replay de 30 a 40 segundos** · P2 · READY · feature · tamanho P · Próximos 30 dias · agente

- **Por quê:** Em velocidade normal a mediana é de 2 min 52 s, sem nenhuma decisão. O botão "2×" acelera cerca de 9 vezes.
- **Para o jogador:** Vejo os momentos que importam e sigo.
- **Solução:** Padrão novo que resume os golpes repetidos e segura nos momentos-chave. Rótulos honestos e escolha guardada.
- **Arquivos:** `src/components/BattleReplay.tsx`
- **Pronto quando:** Mediana de 30 a 40 s no padrão; Velocidade lembrada entre batalhas.
- **Testes:** Medir com 600 batalhas simuladas.
- **Métrica:** Replays pulados.
- **Depende de:** — · **Libera:** —

### F3. Porta de entrada: a sua carta

**Objetivo.** Digitar um @ e ver a própria carta em segundos, sem login, com uma história para contar.

**Por quê.** É como os projetos parecidos cresceram. A carta é a porta; o jogo é o produto.

#### GG-CARD-001

**Identidade estável: id numérico do GitHub** · P1 · READY · debt · tamanho P · Próximos 30 dias · agente

- **Por quê:** A carta é ligada ao login. Quem troca de nome vira outra carta, e quem assume um login antigo assume a carta de outra pessoa.
- **Para o jogador:** A carta é sempre da mesma pessoa.
- **Solução:** Coluna Card.githubId única, preenchida pelo id do avatar e conferida na API. Buscar por id e depois por login.
- **Arquivos:** `prisma/schema.prisma`, `src/lib/boosterService.ts`, `src/lib/livingCardService.ts`, `src/lib/devRemoval.ts`
- **Pronto quando:** Mesmo login com outro id não altera a carta; Mesmo id com login novo atualiza a carta existente; 100% das cartas com avatar numérico preenchidas.
- **Testes:** Renomeação, login reaproveitado e carta anonimizada.
- **Métrica:** Cartas sem id.
- **Risco:** Migração aditiva; tratar duplicatas antes da restrição única.
- **Depende de:** — · **Libera:** `GG-CARD-002`, `GG-CARD-005`

#### GG-CARD-002

**Guardar retratos das cartas (CardSnapshot)** · P1 · PLANNED · feature · tamanho M · Próximos 30 dias · agente

- **Por quê:** Cada semana sem retrato é história perdida para sempre. A ideia de "eu tinha esta carta antes de ela ficar famosa" depende disso.
- **Para o jogador:** Nada muda agora; a coleção ganha passado.
- **Solução:** Tabela CardSnapshot gravada antes de cada mudança e UserCard.snapshotId com o retrato do dia da obtenção. Remoção de dev também anonimiza retratos. Dado mais velho não sobrescreve dado mais novo.
- **Arquivos:** `prisma/schema.prisma`, `src/lib/boosterService.ts`, `src/lib/livingCardService.ts`, `src/lib/devRemovalService.ts`
- **Pronto quando:** Toda carta nova guarda o retrato da obtenção; Remoção limpa os retratos; Uma linha da reserva antiga não desfaz atualização nova.
- **Testes:** Pack, carta viva, Signature e remoção.
- **Métrica:** Cartas com retrato.
- **Risco:** Crescimento do banco: cerca de 0,3 KB por retrato.
- **Depende de:** `GG-CARD-001` · **Libera:** `GG-CARD-004`, `GG-GROWTH-005`

#### GG-GROWTH-002

**Ver a própria carta sem login** · P1 · PLANNED · feature · tamanho M · Próximos 30 dias · agente

- **Por quê:** Hoje /card/<login> dá 404 para quase todo dev e chegar à própria carta leva 10 passos. Projetos parecidos cresceram com 1 passo.
- **Para o jogador:** Digito meu @ e me vejo como carta em segundos.
- **Solução:** Campo de @ na página inicial. Login desconhecido gera uma prévia, com cache de 24 h, limite por IP e teto próprio. Não cria linha em Card e não entra no sorteio. Próximo passo na mesma tela: abrir um pack grátis.
- **Alternativa:** Só gerar a imagem.
- **Arquivos:** `src/app/page.tsx`, `src/app/card/[login]/page.tsx`, `src/app/api/card-image/[login]/route.tsx`, `src/lib/shareCard.tsx`
- **Pronto quando:** Carta em até 3 s com o GitHub normal; Nenhuma linha criada em Card; Dev removido mostra mensagem e nenhum dado; Sorteio continua uniforme (testes de qui-quadrado passam).
- **Testes:** Login novo, inexistente, removido, organização; segunda consulta sem chamar o GitHub.
- **Métrica:** Prévia que vira jogo ou conta.
- **Risco:** Cota do GitHub: 2 a 4 chamadas por @ novo.
- **Depende de:** `GG-UI-004`, `GG-INFRA-003` · **Libera:** `GG-PVE-002`

#### GG-CARD-003

**A carta conta por que a pessoa importa** · P1 · PLANNED · feature · tamanho M · Próximos 30 dias · agente

- **Por quê:** No teste, o pack inicial trouxe o cocriador do Ember.js e a carta dizia "Master of the C++ shadows".
- **Para o jogador:** Descubro um projeto que não conhecia.
- **Solução:** Mostrar o projeto principal, com descrição e estrelas, o motivo da raridade em uma linha e o link. Remover a frase genérica em inglês. Dados já vêm da mesma chamada de repositórios.
- **Arquivos:** `src/components/Card.tsx`, `src/lib/cardVisuals.ts`, `src/lib/githubService.ts`
- **Pronto quando:** Toda carta mostra projeto em destaque ou uma frase honesta sobre o perfil; Motivo da raridade visível no toque; Nenhum texto depreciativo sobre pessoa real.
- **Testes:** Dev sem repositório com estrelas, bio vazia e idiomas.
- **Métrica:** Cliques no projeto.
- **Depende de:** — · **Libera:** `GG-COLLECTION-001`

#### GG-INFRA-002

**Aguentar um pico sem culpar o visitante** · P1 · PLANNED · debt · tamanho M · Próximos 30 dias · agente

- **Por quê:** Só 120 visitantes por hora abrem o pack grátis. O seguinte lê "muitas tentativas" e ainda perde a cota do IP. A reserva cobre cerca de 3 packs.
- **Para o jogador:** Sempre há algo para fazer, mesmo no pico.
- **Solução:** Conferir o teto global antes do IP e só gastar a tentativa quando entregar. Reserva de 1.500 a 2.000 sorteios para os packs de entrada, enchida aos poucos. No teto, oferecer o Repo do Dia. O cron espera a cota voltar em vez de parar e respeita a lista de devs removidos.
- **Arquivos:** `src/app/api/guest-pack/route.ts`, `src/lib/rateLimit.ts`, `src/lib/boosterReserve.ts`, `src/lib/fallbackPoolService.ts`
- **Pronto quando:** Recusa global não gasta a cota da pessoa; 300 packs de visitante seguidos sem chamar o GitHub; Nenhum pack temático entrega carta fora do tema sem avisar.
- **Testes:** Teto cheio, falha de sorteio, reserva vazia.
- **Métrica:** Visitantes sem resposta útil: 0.
- **Depende de:** — · **Libera:** `GG-GROWTH-004`, `GG-PACK-002`

#### GG-INFRA-003

**Cache nas páginas públicas e menos consultas de fundo** · P1 · PLANNED · debt · tamanho P · Próximos 30 dias · agente

- **Por quê:** Página e imagem de carta são geradas do zero a cada visita, em 3 a 4 s. O sino consulta o servidor a cada 10 s, mesmo com a aba oculta, e mantém o banco ligado.
- **Para o jogador:** Páginas rápidas.
- **Solução:** Cache de borda em carta, imagem e replay, com invalidação na remoção. Sino a cada 60 s e parado com a aba oculta. Histórico sem o log completo.
- **Arquivos:** `src/app/card/[login]/`, `src/components/NotificationBell.tsx`, `src/lib/battleService.ts`, `src/app/api/battle/history/route.ts`
- **Pronto quando:** Segunda visita à carta vem da borda; Aba oculta não gera requisição; Histórico abaixo de 50 KB.
- **Testes:** Cabeçalhos e contagem de requisições em 10 min.
- **Métrica:** Invocações por jogador por dia (hoje cerca de 238).
- **Depende de:** — · **Libera:** `GG-GROWTH-002`

#### GG-GROWTH-003

**Compartilhar no momento certo e saber quem trouxe** · P2 · PLANNED · feature · tamanho P · Próximos 30 dias · agente

- **Por quê:** A revelação do pack não tem botão de compartilhar, e carta, perfil, replay e README não dizem quem trouxe a visita.
- **Para o jogador:** Tirei uma Legendary e mostro na hora.
- **Solução:** Botão no resumo do pack e indicador nos links públicos. O bônus de BITS por copiar o código do README sai.
- **Arquivos:** `src/components/BoosterReveal.tsx`, `src/components/ShareButtons.tsx`, `src/components/ReferralCapture.tsx`
- **Pronto quando:** Links públicos carregam o indicador; Compartilhar disponível em revelação, batalha e Repo do Dia.
- **Testes:** Atribuição em navegação no cliente.
- **Métrica:** Visitas por link compartilhado.
- **Depende de:** `GG-ANALYTICS-001` · **Libera:** —

#### GG-CORE-001

**Decidir o nome público antes de divulgar** · P1 · BLOCKED · decision · tamanho P · Próximos 30 dias · dono · decisão D-01

- **Por quê:** As regras de marca do ecossistema restringem o uso de "Git" dentro de nomes compostos. Trocar com 20 contas custa pouco; depois de um pico, custa muito.
- **Para o jogador:** Um nome que pode crescer.
- **Solução:** Pedir permissão por escrito ou escolher outro nome, conferindo domínio, @ nas redes e INPI.
- **Alternativa:** Manter e assumir o risco, com um nome reserva pronto.
- **Pronto quando:** Decisão registrada em docs/decisions; Domínio e @ reservados se houver troca.
- **Risco:** Ter de trocar no pior momento.
- **Custo:** R$ 40 a R$ 90 por ano de domínio
- **Depende de:** — · **Libera:** `GG-GROWTH-004`

### F4. Repo do Dia

**Objetivo.** Um motivo de verdade para voltar amanhã: um repositório real por dia, igual para todos, vencível com time emprestado.

**Por quê.** É a hipótese central. Usa o motor que já existe e funciona com um jogador online.

#### GG-PVE-001

**Protótipo jogável do Repo do Dia** · P1 · DONE · feature · tamanho M · Próximos 7 dias · agente · decisão D-04

- **Por quê:** É a hipótese central. Nos 205 desafios bons de 704 simulados, escalar ao acaso vence 12%, pegar os maiores números 65% e casar tipos com o rival 96%.
- **Para o jogador:** Um quebra-cabeça de 2 minutos com um projeto de verdade.
- **Solução:** Página fora do menu (/lab/daily-repo), com 5 desafios fixos: 4 a 6 devs emprestados, uma tabela com quanto da vida cada um gasta por fase, uma ideia por desafio, escolher 3 em ordem, 3 tentativas, resultado explicado. Sem banco, sem recompensa.
- **Alternativa:** Protótipo em papel com cartas impressas.
- **Arquivos:** `src/lib/battleResolver.ts`, `src/lib/balanceSim.ts`, `src/lib/dailyRepo.ts`, `src/lib/dailyRepoGenerator.ts`, `scripts/daily-repo.ts`, `src/app/lab/daily-repo/`, `docs/experimental/MODES.md`
- **Pronto quando:** 5 desafios jogáveis no celular em até 3 min cada; Mesma semente dá o mesmo resultado para todos.
- **Testes:** Todos os times de cada desafio: o número da tela bate com a luta, a ideia do desafio é verdade e os times óbvios perdem. O dono jogou a 1ª versão em 23/12/2026 ("parece só escolher 3 e torcer") e ela foi refeita. A 2ª foi aprovada por ele e publicada no mesmo dia (PR #81).
- **Métrica:** Pessoas que pedem o próximo.
- **Risco:** Ser inteligente e não ser divertido.
- **Depende de:** — · **Libera:** `GG-QA-001`

#### GG-PVE-002

**Repo do Dia, versão 1** · P1 · PLANNED · feature · tamanho G · Próximos 90 dias · agente · decisão D-04

- **Por quê:** Motivo diário de volta que não depende de coleção nem de população.
- **Para o jogador:** Todo dia um projeto novo, minha sequência e uma grade para comparar com os amigos.
- **Solução:** Gerador e filtro no cron, com 14 dias de estoque. Lista curada de repositórios com licença e texto curto. Resultado em grade sem entregar a solução. A própria carta entra só no treino livre, no lugar de um dos oito. Jogável sem login. Aparece depois do primeiro pack, e concluir o desafio dá um pack.
- **Arquivos:** `src/app/`, `prisma/schema.prisma`, `src/lib/tower.ts`
- **Pronto quando:** Novo desafio todo dia sem ação manual por 14 dias; Jogável sem conta; Resultado compartilhável sem revelar a solução.
- **Testes:** Determinismo, virada do dia, estoque, justiça sem coleção.
- **Métrica:** D1 de quem termina o primeiro desafio.
- **Risco:** Acabar o repertório de repositórios.
- **Depende de:** `GG-QA-001`, `GG-GROWTH-002`, `GG-ANALYTICS-001` · **Libera:** `GG-GROWTH-004`, `GG-COLLECTION-001`, `GG-EVENT-001`

#### GG-BATTLE-004

**Explicar por que venci ou perdi** · P2 · PLANNED · feature · tamanho M · Próximos 90 dias · agente

- **Por quê:** O resultado mostra dano e "Passivas: 0", mesmo quando a passiva funcionou. Não cita vantagem de tipo, sinergia nem cansaço.
- **Para o jogador:** Perdi porque o Python deles pegou meu JavaScript; trocando a ordem eu venceria.
- **Solução:** Uma frase de causa, a carta decisiva e, quando simulado, uma troca que mudaria o resultado.
- **Arquivos:** `src/lib/battleResolver.ts`, `src/components/BattleReplay.tsx`
- **Pronto quando:** Toda derrota cita uma causa verificável; Passivas de todas as linguagens contadas.
- **Testes:** Batalhas montadas com causa conhecida.
- **Métrica:** Nova tentativa depois da derrota.
- **Depende de:** — · **Libera:** —

### F5. Teste com pessoas e decisão

**Objetivo.** Descobrir se alguém volta antes de construir mais.

**Por quê.** Portão do projeto: passa, itera ou para.

#### GG-QA-001

**Playtest com 5 a 8 pessoas** · P1 · PLANNED · research · tamanho P · Próximos 30 dias · dono

- **Por quê:** Nenhuma pessoa de fora foi observada jogando. Todo o resto é suposição.
- **Para o jogador:** —
- **Solução:** Sessões de 20 a 30 min, em silêncio, com o roteiro pronto. Metade devs, metade não.
- **Arquivos:** `docs/testing/QA_AND_PLAYTESTS.md`
- **Pronto quando:** Pelo menos 5 sessões com anotações; Lista de travas ordenada por frequência; Decisão de seguir, mudar ou abandonar o Repo do Dia.
- **Métrica:** Quantos pedem para jogar de novo sem convite.
- **Depende de:** `GG-PVE-001`, `GG-UI-001`, `GG-UI-002`, `GG-UI-003` · **Libera:** `GG-PVE-002`

#### GG-GROWTH-004

**Soft launch no Brasil e portão de decisão** · P1 · PLANNED · ops · tamanho M · Próximos 90 dias · dono + agente · decisão D-06

- **Por quê:** Medir com 100 a 300 pessoas antes de investir mais.
- **Para o jogador:** —
- **Solução:** TabNews, X e comunidades brasileiras, com a carta própria e o Repo do Dia. Planos pagos e alertas ligados antes.
- **Arquivos:** `docs/product/GROWTH.md`
- **Pronto quando:** 100 ou mais pessoas terminaram um desafio; D1 e D7 calculados com intervalo; Decisão registrada: seguir, iterar ou parar.
- **Testes:** Lista de verificação de lançamento.
- **Métrica:** D1 ≥ 20% e D7 ≥ 6% entre quem terminou o primeiro desafio.
- **Risco:** Queimar a novidade cedo demais.
- **Custo:** cerca de R$ 160 a R$ 240 por mês no período
- **Depende de:** `GG-PVE-002`, `GG-CORE-001`, `GG-INFRA-002`, `GG-SEC-001`, `GG-SEC-002`, `GG-GITHUB-001` · **Libera:** `GG-BATTLE-005`, `GG-CARD-004`, `GG-RUN-001`, `GG-SOCIAL-001`, `GG-MON-001`

### F6. Batalha com decisão

**Objetivo.** Levar para as batalhas permanentes o que o Repo do Dia provar: rival visível, sinergias de stack, resultado explicado.

**Por quê.** Na simulação, conhecer o rival vale de +13 a +27 pontos de vitória para quem decide bem.

#### GG-BATTLE-005

**Rival à vista nas batalhas** · P2 · PLANNED · feature · tamanho M · Próximos 90 dias · agente · decisão D-07

- **Por quê:** A vantagem de tipo no slot certo vale +20 pontos, mas hoje o rival é secreto e a ordem às cegas não vale nada.
- **Para o jogador:** Escolho contra quem e como lutar.
- **Solução:** Oferecer 3 rivais com tipos e ordem visíveis na Open e no Ranked.
- **Arquivos:** `src/lib/battleService.ts`, `src/components/TeamBuilderUI.tsx`
- **Pronto quando:** Escolher bem vale pelo menos +10 pontos sobre escolher ao acaso; Nenhuma linguagem acima de 58% ou abaixo de 42%.
- **Testes:** Simulador: ganho de decisão entre 10 e 15 pontos sem estratégia única.
- **Métrica:** Trocas de time antes da luta.
- **Depende de:** `GG-UI-003`, `GG-GROWTH-004` · **Libera:** `GG-SYNERGY-001`, `GG-ECON-003`

#### GG-SYNERGY-001

**Build Your Stack: sinergias por família** · P2 · PLANNED · feature · tamanho M · Próximos 90 dias · agente

- **Por quê:** Hoje 13 de 18 linguagens não têm sinergia de par. Famílias com +8% e +16% dobraram o ganho de quem monta bem na simulação.
- **Para o jogador:** Time de sistemas, web ou dados com identidade própria.
- **Solução:** Seis famílias, com bônus de 2 e 3 cartas, e o misto como alternativa. Mostrar o que falta para completar.
- **Arquivos:** `src/lib/battleConfig.ts`, `src/lib/battleResolver.ts`
- **Pronto quando:** Cada família entre 45 e 55% no espelho; Montador sugere a carta que completa a stack.
- **Testes:** balanceSim com metas por família.
- **Métrica:** Diversidade de times.
- **Depende de:** `GG-BATTLE-005` · **Libera:** `GG-RUN-001`

#### GG-BATTLE-006

**Consertar passivas e sinergias que não fazem nada** · P2 · READY · bug · tamanho P · Próximos 30 dias · agente

- **Por quê:** Trio JavaScript, trio Go e a passiva de Kotlin têm efeito zero. O texto curto do Double Callback promete o triplo do real.
- **Para o jogador:** O que a carta diz é o que acontece.
- **Solução:** Dar efeito aos trios, refazer Kotlin e trocar o texto para "chance de causar 50% a mais de dano no turno".
- **Arquivos:** `src/lib/battleConfig.ts`, `src/lib/battleResolver.ts`, `messages/*/gameBattle.json`
- **Pronto quando:** Nenhuma passiva ou sinergia com efeito medido igual a zero; Texto e motor equivalentes.
- **Testes:** Teste de impacto por troca de linguagem: toda passiva acima de +2 pontos.
- **Métrica:** Passivas nulas: 0.
- **Depende de:** — · **Libera:** —

#### GG-BATTLE-007

**Progresso sem vantagem de veterano no Ranked** · P2 · PLANNED · feature · tamanho P · Próximos 90 dias · agente · decisão D-08

- **Por quê:** Com cartas iguais, lealdade máxima vence 87% e, com treino, 95%.
- **Para o jogador:** No Ranked, quem monta melhor vence.
- **Solução:** Lealdade vira cosmética no Ranked e o treino conta até o nível 2. Fora dele, teto de +5% para a lealdade.
- **Arquivos:** `src/lib/battleConfig.ts`, `src/lib/battleService.ts`
- **Pronto quando:** Vantagem máxima de progresso no Ranked até 60% no espelho.
- **Testes:** balanceSim com meta para lealdade.
- **Métrica:** Vitória de veterano contra novato com cartas iguais.
- **Depende de:** — · **Libera:** —

#### GG-ECON-002

**Calendário de login que perdoa** · P2 · READY · feature · tamanho P · Próximos 30 dias · agente

- **Por quê:** Quem entra uma vez por dia com horário variável resgata cerca de 4 vezes por semana, não 7, e perde a sequência quase 3 vezes por mês.
- **Para o jogador:** Voltei um pouco mais cedo e funcionou.
- **Solução:** Resgate após 16 h, janela de 60 h e sequência que pausa em vez de zerar.
- **Alternativa:** Dia no fuso do jogador. Trocar para dia UTC piora para quem joga à noite no Brasil.
- **Arquivos:** `src/lib/loginCalendar.ts`, `src/lib/economyService.ts`
- **Pronto quando:** Uma visita por dia com variação de 1 h resgata 7 vezes por semana.
- **Testes:** loginCalendar.test.ts com horários variáveis.
- **Métrica:** Resgates por semana de quem visita todo dia.
- **Depende de:** — · **Libera:** —

#### GG-ECON-003

**Ligas com propósito** · P2 · PLANNED · feature · tamanho P · Próximos 90 dias · agente

- **Por quê:** Diversity paga mais que o dobro da Open com a mesma dificuldade, e a liga Legendary dá prejuízo a quem acabou de completar o trio.
- **Para o jogador:** Escolher a liga vira escolha.
- **Solução:** Reduzir para 3 ligas com propósito claro (Common, Open e Ranked) e recalibrar os prêmios.
- **Arquivos:** `src/lib/battleConfig.ts`
- **Pronto quando:** Nenhum ciclo com lucro sem limite; Cada liga é a melhor opção para algum tipo de time.
- **Testes:** Simulação de economia por perfil.
- **Métrica:** BITS por hora por liga.
- **Depende de:** `GG-BATTLE-005` · **Libera:** —

### F7. Cartas com história

**Objetivo.** A carta guarda quando foi tirada e quem a pessoa era naquele dia.

**Por quê.** É o valor de coleção que nenhum jogo de personagens fictícios consegue copiar.

#### GG-CARD-004

**Edições e legado** · P2 · PLANNED · feature · tamanho G · Próximos 6 meses · agente

- **Por quê:** Ter alguém antes da fama é um valor que só este jogo pode oferecer.
- **Para o jogador:** Minha Genesis de 2027 mostra os 47 seguidores daquele dia.
- **Solução:** Edição por temporada a partir dos retratos, selo "antes de" quando a pessoa muda de faixa e status de batalha sempre atuais. Uma cópia por edição.
- **Arquivos:** `prisma/schema.prisma`, `src/lib/cardTransfer.ts`
- **Pronto quando:** Edição antiga nunca perde valor nem aparência; Status competitivos iguais entre edições.
- **Testes:** Troca, presente, forja e remoção com edições.
- **Métrica:** Cartas marcadas como favoritas.
- **Risco:** Mexe na regra de uma carta por dev.
- **Depende de:** `GG-CARD-002`, `GG-GROWTH-004` · **Libera:** —

#### GG-COLLECTION-001

**GitDex com conjuntos que terminam** · P2 · PLANNED · feature · tamanho M · Próximos 6 meses · agente

- **Por quê:** O universo é infinito e a tela de cartas abre com estatísticas e uma tabela.
- **Para o jogador:** Vejo minha coleção como álbum e sei o que falta.
- **Solução:** Abrir em grade de cartas, com álbuns de 8 a 12 projetos ligados aos Repos do Dia vencidos, busca por projeto e página pública.
- **Arquivos:** `src/app/collection/CollectionClient.tsx`, `src/lib/collections.ts`
- **Pronto quando:** Primeira tela mostra cartas; Pelo menos 6 álbuns finitos completáveis sem sorte.
- **Testes:** Coleção de 500 cartas no celular.
- **Métrica:** Visitas à coleção por semana.
- **Depende de:** `GG-CARD-003`, `GG-PVE-002` · **Libera:** —

#### GG-PACK-002

**Abrir vários packs sem cansar** · P2 · PLANNED · feature · tamanho M · Próximos 6 meses · agente

- **Por quê:** Cada pack custa de 5 a 7 cliques e o minigame aparece sempre.
- **Para o jogador:** Abro 5 de uma vez e paro só no que importa.
- **Solução:** Abertura de até 5, minigame opcional e desligado depois da primeira vez.
- **Arquivos:** `src/app/inventory/InventoryClient.tsx`, `src/components/HackingMiniGame.tsx`
- **Pronto quando:** 5 packs em até 6 toques; Falha em um não perde os outros.
- **Testes:** Concorrência e devolução parcial.
- **Métrica:** Toques por pack.
- **Depende de:** `GG-INFRA-002` · **Libera:** —

#### GG-CARD-005

**Reivindicar e personalizar a própria carta** · P3 · RESEARCH · feature · tamanho M · Próximos 12 meses · agente

- **Por quê:** Transforma o dev retratado em dono e divulgador.
- **Para o jogador:** Escolho a frase, o projeto em destaque e a moldura.
- **Solução:** Reivindicação por login do GitHub, com frase, projeto e links próprios. Sem vantagem em batalha.
- **Arquivos:** `src/lib/githubLink.ts`
- **Pronto quando:** Só o dono do id edita; Nenhum efeito em status.
- **Testes:** Posse pelo id numérico.
- **Métrica:** Cartas reivindicadas.
- **Depende de:** `GG-CARD-001` · **Libera:** —

### F8. Consolidação e versão 1.0

**Objetivo.** Produto coerente, acessível, testado e operável por uma pessoa.

**Por quê.** Só depois do portão. Antes disso seria polir algo que ninguém usa.

#### GG-QA-002

**Testes de ponta a ponta e de banco no CI** · P2 · PLANNED · debt · tamanho M · Próximos 90 dias · agente

- **Por quê:** São 283 testes de regras puras e nenhum de tela, rota ou banco. As quebras desta auditoria estavam todas na tela.
- **Para o jogador:** Menos regressões.
- **Solução:** Playwright em 375 e 1280 px para visitante, conta nova, pack, batalha e desafio. Postgres descartável no CI para concorrência. Separar testes rápidos e lentos.
- **Arquivos:** `.github/workflows/ci.yml`, `scripts/concurrency-test.ts`
- **Pronto quando:** 5 fluxos cobertos em duas larguras; Concorrência roda em toda PR; Testes rápidos em até 60 s.
- **Métrica:** Regressões que chegam à main.
- **Depende de:** — · **Libera:** —

#### GG-ART-001

**Levar a identidade da carta para o jogo inteiro** · P2 · PLANNED · feature · tamanho G · Próximos 6 meses · agente

- **Por quê:** A carta é ótima; as páginas parecem painel de SaaS, com 6 gradientes e emojis como arte.
- **Para o jogador:** Sinto que abri um jogo.
- **Solução:** Direção "Mesa de Commits": fundo de grafo, painéis chanfrados, uma cor de ação e a mesma carta na batalha.
- **Arquivos:** `src/app/globals.css`, `src/components/`
- **Pronto quando:** Uma só ação primária por tela; Batalha usa a carta do jogo; Sem emoji como arte em telas principais.
- **Testes:** Conferência visual em celular e desktop.
- **Métrica:** Teste de 5 segundos: "é um jogo".
- **Depende de:** — · **Libera:** —

#### GG-AUDIO-001

**Ligar os sons que já existem** · P3 · PLANNED · feature · tamanho P · Próximos 6 meses · agente

- **Por quê:** 17 dos 24 sons estão no projeto e nunca tocam. Não há música.
- **Para o jogador:** Comprar, subir de nível e vencer têm som.
- **Solução:** Ligar os úteis, apagar o resto e criar um tema curto de batalha.
- **Arquivos:** `src/lib/audioManager.ts`, `public/`
- **Pronto quando:** Nenhum arquivo de som sem uso; Som em compra, nível e vitória.
- **Testes:** Mudo e volume respeitados.
- **Depende de:** — · **Libera:** —

#### GG-UI-007

**Acessibilidade em batalha, revelação e login** · P2 · PLANNED · debt · tamanho M · Próximos 6 meses · agente

- **Por quê:** A batalha é muda para leitor de tela, o login não tem rótulos e o minigame ignora "reduzir movimento".
- **Para o jogador:** Mais gente consegue jogar.
- **Solução:** Diálogo com foco, anúncios de turno, rótulos e raridade por forma também na batalha.
- **Arquivos:** `src/components/BattleReplay.tsx`, `src/components/BoosterReveal.tsx`, `src/app/login/page.tsx`
- **Pronto quando:** Fluxo principal completo só com teclado; Resultado da batalha anunciado.
- **Testes:** Teclado, leitor de tela e movimento reduzido.
- **Métrica:** Falhas AA nos fluxos principais: 0.
- **Depende de:** — · **Libera:** —

#### GG-SEC-003

**Pendências de integridade e limites por jogador** · P2 · PLANNED · debt · tamanho M · Próximos 90 dias · agente

- **Por quê:** A revisão defensiva deixou itens P2 em fluxos de batalha, desafio, abertura e conta.
- **Para o jogador:** Regras iguais para todos.
- **Solução:** Seguir a ordem do documento privado. Não descrever detalhes em lugar público antes de corrigir.
- **Arquivos:** `docs/private/SECURITY_AUDIT.md (local, fora do git)`
- **Pronto quando:** Itens P2 do documento privado fechados ou aceitos por escrito.
- **Testes:** Novos cenários em concurrency-test.ts.
- **Métrica:** Itens P2 abertos.
- **Depende de:** — · **Libera:** —

#### GG-CORE-002

**Módulos e colunas JSON** · P3 · PLANNED · debt · tamanho G · Próximos 6 meses · agente

- **Por quê:** Abrir um pack executa de 144 a 169 comandos em 19 a 24 transações, e parte dos dados do jogador é JSON que só cresce.
- **Para o jogador:** Abertura mais rápida.
- **Solução:** Monólito modular por oportunidade. Missões em lote, histórico de fragmentos em tabela e log de batalha compacto.
- **Arquivos:** `src/lib/boosterService.ts`, `src/lib/economyService.ts`, `prisma/schema.prisma`
- **Pronto quando:** Abrir pack com até 40 comandos; Nenhuma coluna JSON sem teto.
- **Testes:** Contagem de comandos por ação no CI.
- **Métrica:** Comandos por pack.
- **Depende de:** — · **Libera:** —

#### GG-ADMIN-002

**Central de Desenvolvimento** · P3 · TESTING · feature · tamanho M · Próximos 6 meses · agente

- **Por quê:** Ver prioridades, dependências e números num lugar só.
- **Para o jogador:** —
- **Solução:** Página local que lê e grava roadmap.json, fora do deploy público.
- **Arquivos:** `docs/architecture/DEV_CENTER.md`, `docs/planning/roadmap.json`
- **Pronto quando:** Editar na tela altera o arquivo; Não existe no site publicado.
- **Testes:** Validar edição local e isolamento. Pendente conferir ausência no site publicado com autorização.
- **Depende de:** — · **Libera:** —

#### GG-ADMIN-003

**Configuração por dados e chaves de emergência** · P3 · PLANNED · feature · tamanho M · Próximos 6 meses · agente

- **Por quê:** Ajustar preço ou desligar uma função exige deploy.
- **Para o jogador:** Ajustes mais rápidos.
- **Solução:** Tabela GameConfig validada, com a constante atual como padrão. Primeiras chaves: visitante, sorteio ao vivo, imagem dinâmica e Repo do Dia.
- **Arquivos:** `src/lib/`
- **Pronto quando:** Desligar uma função sem deploy; Histórico de quem mudou o quê.
- **Testes:** Valor inválido cai no padrão.
- **Depende de:** — · **Libera:** —

### F9. Hackathon

**Objetivo.** Partida longa sem coleção: o Repo do Dia vira uma sequência de fases com escolhas.

**Por quê.** Expansão natural do modo diário, com as mesmas peças.

#### GG-RUN-001

**Modo Hackathon** · P2 · RESEARCH · feature · tamanho G · Próximos 6 meses · agente

- **Por quê:** Partida de 8 a 12 min que não depende da coleção.
- **Para o jogador:** Escolho devs, enfrento 5 repositórios e, a cada vitória, decido entre ferramenta, dev novo ou refatorar.
- **Solução:** Encadear desafios do Repo do Dia com escolha de devs, 12 ferramentas e dívida técnica entre fases.
- **Arquivos:** `docs/experimental/MODES.md`
- **Pronto quando:** 3 estilos de time vencedores diferentes; Partida em até 12 min no celular.
- **Testes:** Simulador de partidas: 20 a 35% de vitória para quem joga bem.
- **Métrica:** Partidas por jogador por semana.
- **Depende de:** `GG-GROWTH-004`, `GG-SYNERGY-001` · **Libera:** `GG-PVP-001`

### F10. Comunidade e operação contínua

**Objetivo.** Calendário leve, social e apoio financeiro.

**Por quê.** Só faz sentido com população.

#### GG-EVENT-001

**Calendário que se monta sozinho** · P3 · IDEA · feature · tamanho P · Próximos 12 meses · agente

- **Por quê:** Uma pessoa não sustenta eventos manuais.
- **Para o jogador:** Semana do Rust, da infraestrutura, dos clássicos.
- **Solução:** Temas da semana escolhem os Repos do Dia, o pack e a Torre a partir de um arquivo.
- **Pronto quando:** 8 semanas configuradas num arquivo só.
- **Depende de:** `GG-PVE-002` · **Libera:** —

#### GG-SOCIAL-001

**Reabrir Liga Dev e ligas privadas** · P3 · IDEA · feature · tamanho M · Próximos 12 meses · agente

- **Por quê:** É o espaço mais vazio do mercado, mas teve zero escalações pagas.
- **Para o jogador:** Liga da minha empresa ou comunidade.
- **Solução:** Só reabrir com pelo menos 50 ativos por semana. Rodada mais curta e retorno diário.
- **Pronto quando:** 10 grupos com 3 ou mais pessoas ativas.
- **Depende de:** `GG-GROWTH-004` · **Libera:** —

#### GG-PVP-001

**Ranked por draft** · P3 · IDEA · feature · tamanho M · Próximos 12 meses · agente

- **Por quê:** Habilidade sem vantagem de coleção.
- **Para o jogador:** Todos escolhem do mesmo conjunto.
- **Solução:** Times gravados de outras pessoas no mesmo draft, com times gerados quando faltar gente.
- **Pronto quando:** Funciona com 5 jogadores na semana.
- **Depende de:** `GG-RUN-001` · **Libera:** —

#### GG-GROWTH-005

**Retrospectiva 2027** · P2 · IDEA · feature · tamanho M · até 2027-12-01 · agente

- **Por quê:** A janela de 2026 já fechou. Dezembro é o pico anual desse tipo de conteúdo.
- **Para o jogador:** Meu ano em cartas.
- **Solução:** Preparar até 01/12/2027, a partir dos retratos de carta.
- **Pronto quando:** No ar no começo de dezembro de 2027.
- **Depende de:** `GG-CARD-002` · **Libera:** —

#### GG-MON-001

**Apoio voluntário e apoiador cosmético** · P3 · RESEARCH · research · tamanho P · Próximos 12 meses · dono · decisão D-10

- **Por quê:** Cobrir a hospedagem sem vender sorte nem pessoas.
- **Para o jogador:** Moldura e tema para o meu álbum.
- **Solução:** Nunca vender packs, BITS, garantia ou itens com nome e rosto de devs. Só depois do portão e de parecer jurídico.
- **Pronto quando:** Parecer jurídico registrado; Plano pago de hospedagem antes do primeiro real.
- **Depende de:** `GG-GROWTH-004` · **Libera:** —

### F11. Expansões e gaveta

**Objetivo.** Ideias boas demais para jogar fora e caras demais para agora.

**Por quê.** Preservadas, sem compromisso.

#### GG-LAB-001

**Modo Startup (empresa offline)** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Tarefa de espera sem decisão. Consome meses e concorre com o ciclo principal. Rever depois de 1.000 ativos por semana.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-002

**Ship It como jogo próprio** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Boa ideia, outro jogo. As melhores partes (prazo, dívida, escopo) entram no Hackathon.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-003

**Mercado e leilão** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Exige população, moderação e combate a fraude. Trocas entre amigos já existem e têm zero uso.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-004

**Guildas e raids** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Precisa de grupos ativos. Um placar comunitário do Repo do Dia testa a vontade antes.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-005

**Cartas vivas com eventos reais** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Selo quando um projeto lança versão ou faz aniversário. Só cosmético, depois das edições.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-006

**Postura com dívida técnica antes da luta** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** Testada em simulação: uma postura domina ou a escolha não muda nada. A dívida entra no Hackathon, entre fases.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —

#### GG-LAB-007

**Aplicativo nas lojas** · ICEBOX · IDEA · idea · tamanho G · Longo prazo · agente

- **Por quê:** A versão instalável da web basta e evita regras de loja.
- **Para o jogador:** —
- **Solução:** Preservada, sem compromisso.
- **Pronto quando:** Só sai da gaveta com evidência de uso.
- **Depende de:** — · **Libera:** —
