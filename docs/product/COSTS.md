# Custos de operação

> Quanto custa manter o jogo no ar em cada tamanho, o que trava primeiro e quando vale pagar.
> **Data:** 23/12/2026. Preços oficiais lidos nessa data, em dólar de lista e sem impostos.

## O que importa

1. **Dinheiro não é o gargalo.** De 100 a 1.000 jogadores por dia, a conta estimada fica entre R$ 231 e R$ 242 por mês.
2. **O gargalo é a busca do GitHub.** Com um token, ela satura perto de 900 jogadores por dia, se 10% do dia cair na mesma hora. Pagar mais hospedagem não muda esse teto.
3. **No plano grátis, o primeiro limite é o tempo ligado do banco.** O Neon grátis pode estourar já perto de 16 jogadores por dia, se as sessões não se sobrepuserem.
4. **Operar comercialmente custa cerca de R$ 157 a R$ 234 por mês:** Vercel Pro (US$ 20) mais Neon Launch (US$ 7 a 20).
5. **Recomendação:** ficar no grátis enquanto não houver público nem receita. Passar para o pago antes do soft launch (GG-GROWTH-004).

DAU é o número de jogadores ativos no dia. MAU é o número de jogadores ativos no mês.

## Quanto custa hoje

**O plano contratado não foi verificado.** Um comentário no código do cron cita o Vercel Hobby, que é grátis. Isso é indício, não prova. O plano do Neon também não foi conferido.

| Se os planos forem | Conta mensal | Observação |
|---|---:|---|
| Vercel Hobby e Neon Free | R$ 0 | O uso atual, de 1 pessoa ativa, cabe com folga (inferência) |
| Vercel Pro e Neon Launch | a partir de R$ 117 | É a mensalidade do Pro. O Neon Launch não tem mínimo e cobra o uso |

O backup diário roda no GitHub Actions, que é grátis em repositório público. O domínio, se houver, é pago por ano.

**Para o dono conferir nos painéis:** plano da Vercel, plano do Neon, região das funções e do banco, tamanho mínimo do banco (CU) e consumo do último mês em horas de CU, invocações, CPU e tráfego.

## Cenários por número de jogadores

"Hoje" usa o consumo por jogador contado no código: 238 invocações, 2,7 s de CPU e 1.028 comandos SQL por dia. "Depois" é uma **hipótese**: 85 invocações por dia, com GG-INFRA-003 pronta e o log de batalha fora das respostas.

| DAU | Cabe no grátis hoje? | Pago hoje (R$/mês) | Pago depois (R$/mês) | Pago hoje (R$/ano) | Buscas por minuto no pico (limite 30) |
|---:|---|---:|---:|---:|---:|
| 10 | Sim | 157 | 144 | 1.881 | 0,3 |
| 100 | Vercel sim, Neon não | 232 | 231 | 2.781 | 3 |
| 1.000 | Não | 242 | 235 | 2.901 | **33** |
| 10.000 | Não | 997 | 609 | 11.958 | **333** |
| 100.000 | Não | 11.121 | 5.564 | 133.457 | **3.333** |

São estimativas de modelo, não faturas. Em negrito, o que passa do limite de um token. As linhas de 1.000 DAU para cima só existem na prática se o sorteio depender menos da busca do GitHub.

### Custo por jogador e por ação, hoje

| DAU | Por jogador ativo, por mês | Por ação (pack ou batalha) |
|---:|---:|---:|
| 10 | R$ 15,67 | R$ 0,129 |
| 100 | R$ 2,32 | R$ 0,019 |
| 1.000 | R$ 0,24 | R$ 0,0020 |
| 10.000 | R$ 0,10 | R$ 0,0008 |
| 100.000 | R$ 0,11 | R$ 0,0009 |

Com pouca gente, paga-se a mensalidade mínima. A partir de 1.000 DAU, o custo por pessoa quase some.

### 1 milhão de contas cadastradas

Conta parada quase não custa. O que custa é gente jogando. Não há dado do jogo para prever quantas contas ficariam ativas, então a tabela mostra três hipóteses.

| Hipótese de contas ativas no dia | DAU | Pago hoje (R$/mês) | Pago depois (R$/mês) |
|---|---:|---:|---:|
| 0,1% | 1.000 | 242 | 235 |
| 1% | 10.000 | 997 | 609 |
| 10% | 100.000 | 11.121 | 5.564 |

