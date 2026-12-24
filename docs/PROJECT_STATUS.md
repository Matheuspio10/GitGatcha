# Estado do projeto

> Uma página para quem chega agora. Atualizar ao fim de cada rodada. Última atualização: **24/12/2026**.

| | |
|---|---|
| **No ar** | git-gacha.vercel.app, na PR #89 (24/12/2026) |
| **Fase** | F0 concluída. **F1** pronta, fora dois passos do dono (webhook e restauração). Em andamento: **F2**, a primeira sessão no celular |
| **Jogadores** | 20 contas de março. 1 conta com ação voluntária desde outubro. 0 cadastros novos |
| **Testes** | 337 passam. Tipos e lint limpos |
| **Prazo mais próximo** | **21/02/2027:** sem commits novos, o GitHub pode desativar o backup agendado |

## O que estamos tentando provar

Que alguém volta no dia seguinte por vontade própria. A aposta é o [Repo do Dia](experimental/MODES.md). Até isso ser respondido, nenhum recurso fora do roadmap.

## Próximas cinco tarefas

1. **GG-INFRA-001:** backup que avisa quando falha. **Em teste:** falta o dono ligar o webhook e restaurar um backup com a chave dele ([`backup.md`](backup.md)).
2. **GG-ADMIN-001:** aviso quando algo quebra ([`alerts.md`](alerts.md)). **Em teste:** falta o dono ligar o webhook e um aviso real chegar.
3. **GG-UI-003:** manter o time e a ordem.
4. **GG-BATTLE-001:** primeiras batalhas vencíveis.
5. **GG-BATTLE-002:** stamina que não pune quem quer jogar mais.

Quem volta agora é medido por um comando: [`ANALYTICS.md`](product/ANALYTICS.md#9-painel-semanal).

Lista completa no [Master Roadmap](GIT_GACHA_MASTER_ROADMAP.md).

## Esperando o dono

As decisões D-01 a D-14 estão na tabela do [Master Roadmap](GIT_GACHA_MASTER_ROADMAP.md#decisões-do-dono), cada uma com recomendação. Sem resposta, o trabalho segue com a recomendação, exceto nas duas que esperam o dono. **Aprovadas em 23/12/2026:** missões só dentro do jogo (D-02), prêmio guardado para resgate (D-03, 24/12), Repo do Dia como mecânica central (D-04), pack antes do desafio (D-12), segurança, protótipo e resto da F1 (D-13) e GitHub obrigatório para escalar na Liga Dev (D-14).

| Decisão | O que espera por ela |
|---|---|
| D-01, nome público | Qualquer divulgação |
| D-10, limites da monetização | Qualquer cobrança |

## O que não foi verificado

- Painéis da Vercel e do Neon: plano contratado, consumo e região.
- O jogo em aparelho físico e com leitor de tela.
- Qualquer pessoa de fora jogando.
- Se a diversão do Repo do Dia existe. A simulação só mostra que há decisão.

## Histórico recente

| Data | O quê |
|---|---|
| 23/12/2026 | [Central local](../tools/dev-center/README.md) em TESTING por solicitação do dono. Abra com `npm run central`. F1 e o portão F5 continuam na mesma ordem |
| 23/12/2026 | Missões de atividade no GitHub trocadas por uma missão de time por dia (D-02) |
| 23/12/2026 | PR #82: backup que avisa quando falha e confere se carrega |
| 23/12/2026 | PR #81: Repo do Dia em `/lab/daily-repo`, fora do menu. O dono recusou a primeira versão e aprovou a segunda |
| 23/12/2026 | PR #80: atualização de segurança das dependências. Login real por GitHub e Google conferido pelo dono |
| 23/12/2026 | PR #79: auditoria completa, nova documentação e plano em dados |
| 02/11/2026 | PR #78: página para devs saírem do jogo |

O histórico das PRs #1 a #78 está no [`ROADMAP.md`](../ROADMAP.md).
