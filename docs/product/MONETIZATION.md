# Monetização

> Se, quando e como o jogo pode receber dinheiro sem vender sorte nem pessoas.
> **Data:** 23/12/2026. Os cenários de receita são hipóteses. Nada aqui é parecer jurídico ou contábil.

## Decisão

**Nenhuma monetização antes do portão do soft launch e de um parecer jurídico.** Depois disso, começar por apoio voluntário e, em seguida, por um plano de apoiador só cosmético.

- **Estado:** recomendação ao dono, registrada em D-10, ainda sem resposta.
- **Tarefa:** GG-MON-001, em pesquisa, depois de GG-GROWTH-004.
- **Motivo principal:** o jogo tem 20 contas, nenhum cadastro novo desde março e 1 pessoa ativa. Não há receita a capturar. Há retorno a provar.
- **Mesmo com 1.000 jogadores por mês, o cenário base empata com a hospedagem.**

## O que nunca será vendido

| Nunca vender | Por quê |
|---|---|
| Packs | O sorteio é uniforme e igual para todos. Pagar por sorteio de pessoas reais contraria o espírito do jogo |
| BITS, ou qualquer coisa que dê BITS | BITS compram packs. Vender um é vender o outro |
| Sorte, garantia de Legendary ou chance maior | Mesma razão |
| Stamina, fragmentos, treino, preço menor na Forja ou prioridade em troca | Vira vantagem em batalha |
| Carta, moldura ou arte ligada ao nome ou ao rosto de um dev | A pessoa não é mercadoria |
| Dados, perfis ou relatórios sobre devs | As regras do GitHub proíbem vender informação pessoal obtida dele |
| Entrada paga em liga ou desafio, e prêmio em dinheiro | Mantém o jogo longe de aposta |

**Regra prática:** o que se vende é sobre **quem paga**, nunca sobre **quem está na carta**.

A lei brasileira reforça essa linha. A Lei 15.211/2025 restringe caixas de recompensa em jogos de acesso provável por menores, e a definição legal fala em aquisição mediante pagamento. O alcance exato para moeda ganha jogando é pergunta para advogado.

## Ordem dos passos

```mermaid
flowchart LR
  P["Portão: D1 ≥ 20% e D7 ≥ 6%"] --> J["Parecer jurídico"]
  J --> H["Hospedagem em plano pago"]
  H --> D["Passo 1: apoio voluntário"]
  D --> A["Passo 2: apoiador cosmético"]
  A --> E["Passo 3: edições com adesão"]
  E --> S["Passo 4: patrocínio de temporada"]
```

| Passo | Só começa quando | O que é | Limite |
|---|---|---|---|
| **0. Agora** | — | Publicar a regra: "não vendemos cartas, packs, BITS nem vantagem" | Sem loja, sem anúncio |
| **1. Apoio voluntário** | Portão vencido, parecer registrado, Vercel Pro ativo, privacidade e termos no ar (GG-SEC-002) | GitHub Sponsors ou Pix, com distintivo de apoiador e página pública de custos | Nenhum benefício de jogo |
| **2. Apoiador cosmético** | Cerca de 1.000 MAU e D30 de 3% em 2 turmas seguidas | Assinatura com moldura do perfil, tema do álbum, fundo de batalha e estatísticas do próprio jogador | Nenhum efeito em batalha |
| **3. Edições para eventos e comunidades** | Um grupo interessado e ligas privadas reabertas (GG-SOCIAL-001) | Liga ou desafio fechado, só com cartas de quem aderiu | Adesão de cada pessoa. Nunca usar para avaliar funcionário |
| **4. Patrocínio** | 5.000 MAU ou evento com data | Uma marca por temporada, com rótulo claro | A marca não aparece ligada a nenhum dev. Sem sorteio de prêmio |

- **D30 de 3% é meta ambiciosa.** Fica acima dos 25% melhores jogos de celular na amostra da GameAnalytics (1,6% a 1,8%).
- **O jogo não promete datas.** Cada passo depende do anterior.
- **Se o portão falhar, este documento fica parado.**
- **Critério de parada do passo 2:** menos de 0,1% dos jogadores do mês assinando após 3 meses, com pelo menos 1.000 MAU. Nesse caso, voltar ao apoio voluntário.

## Modelos comparados

Notas de 1 a 5, em que 5 é melhor para o projeto. São julgamento, não medição.

| Modelo | Confiança | Justiça no jogo | Independe de nomes e rostos | Simplicidade legal | Pouco esforço | Total | Decisão |
|---|---:|---:|---:|---:|---:|---:|---|
| Grátis | 5 | 5 | 3 | 4 | 5 | **22** | Manter agora |
| Apoio voluntário | 5 | 5 | 3 | 4 | 5 | **22** | Passo 1 |
| Temas de perfil e álbum | 4 | 5 | 4 | 4 | 3 | **20** | Conteúdo do passo 2 |
| Assinatura de apoiador | 4 | 5 | 4 | 3 | 3 | **19** | Passo 2 |
| Edições com adesão | 4 | 5 | 5 | 3 | 2 | **19** | Passo 3 |
| Cosmético avulso | 4 | 5 | 3 | 3 | 2 | **17** | Só do jogador, com preço fixo e sem sorteio |
| Patrocínio de evento | 3 | 4 | 3 | 2 | 3 | **15** | Passo 4 |
| Passe de temporada | 3 | 3 | 3 | 3 | 1 | **13** | Adiar. Exige conteúdo contínuo e cria pressão de tempo |
| Licenciar o motor | 3 | 5 | 2 | 2 | 1 | **13** | Só o motor, sem cartas de pessoas |
| Expansões pagas | 2 | 1 | 1 | 1 | 2 | **7** | Não fazer |
| Packs pagos | 1 | 1 | 1 | 1 | 4 | **8** | Proibido pela regra do jogo |

