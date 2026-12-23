# Medição: gente, funil e portão

> O que medir, como, e que número manda seguir ou parar. 23/12/2026. Tarefa GG-ANALYTICS-001.

## 1. O erro que este documento existe para evitar

O projeto acreditava ter de 11 a 13 jogadores ativos por semana. A conta usava "quem mexeu em BITS". Os Sprints pagam sozinhos, então contas paradas apareciam como ativas. Olhando só ações voluntárias, havia **uma** conta.

**Regra:** atividade é algo que a pessoa **fez**. Pagamento recebido, defesa automática e carta atualizada não contam.

## 2. Números que importam

| Papel | Métrica | Definição |
|---|---|---|
| **North Star** | **WAC3** | Pessoas por semana que terminam o Repo do Dia em 3 ou mais dias diferentes |
| Até ele existir | Ciclo estratégico semanal | Pessoas que, na mesma semana, ganharam carta, mudaram o time e lutaram |
| Aquisição | Visita que vira carta | Visitantes que veem a própria carta ou abrem um pack |
| Ativação | Primeiro desafio | Visitantes que terminam um Repo do Dia ou uma batalha |
| Retorno | D1, D7, D30 | Voltaram **e fizeram algo** 1, 7 e 30 dias depois |
| Divulgação | Visitas por link compartilhado | Chegadas com indicador ÷ compartilhamentos |
| Saúde | Erros por mil ações; pessoas barradas por limite | Meta de barrados sem alternativa: zero |

**O que não prova diversão:** tempo de sessão, packs abertos, BITS acumulados, total de contas.

## 3. Linha de base

| Medida | Valor em 23/12/2026 |
|---|---:|
| Contas | 20 |
| Cadastros desde abril | 0 |
| Contas com ação voluntária desde 13/10 | 1 |
| Repo do Dia concluídos | não existe |

**Retorno da leva de março**, calculado por cartas e batalhas numa cópia de outubro do banco:

| Retorno | Pessoas | Taxa | Margem de 95% |
|---|---:|---:|---|
| No dia seguinte | 7 de 20 | 35% | 18 a 57% |
| Depois de 7 dias ou mais | 5 de 20 | 25% | 11 a 47% |
| Depois de 30 dias ou mais | 1 de 20 | 5% | 1 a 24% |

Leitura com cuidado: o grupo era pequeno, provavelmente de conhecidos (inferência), e cartas trocadas ou juntadas podem ter mudado de data. O que fica claro é a queda: quase ninguém passou de um mês.

## 4. Eventos

Uma tabela `ProductEvent`: `id`, `name`, `userId` ou `anonId`, `props` (JSON pequeno), `createdAt`. Sem IP, sem texto livre, sem login do GitHub digitado. Expurgo em 180 dias.

| Evento | Quando | Campos | Pergunta |
|---|---|---|---|
| `session_start` | Primeira visita do dia | `locale`, `device` | Quem volta? |
| `landing_view` | Visitante abre página pública | `page`, `src` | De onde vêm? |
| `own_card_preview` | Prévia mostrada | `result` | A porta de entrada funciona? |
| `daily_started` | Primeira escolha no desafio | `date` | Quem tenta? |
| `daily_finished` | Resultado final | `date`, `solved`, `attempts` | Quem termina? |
| `guest_pack_opened` | Pack de visitante | `result` | Quantos barramos? |
| `signup_completed` | Apelido escolhido | `provider`, `src` | O que converte? |
| `pack_opened` | Abertura | `pack_id`, `source` | Ritmo do ciclo |
| `team_changed` | Time salvo diferente | `swapped` | Há estratégia? |
| `battle_finished` | Fim | `mode`, `won` | Qual modo é usado? |
| `share_clicked` | Compartilhar | `kind`, `channel` | O que se espalha? |
| `blocked` | Limite ou erro visível | `code`, `route` | Onde perdemos gente? |

