# Protocolo para agentes de desenvolvimento

Vale para qualquer agente ou modelo que trabalhe neste repositório. Converse com o dono em **português**. Código e comentários em inglês. Textos do jogo nos dois idiomas (`messages/en` e `messages/pt-BR`).

## Leia primeiro, nesta ordem

1. [`docs/PROJECT_STATUS.md`](docs/PROJECT_STATUS.md): onde estamos, em uma página.
2. [`docs/planning/roadmap.json`](docs/planning/roadmap.json): **a fonte do plano**. A versão legível é o [Master Roadmap](docs/GIT_GACHA_MASTER_ROADMAP.md), que é gerado.
3. O documento do sistema que você vai tocar (índice em [`docs/README.md`](docs/README.md)).
4. [`ROADMAP.md`](ROADMAP.md), seções "Ambiente", "Regras de ouro" e "Lições". O resto é histórico das PRs #1 a #78.

## Regras que não se quebram

1. **Sorteio uniforme.** Dentro do filtro do pack, todo dev da raridade tem a mesma chance. Os testes de `devSampler.test.ts` precisam passar.
2. **BITS só por `addBits` e `spendBits`.** Moeda e JSON do jogador só dentro de `withUserLock`. Nada de rede dentro da trava.
3. **Produção só com OK do dono**, a cada vez, para escrever **ou ler**. Local usa a branch `dev` do Neon.
4. **Nunca** passe uma URL de banco real em `--shadow-database-url`. Migrações são aditivas.
5. **Merge só com OK do dono e CI verde.** Uma rodada = uma branch + uma PR em português.
6. **O repositório é público.** Nada de dado de jogador, credencial ou detalhe de falha. O que for sensível vai para `docs/private/`, que fica fora do git.
7. **Nenhuma recompensa por atividade no GitHub** (commit, PR, issue, comentário, estrela).
8. **Nenhum recurso novo fora do roadmap** antes do portão da fase F5.
9. **Não invente resultado.** Teste que não rodou, tela que não abriu e número sem fonte são ditos como tal.

## Antes de implementar

1. Pegue a próxima tarefa liberada: menor `order` aberto com dependências `DONE`.
2. Leia o código atual. O documento pode estar velho; o código manda.
3. Procure risco para dados existentes e para quem já joga.
4. Confirme os critérios de aceitação e como vai testar.
5. Decisão de produto sem resposta não trava a rodada: use a recomendação registrada em `decisions`, avise e siga. Exceções que esperam o dono: D-01 (nome), D-10 (monetização) e tudo que for irreversível ou escrever em produção.

## Depois de implementar

1. `npx tsc --noEmit`, `npm run lint`, `npm test`. Se tocou em BITS, packs, trocas ou batalha: `npm run test:concurrency` com o servidor de dev.
2. Abra a tela em 375 px e em 1280 px, nos dois idiomas.
3. Atualize `docs/planning/roadmap.json` (estado, `updatedAt`) e rode `npm run roadmap`.
4. Atualize o documento do sistema e o `docs/PROJECT_STATUS.md`.
5. Decisão nova de produto: entra em `decisions` do JSON. Decisão técnica duradoura: nova ADR em `docs/decisions/`.
6. Diga o que ficou de fora e qual é a próxima tarefa.

`DONE` só com **todos** os critérios de aceitação cumpridos e conferidos. Trabalho parcial fica em `IN_PROGRESS` ou `TESTING`, com uma linha sobre o que falta.

## Comandos

| Comando | Para quê |
|---|---|
| `npm run dev -- -p 3005` | Servidor local (configuração `gitgacha-dev`) |
| `npm test` | Regras puras, sem banco. A parte do simulador e do sorteio é lenta |
| `npm run test:concurrency` | Corridas reais, só na branch `dev` |
| `npm run roadmap` | Valida o plano e gera o Markdown |
| `node --import tsx scripts/balance-sim.ts` | Relatório de equilíbrio |

## Central local

Após as leituras iniciais, veja [o manual](tools/dev-center/README.md). Rode `npm run central:status`, `npm run central:next` e `npm run central:cli -- show ID` para conferir decisões e dependências. Consulte sistemas com `npm run central:cli -- docs`. A central é opcional e o JSON continua oficial. Use o patch com revisão do manual ou edite o plano e regenere o Markdown. Registre evidências públicas, atualize a documentação e confira `npm run central:validate`. Bugs, descobertas privadas e a próxima ação ficam nos registros locais ou em `npm run central:cli -- note ID "texto"`. Nunca publique relatórios privados. Ao mudar a central rode também `npm run central:test`.