Nota 1 em confiança ou simplicidade legal elimina o modelo, qualquer que seja o total.

**Anúncio programático também está fora.** Um jogo social na web relatou US$ 1.279,55 em 3 meses, com 50 a 130 mil jogadores por mês. São de US$ 3,30 a US$ 8,50 por mês para cada mil jogadores (inferência).

## Cenários de receita

**Tudo nesta seção é hipótese.** Serve para decidir prioridade, não para prever caixa.

### Premissas, como parcela dos jogadores do mês

| Premissa | Conservador | Base | Otimista |
|---|---:|---:|---:|
| Fazem doação | 0,05% de US$ 5 | 0,2% de US$ 5 | 0,4% de US$ 6 |
| Assinam o plano de US$ 4 | 0,1% | 0,5% | 1,5% |
| Compram cosmético avulso | 0,1% de US$ 5 | 0,3% de US$ 6 | 1,0% de US$ 7 |
| Patrocínio por mês (1 mil / 10 mil / 100 mil MAU) | US$ 0 / 0 / 500 | US$ 0 / 250 / 1.500 | US$ 100 / 750 / 4.000 |
| Edições por mês (1 mil / 10 mil / 100 mil MAU) | US$ 0 / 0 / 250 | US$ 0 / 150 / 1.000 | US$ 50 / 600 / 4.000 |

- **Não achamos fonte que meça essas taxas em jogo parecido.** A referência mais próxima é de aplicativos de jogos por assinatura: mediana de 1% das instalações pagando em 35 dias. A base é outra, então não dá para comparar direto.
- **Taxas de pagamento:** 6,5% mais US$ 0,50 por transação de jogador, e 6,5% nas edições.
- **Hospedagem:** tabela "pago hoje" de [COSTS.md](COSTS.md), supondo que 10% dos jogadores do mês entram a cada dia.
- **Câmbio da receita:** R$ 5,66 por dólar, sem IOF.

### Resultado por mês

| MAU | DAU suposto | Cenário | Receita bruta (US$) | Taxas (US$) | Hospedagem (R$) | **Sobra (R$)** |
|---:|---:|---|---:|---:|---:|---:|
| 1.000 | 100 | Conservador | 12 | 2 | 232 | **−178** |
| | | Base | 48 | 8 | 232 | **−6** |
| | | Otimista | 304 | 28 | 232 | **1.332** |
| 10.000 | 1.000 | Conservador | 115 | 20 | 242 | **296** |
| | | Base | 880 | 91 | 242 | **4.227** |
| | | Otimista | 2.890 | 284 | 242 | **14.517** |
| 100.000 | 10.000 | Conservador | 1.900 | 216 | 997 | **8.540** |
| | | Base | 7.300 | 877 | 997 | **35.380** |
| | | Otimista | 23.400 | 2.711 | 997 | **116.175** |

A sobra **não** desconta impostos, contador, advogado, arte, divulgação nem horas de trabalho. A tabela soma os quatro passos e o cosmético avulso, que só existiriam depois de todas as condições acima.

### O que os cenários dizem

- **1.000 MAU:** o jogo talvez pague a própria hospedagem. Não justifica loja nem empresa.
- **10.000 MAU:** no cenário base, 45% da receita vem de poucas empresas. Perder um contrato muda o mês.
- **100.000 MAU:** seria renda real, mas é pouco provável com um público só de desenvolvedores (inferência). Também exige resolver o limite de busca do GitHub.
- **O que mais pesa é gente voltando,** não preço. Dobrar a conversão com 1.000 jogadores rende dezenas de dólares.

**Conta para lembrar:** cobrir R$ 232 de hospedagem pede cerca de 10 doações de US$ 5 ou 13 assinaturas de US$ 4 por mês, já com taxas.

## Preços sugeridos para testar

| Oferta | Preço | Referência |
|---|---|---|
| Apoiador, exterior | US$ 4 por mês ou US$ 36 por ano | Board Game Arena: US$ 5 por mês, US$ 42 por ano |
| Apoiador, Brasil por Pix | R$ 14,90 por mês ou R$ 129 por ano | Hipótese |
| Edição para comunidade, até 50 pessoas | Grátis no piloto, depois R$ 300 a R$ 800 | Hipótese |
| Edição para conferência, 3 dias | R$ 1.500 a R$ 5.000 | Cotas da Python Sul 2026: R$ 2.000 a R$ 15.000 |