Começar por `session_start`, `landing_view`, `signup_completed`, `battle_finished` e `share_clicked`. Os do desafio e da prévia entram junto com cada recurso.

**Privacidade.** `anonId` é aleatório, vive num cookie próprio e aparece na política de privacidade. Relatórios são sempre agregados. Recortes por idioma, aparelho ou origem com menos de 5 pessoas não são publicados. Regras gerais em [`PRIVACY_AND_LICENSING.md`](PRIVACY_AND_LICENSING.md).

## 5. Funil

```mermaid
flowchart LR
  A["Visita"] --> B["Vê a própria carta"]
  B --> C["Termina um desafio"]
  C --> D["Compartilha"]
  C --> E["Cria conta"]
  C --> F["Volta amanhã"]
  D --> A
```

Metas iniciais e plano de divulgação em [`GROWTH.md`](GROWTH.md).

## 6. Consultas

Somente leitura e agregadas. As três foram executadas na branch `dev` em 23/12/2026. Rodar em produção exige OK do dono, a cada vez.

### Atividade real

```sql
SELECT date_trunc('week', "createdAt")::date AS semana,
       COUNT(DISTINCT "userId")::int AS com_qualquer_linha,
       COUNT(DISTINCT "userId") FILTER (WHERE "reason" IN
         ('sprint_reward', 'league_reward', 'season_reward'))::int AS com_pagamento_automatico,
       COUNT(DISTINCT "userId") FILTER (WHERE "reason" IN
         ('pack_purchase', 'forge', 'stamina_recover', 'league_entry', 'mission', 'daily_login',
          'github_link', 'share_bonus', 'onboarding', 'tower_reward', 'card_training', 'card_gift',
          'challenge_stake'))::int AS com_acao
FROM "BitsTransaction"
GROUP BY 1 ORDER BY 1;
```

`battle_reward`, `level_up`, `achievement`, `referral`, `rank_promotion`, `challenge_payout`, `card_trade`, os reembolsos e os saldos iniciais ficam de fora porque podem cair na conta de quem não agiu. Batalhas são contadas pela tabela `Battle`.

### Funil de conta nova

```sql
SELECT COUNT(*)::int AS contas,
  COUNT(*) FILTER (WHERE u."hasSetupProfile")::int AS escolheu_nome,
  COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "UserCard" c
    WHERE c."userId" = u."id" AND c."edition" = 'standard'))::int AS tem_carta,
  COUNT(*) FILTER (WHERE (SELECT COUNT(*) FROM "UserCard" c
    WHERE c."userId" = u."id" AND c."in_active_team") >= 3)::int AS time_salvo,
  COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "Battle" b
    WHERE b."challengerId" = u."id" AND b."status" = 'COMPLETED'))::int AS batalhou,
  COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "Battle" b
    WHERE b."challengerId" = u."id" AND b."status" = 'COMPLETED'
      AND b."createdAt" < u."createdAt" + interval '24 hours'))::int AS batalhou_em_24h,
  COUNT(*) FILTER (WHERE EXISTS (SELECT 1 FROM "Account" a
    WHERE a."userId" = u."id" AND a."provider" = 'github'))::int AS conectou_github
FROM "User" u
WHERE u."createdAt" >= '2026-10-13';
```

### Retorno por semana de cadastro

