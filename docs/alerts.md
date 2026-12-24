# Avisos de falha

> Como o dono fica sabendo que algo quebrou. As mensagens vão para um webhook do Discord. Para ligar, siga [Ligar o webhook](backup.md#ligar-o-webhook-uma-vez-uns-3-minutos). **Sem ele, tudo isto só aparece nos logs da Vercel.**

## O que gera aviso

| O que aconteceu | Mensagem | Limite |
|---|---|---|
| Uma rota ou página falhou (erro 500), ou um pack não achou nenhuma carta (503) | A rota e o tipo do erro | A mesma falha uma vez a cada 6 horas, e no máximo 10 mensagens por hora |
| Uma ou mais etapas da rotina diária falharam | Uma mensagem só, com a lista de etapas. As outras etapas rodam mesmo assim, e a rotina responde erro 500 | Uma por dia |
| A rotina diária não roda por falta do `CRON_SECRET` | O nome da variável | Uma vez a cada 6 horas |
| A reserva de packs ficou com menos de 25 sorteios depois da reposição | Quantos sobraram | Uma por dia |
| O último backup tem mais de 48 horas, ou não existe | A idade do backup | Uma por dia |

A falha do próprio backup vira uma issue no GitHub: veja [`backup.md`](backup.md).

## Como ler o tipo do erro

| Começa com | Onde está o problema |
|---|---|
| `PrismaClient…` | Banco de dados (Neon). Confira se ele está no ar |
| `GitHubUnavailableError` | Limite de uso do GitHub. Costuma passar sozinho |
| `AxiosError … HTTP 401` ou `GitHubAuthError` | O `GITHUB_TOKEN` venceu ou foi revogado. Gere outro e troque na Vercel |
| `EmptyPackError` | O pack não achou nenhuma carta. Ele volta para o inventário |
| Outro | Erro no código. O texto completo está nos logs da Vercel, na mesma hora |

## Regras

- **Nenhum dado de jogador sai do servidor.** A mensagem leva só a rota como está escrita no código (`/api/profile/[username]`) e o tipo do erro. O texto do erro fica no log, porque pode conter nome ou e-mail.
- Toda rota responde falhas por `routeError` (`src/lib/apiResponse.ts`). Um teste em `failureAlert.test.ts` recusa rota que só escreve no log.
- Com o banco fora do ar, o limite passa a valer por servidor, então podem chegar algumas mensagens repetidas.

## O que não gera aviso

- A rotina diária que nem começou, ou que a Vercel interrompeu por tempo. Nada de fora confere isso hoje.
- Uma raridade sem reserva num pack. Isso é comum hoje, e a correção é a GG-INFRA-002.
- O limite de uso do GitHub na reposição da reserva. É esperado, e ela continua no dia seguinte.