- **Referência de trabalho: 1%.** É hipótese, sem fonte.
- **Guardar as contas soma de R$ 39 a R$ 150 por mês.** São cerca de 19 GB sem imagens de perfil e 73 GB com imagens típicas, já com 2 packs de entrada por conta, a US$ 0,35 por GB.
- **O cadastro trava antes do dinheiro.** Dois packs por conta pedem cerca de 20 milhões de buscas no GitHub. Um token faz no máximo 43.200 por dia, o que daria mais de um ano (inferência, a partir de 10 buscas por pack).

## O que cada orçamento mensal compra

Conversão: US$ 1 = R$ 5,86. Os tetos de DAU vêm do mesmo modelo da tabela acima.

| Orçamento | O que dá para comprar | Até onde vai | O que trava |
|---:|---|---|---|
| **R$ 0** | Vercel Hobby e Neon Free | Cerca de 16 DAU no pior caso do banco. Os outros limites ficam entre 130 e 180 DAU | Horas do banco. Uso só não comercial |
| **R$ 25** | Domínio próprio (.com.br a R$ 40 por ano ou .com a cerca de R$ 69) e uma reserva | Igual ao grátis | No Neon pago, R$ 25 dão 40 CU-h, menos que as 100 do grátis |
| **R$ 50** | Neon Launch com uso baixo, mantendo o Hobby | Cerca de 10 DAU, sem suspensão ao fim da cota | Ainda são menos horas que no grátis. Vale pela garantia, não pela capacidade |
| **R$ 100** | Neon Launch por cerca de 630 das 730 horas do mês, mantendo o Hobby | Perto de 140 DAU, limite de invocações do Hobby | Não paga o Vercel Pro (R$ 117). Continua não comercial |
| **R$ 250** | **Vercel Pro e Neon Launch** | Cerca de 900 DAU | Busca do GitHub. O dinheiro iria até perto de 1.500 DAU |
| **R$ 500** | O mesmo, com folga para pico | O dinheiro iria até cerca de 4.400 DAU hoje e 7.800 depois | Busca do GitHub, a partir de cerca de 900 DAU |
| **R$ 1.000** | O mesmo, com monitoramento pago se o grátis não bastar | O dinheiro iria até cerca de 10.000 DAU hoje e 17.900 depois | Busca do GitHub |
| **Escala comercial** | R$ 5.564 a R$ 11.121 para 100.000 DAU | 100.000 DAU | Sorteio, atendimento e operação por uma pessoa só |

**O salto útil é de R$ 0 para cerca de R$ 250.** Os valores do meio compram garantia ou domínio, quase não compram capacidade. Acima de R$ 250, o próximo real rende mais em trabalho no sorteio do que em servidor.

## O que trava primeiro

| Recurso | Limite | Quando aperta | Tarefa |
|---|---|---|---|
| Horas do Neon grátis | 100 CU-h por mês | Perto de 16 DAU (6,3 CU-h por jogador por mês, sem sessões sobrepostas) | GG-INFRA-003 |
| Tráfego do Neon grátis | 5 GB por mês | Perto de 130 DAU | GG-INFRA-003 |
| Invocações do Vercel Hobby | 1 milhão por mês | Perto de 140 DAU | GG-INFRA-003 |
| CPU do Vercel Hobby | 4 h por mês | Perto de 180 DAU, ou um dia viral sem cache | GG-INFRA-003 |
| **Busca do GitHub** | **30 por minuto por token** | **Perto de 900 DAU** | GG-INFRA-002 |
| Pack de visitante | 120 por hora | Em qualquer pico | GG-INFRA-002 |

- **74% das invocações são consultas de fundo**, principalmente o sino de avisos. Ele consulta o servidor a cada 10 s e não deixa o banco dormir.
- **Somar tokens para passar do limite não é saída.** Os termos do GitHub proíbem compartilhar tokens com esse fim.
- **As saídas são** reserva maior e enchida aos poucos (GG-INFRA-002) e um modo diário que não sorteia pelos packs (GG-PVE-002).
- **O sorteio uniforme continua valendo.** Reduzir custo não autoriza repetir sempre os mesmos devs.

## Quando mudar de plano