```sql
WITH acao AS (
  SELECT "challengerId" AS uid, "createdAt" AS ts FROM "Battle"
  UNION ALL
  SELECT "userId", "createdAt" FROM "UserCard" WHERE "edition" = 'standard'
  UNION ALL
  SELECT "userId", "createdAt" FROM "BitsTransaction" WHERE "reason" IN
    ('pack_purchase', 'forge', 'stamina_recover', 'league_entry', 'mission', 'daily_login',
     'github_link', 'share_bonus', 'onboarding', 'tower_reward', 'card_training', 'card_gift',
     'challenge_stake')
), dias AS (
  SELECT DISTINCT u."id" AS uid,
         FLOOR(EXTRACT(EPOCH FROM (a.ts - u."createdAt")) / 86400)::int AS d
  FROM "User" u JOIN acao a ON a.uid = u."id"
  WHERE a.ts >= u."createdAt"
), base AS (
  SELECT u."id" AS uid, date_trunc('week', u."createdAt")::date AS coorte,
         FLOOR(EXTRACT(EPOCH FROM ((NOW() AT TIME ZONE 'UTC') - u."createdAt")) / 86400)::int AS idade
  FROM "User" u
)
SELECT coorte, COUNT(*)::int AS contas,
  COUNT(*) FILTER (WHERE idade >= 2 AND EXISTS
    (SELECT 1 FROM dias x WHERE x.uid = base.uid AND x.d = 1))::int AS voltou_d1,
  COUNT(*) FILTER (WHERE idade >= 8 AND EXISTS
    (SELECT 1 FROM dias x WHERE x.uid = base.uid AND x.d = 7))::int AS voltou_d7,
  COUNT(*) FILTER (WHERE idade >= 8 AND EXISTS
    (SELECT 1 FROM dias x WHERE x.uid = base.uid AND x.d >= 7))::int AS voltou_d7_ou_depois,
  COUNT(*) FILTER (WHERE idade >= 31 AND EXISTS
    (SELECT 1 FROM dias x WHERE x.uid = base.uid AND x.d >= 30))::int AS voltou_d30_ou_depois
FROM base GROUP BY 1 ORDER BY 1;
```

Conta como retorno só ação com data. Visita sem ação aparece quando `session_start` existir.

### WAC3, para quando o Repo do Dia existir

Não executada: a tabela `DailyRepoResult` ainda é proposta, em [`MODES.md`](../experimental/MODES.md).

```sql
SELECT semana, COUNT(*)::int AS wac3
FROM (
  SELECT date_trunc('week', "date")::date AS semana, COALESCE("userId", "anonId") AS pessoa
  FROM "DailyRepoResult"
  GROUP BY 1, 2
  HAVING COUNT(DISTINCT "date") >= 3
) t
GROUP BY 1 ORDER BY 1;
```

## 7. Ler amostra pequena

Faixa de 95% de confiança (Wilson) para o mesmo resultado em grupos diferentes:

| Pessoas | Observado 6% | Observado 10% | Observado 20% | Observado 35% |
|---:|---|---|---|---|
| 50 | 2 a 16% | 4 a 21% | 11 a 33% | 23 a 49% |
| 100 | 3 a 12% | 6 a 17% | 13 a 29% | 26 a 45% |
| 200 | 3 a 10% | 7 a 15% | 15 a 26% | 29 a 42% |
| 300 | 4 a 9% | 7 a 14% | 16 a 25% | 30 a 41% |

- Com menos de 50 pessoas, conte pessoas, não porcentagens, e converse com elas.
- Não compare duas versões com menos de 300 pessoas em cada uma. Escolha uma e observe.
- Olhe a semana inteira. Um dia bom depois de um post não é retenção.

## 8. Portão de decisão (D-06)

**Quem conta:** pessoas de fora que terminaram o primeiro Repo do Dia. Mínimo de 100. Conhecidos do dono ficam de fora.

| Resultado | Decisão |
|---|---|
| D1 ≥ 20% **e** D7 ≥ 6% | Seguir para as fases F6 e F7 |
| D1 de 10 a 20%, ou D1 bom com D7 abaixo de 6% | Uma iteração, com uma hipótese escrita, e medir de novo |
| D1 < 10% | Parar de adicionar recursos |

Com 100 pessoas, um D1 observado de 20% pode ser, de verdade, de 13 a 29%. Por isso o portão tem três saídas, e o motivo dito pelas pessoas pesa junto com o número.

## 9. Painel semanal

Um comando, sete linhas: pessoas com ação, novas, D1, D7, desafios terminados, compartilhamentos e barradas. Se uma linha não muda decisão nenhuma por um mês, ela sai.