**Preferir o plano anual.** No Paddle, a taxa de 5% mais US$ 0,50 leva 17,5% de uma cobrança de US$ 4 e 6,4% de uma de US$ 36.

## Canais disponíveis no Brasil

| Canal | Taxa | Atende o Brasil? | Uso sugerido |
|---|---|---|---|
| **GitHub Sponsors** | 0% de contas pessoais, até 6% de organizações | Sim | Doação do exterior. Pede contribuição a código aberto, por isso depende da licença (D-11) |
| **Pix por Stripe** | 1,19% | Sim, com CPF ou CNPJ | Apoio no Brasil |
| **Pix por Mercado Pago** | 0,99% | Sim | Alternativa ao Stripe |
| **Cartão nacional por Stripe** | 3,99% mais R$ 0,39 | Sim | Assinatura no Brasil |
| **Ko-fi** | 0% a 5%, mais Stripe ou PayPal | Provável | Alternativa simples |
| **Open Collective** | 4% a 10% do anfitrião fiscal | Possível | Se a transparência pública for prioridade |
| **Paddle** | 5% mais US$ 0,50 | Não está na lista de excluídos | Assinatura internacional. Pedir aprovação da categoria antes de integrar |
| Polar | — | Não paga no Brasil e não aceita doação | Descartado |
| Stripe Managed Payments | — | Não atende vendedor no Brasil | Descartado |
| Lemon Squeezy | — | Sem cadastro novo, encerra em 31/03/2027 | Descartado |

O Paddle vende em nome próprio e recolhe o imposto sobre consumo no exterior. Sem esse tipo de serviço, vender para fora pode criar obrigação fiscal em outros países.

**Combinação sugerida:** GitHub Sponsors para o exterior e Pix para o Brasil. Paddle só com volume de assinaturas.

## Antes do primeiro real

1. Portão do soft launch vencido (GG-GROWTH-004, D-06).
2. Parecer jurídico registrado. As perguntas estão em [PRIVACY_AND_LICENSING.md](PRIVACY_AND_LICENSING.md).
3. Vercel Pro ativo. O plano Hobby é só para uso pessoal ou não comercial. A página oficial não trata mais de doações, então a recomendação é migrar antes de pedir apoio.
4. Privacidade, termos e contato publicados (GG-SEC-002).
5. Nome público decidido (GG-CORE-001).
6. Conversa com contador. Perguntas a levar:
   - Doação sem contrapartida e apoio com benefício têm o mesmo tratamento?
   - Qual CNAE usar? Os de desenvolvimento de software não aparecem na lista do MEI que consultamos.
   - A partir de que receita compensa abrir empresa?
   - Como tratar venda feita por intermediário estrangeiro?
7. Regra de reembolso escrita. O Código de Defesa do Consumidor dá 7 dias de arrependimento em compra à distância.

## Fontes

Todas acessadas em 23/12/2026.

- **Retenção e conversão:** [GameAnalytics 2026](https://investgame.net/wp-content/uploads/2026/01/2026-01-27-2026-mobile-pc-benchmarks_compressed.pdf), [RevenueCat 2026](https://www.revenuecat.com/state-of-subscription-apps), [relato do jogo web com anúncios](https://dev.to/yitao/post-mortem-how-my-web-game-hit-130k-mau-with-0-marketing-and-survived-an-adsense-ban-883).
- **Preços de referência:** [Board Game Arena](https://forum.boardgamearena.com/viewtopic.php?p=215420) (02/06/2025), [Python Sul 2026](https://sul.python.org.br/documents/plano-de-patrocinio-pt-br.pdf).
- **Canais:** [GitHub Sponsors](https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors), [Stripe Brasil](https://stripe.com/br/payments/pricing), [Mercado Pago](https://www.mercadopago.com.br/ferramentas-para-vender/check-out), [Ko-fi](https://ko-fi.com/pricing), [Open Collective](https://documentation.opencollective.com/why-open-collective/pricing), [Paddle, preços](https://www.paddle.com/pricing), [Paddle, países](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle), [Paddle, usos aceitos](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle), [Polar, países](https://polar.sh/docs/merchant-of-record/supported-countries), [Polar, usos aceitos](https://polar.sh/legal/acceptable-use-policy), [Stripe Managed Payments](https://docs.stripe.com/payments/managed-payments/eligibility), [Lemon Squeezy](https://docs.lemonsqueezy.com/help/getting-started/fees).
- **Regras:** [termos da Vercel](https://vercel.com/legal/terms) (19/10/2026), [uso aceitável do GitHub](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) (01/12/2026), [Lei 15.211/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm), [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm), [Resolução CGSN 140/2018](https://www.legisweb.com.br/legislacao/?id=360430) (cópia de terceiro).
- **Câmbio:** [PTAX, Banco Central](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/) (22/12/2026).

## Ver também

[COSTS.md](COSTS.md) · [PRIVACY_AND_LICENSING.md](PRIVACY_AND_LICENSING.md) · [GROWTH.md](GROWTH.md) · [Packs e economia](../systems/PACKS_AND_ECONOMY.md) · [Roadmap](../GIT_GACHA_MASTER_ROADMAP.md)