```mermaid
flowchart TD
  A["Vercel Hobby + Neon Free (R$ 0)"] --> B{"Vai divulgar ou receber dinheiro?"}
  B -->|"Sim"| E["Vercel Pro + Neon Launch (R$ 157 a 234)"]
  B -->|"Não"| C{"Neon passou de 70 CU-h no mês?"}
  C -->|"Não"| A
  C -->|"Sim"| D["GG-INFRA-003 e, se precisar, Neon Launch"]
  D --> B
  E --> F{"Pico passou de 20 buscas por minuto?"}
  F -->|"Não"| E
  F -->|"Sim"| G["Ampliar a reserva antes de ampliar o servidor"]
```

Os gatilhos de 70 CU-h e 20 buscas por minuto são margens de segurança propostas aqui: cerca de 70% de cada limite.

1. **Antes do soft launch:** Vercel Pro, Neon Launch e alertas ligados. A estimativa da tarefa é de R$ 160 a R$ 240 por mês no período.
2. **Antes de qualquer receita:** Vercel Pro. O Hobby é restrito a uso pessoal ou não comercial. Para doação, não achamos regra oficial atual; ver [MONETIZATION.md](MONETIZATION.md).
3. **Se o portão falhar:** voltar ao grátis, conferindo antes se os dados cabem em 1 GB.

A Vercel tem uma promoção de US$ 10 no primeiro mês até 03/01/2027. Ela inclui um pacote de créditos de IA e renova a US$ 25, não a US$ 20. Só vale a pena se esse pacote for cancelado antes da renovação.

## Um dia viral

Cenário: 100 mil visitas em um dia.

| Medida | Sem cache | Com cache de borda (90%) |
|---|---:|---:|
| Invocações | 0,4 milhão | 0,04 milhão |
| CPU | 13 h | 1,3 h |
| Uso cobrado no Pro | menos de US$ 2 | cerca de US$ 0,20 |
| Cabe nas 4 h de CPU do Hobby? | Não | Sim |

- **O custo é pequeno. A queda é o problema.** No Hobby, passar do limite pode pausar o site, e a volta não é automática.
- **O Hobby também limita o CDN a 1 milhão de requisições por mês.** Dez arquivos por visita já chegam lá (inferência).
- **O que quebra é o jogo, não a página.** Com o teto de 120 packs por hora, no máximo 2.880 visitantes abririam um pack no dia, ou 3% do total.
- **Antes de divulgar:** GG-INFRA-002, GG-INFRA-003 e plano pago.

## Proteções

| Proteção | O que faz | Limite dela |
|---|---|---|
| Vercel Spend Management | Pausa a produção ao atingir o orçamento | Só no Pro. O padrão é só avisar em US$ 200. A pausa precisa ser ligada, e a volta é manual |
| Limite de gasto do Neon | Suspende o banco ao atingir o valor | Só nos planos pagos. Pode levar de 1 a 2 h e não para a cobrança de armazenamento |
| Flat Rate CDN no Pro | Inclui 1 milhão de requisições e 1 TB. Pico isolado não é cobrado | Conferir em Billing se está ligado |
| Auto Approval desligado | Evita assento extra de US$ 20 criado sozinho em repositório privado | Precisa ser desligado à mão |
| Alertas próprios (GG-ADMIN-001) | Avisa o dono quando o cron ou um pack falha | Planejado |
| Chaves de emergência (GG-ADMIN-003) | Desliga sorteio ao vivo, visitante ou imagem sem deploy | Planejado |

**No primeiro dia de plano pago:** orçamento da Vercel em US$ 20 com pausa ligada e limite de gasto no Neon em US$ 25. São sugestões. O orçamento da Vercel conta só o que passa do crédito incluído, então o pior caso fica perto de US$ 65 (R$ 381) no mês, com pequena margem pelo atraso das checagens.

## Alternativas mais baratas

| Opção | Preço de entrada | O que muda | Decisão |
|---|---|---|---|
| Cloudflare Workers no lugar da Vercel | US$ 5 (R$ 29) | 10 milhões de requisições incluídas. Compatibilidade do projeto não testada | Reavaliar acima de 1.000 DAU |
| Railway Hobby | US$ 5 (R$ 29) | Servidor sempre ligado. Memória a US$ 10 por GB por mês, além do que está incluído | Não agora |
| Fly.io com Postgres | US$ 9,39 (R$ 55) no exemplo oficial | Mais operação manual | Não agora |
| Supabase Pro no lugar do Neon | US$ 25 (R$ 147) | 8 GB e backup diário. Custa mais que o Neon neste tamanho | Não |
| Servidor próprio na Hetzner | a partir de € 5,49 (R$ 34) | Dois reajustes em 2026, planos mais baratos indisponíveis, sem data center na América do Sul | Não |

Trocar de fornecedor economizaria, no melhor caso, perto de R$ 90 por mês. Em troca, pede migração e operação. Reduzir consultas de fundo não custa nada e ajuda em qualquer fornecedor.

### Serviços extras que cabem no grátis

| Serviço | Cota grátis | Depois |
|---|---|---|
| Sentry (erros) | 5.000 erros por mês, 1 usuário | US$ 29 por mês |
| PostHog (uso) | 1 milhão de eventos por mês | US$ 0,00005 por evento |
| Resend (e-mail) | 3.000 por mês, 100 por dia | US$ 20 por mês |
| Cloudflare R2 (arquivos) | 10 GB, saída grátis | US$ 0,0185 por GB por mês, a partir de 2027 |

A escolha da ferramenta de medição está em [ANALYTICS.md](ANALYTICS.md).

## Premissas do modelo

- **Câmbio:** PTAX de venda de 22/12/2026, R$ 5,6635, mais 3,5% de IOF. O spread do banco não entra.
- **Pico:** 10% do uso do dia acontece em uma hora.
- **Banco:** 1.000 comandos SQL por segundo por CU, com mínimo de 0,25 CU. Armazenamento de 6 meses de uso.
- **Função:** 26 s de execução por jogador por dia hoje. Região de Washington (iad1).
- **São Paulo sai mais caro na Vercel:** a CPU custa cerca de 73% a mais e a transferência de origem, quase 7 vezes.
- **Uso médio:** 2 packs e 2 batalhas por jogador por dia. É suposição, porque hoje não há público para medir.
- **Fora da conta:** domínio, e-mail, monitoramento, requisições extras de CDN, impostos, arte, advogado, contador e horas de trabalho.

Nada disso foi comparado com os painéis da Vercel e do Neon. **Refazer a tabela com o uso real no fim do primeiro mês do soft launch.**

## Fontes

Todas acessadas em 23/12/2026. Entre parênteses, a data da própria página, quando existe.

- **Vercel:** [Hobby](https://vercel.com/docs/plans/hobby) (12/11/2026), [Pro](https://vercel.com/docs/plans/pro-plan) (14/12/2026), [preços em iad1](https://vercel.com/docs/pricing/regional-pricing/iad1) e [em gru1](https://vercel.com/docs/pricing/regional-pricing/gru1) (14/09/2026), [Flat Rate CDN](https://vercel.com/docs/pricing/flat-rate-cdn) (16/12/2026), [Spend Management](https://vercel.com/docs/spend-management) (16/12/2026), [promoção de fim de ano](https://vercel.com/docs/plans/pro-plan/holiday-bundle) (22/12/2026), [termos](https://vercel.com/legal/terms) (19/10/2026).
- **Neon:** [planos](https://neon.com/docs/introduction/plans) (19/12/2026), [limites de gasto](https://neon.com/docs/introduction/spending-limits) (18/12/2026).
- **GitHub:** [limites da API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [busca](https://docs.github.com/en/rest/search/search), [termos](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (27/04/2026), [cobrança do Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions).
- **Alternativas:** [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/), [R2](https://developers.cloudflare.com/r2/pricing/), [Railway](https://docs.railway.com/pricing/plans), [Fly.io](https://docs.fly.io/about/pricing), [Supabase](https://supabase.com/pricing), [Hetzner](https://www.hetzner.com/cloud/regular-performance/).
- **Serviços:** [Sentry](https://sentry.io/pricing/), [PostHog](https://posthog.com/pricing), [Resend](https://resend.com/pricing).
- **Domínio:** [Registro.br](https://registro.br/dominio/valores/), [Porkbun](https://api.porkbun.com/api/json/v3/pricing/get).
- **Câmbio e imposto:** [PTAX, Banco Central](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/) (22/12/2026), [Decreto 6.306/2007](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6306.htm).

## Ver também

[MONETIZATION.md](MONETIZATION.md) · [ANALYTICS.md](ANALYTICS.md) · [Arquitetura](../architecture/ARCHITECTURE.md) · [Roadmap](../GIT_GACHA_MASTER_ROADMAP.md)
