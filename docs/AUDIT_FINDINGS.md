# Registro de achados da auditoria

> Evidência, causa, impacto e solução de cada problema relevante, lidos no commit `075c6ea` em 23/12/2026. Retrato do dia: não atualizar. O estado de cada tarefa vive em [`planning/roadmap.json`](planning/roadmap.json).

São 57 registros, depois de juntar repetidos. Cada um passou por um segundo revisor que tentou derrubá-lo: nenhum foi refutado e vários foram corrigidos. **Quando houver "Correção", ela vale mais que o texto acima dela.** Achados de integridade e segurança não aparecem aqui, porque o repositório é público: ver GG-SEC-003.

Gravidade: P0 crítica, P1 essencial, P2 alto impacto, P3 complementar. Esforço: P uma rodada, M de duas a quatro, G cinco ou mais.

| # | Achado | Grav. | Tarefa |
|---:|---|---|---|
| 1 | [Não há como ver a própria carta sem login, e a página pública dá 404 para quase todo dev](#achado-1) | P1 | GG-GROWTH-002 |
| 2 | [No pico, o visitante 121 da hora é barrado e perde as tentativas do dia sem ganhar nada](#achado-2) | P1 | GG-INFRA-002 |
| 3 | [Calendário de login pune quem entra uma vez por dia: 24 h corridas com janela de 48 h](#achado-3) | P1 | GG-ECON-002 |
| 4 | [Oponentes da liga padrão são fortes demais para quem começa](#achado-4) | P1 | GG-BATTLE-001 |
| 5 | [Quem volta depois de uma pausa não recebe nada e não consegue abrir um pack](#achado-5) | P1 | GG-ECON-001 |
| 6 | [Stamina derruba a 2ª batalha seguida e a tela informa o limite errado](#achado-6) | P1 | GG-BATTLE-002 |
| 7 | ['Lutar de novo' volta com o time e a stamina do carregamento da página](#achado-7) | P1 | GG-UI-003 |
| 8 | [O sino consulta o servidor a cada 10 segundos mesmo com a aba oculta e mantém o banco ligado](#achado-8) | P1 | GG-INFRA-003 |
| 9 | [Não há medição de produto nem rastreio de erros](#achado-9) | P1 | GG-ANALYTICS-001 |
| 10 | [No celular não dá para pausar, acelerar nem pular o replay de batalha](#achado-10) | P1 | GG-UI-001 |
| 11 | [Convites se perdem no cadastro: link de desafio e convite de liga terminam na Loja](#achado-11) | P1 | GG-GROWTH-001 |
| 12 | [A página inicial não mostra o jogo, e o link principal não tem imagem de prévia](#achado-12) | P1 | GG-UI-004 |
| 13 | [Quem esquece a senha perde a conta](#achado-13) | P1 | GG-SEC-002 |
| 14 | [Nenhum canal alcança o jogador fora do app](#achado-14) | P1 | GG-GROWTH-004 |
| 15 | [Forja cobra pela raridade atual e entrega a carta gravada, que pode ser de outra raridade](#achado-15) | P2 | GG-PACK-001 |
| 16 | [Carta ligada ao login: quem assume um login antigo assume a carta](#achado-16) | P2 | GG-CARD-001 |
| 17 | [Uma linha global por dev, sem histórico: outro jogador ou um visitante muda a carta de todos](#achado-17) | P2 | GG-CARD-002 |
| 18 | [Pack canadense entrega muitos californianos; Índia e Alemanha também têm intrusos](#achado-18) | P2 | GG-PACK-001 |
| 19 | [O cron para no primeiro limite de busca e deixa o pack do visitante por último](#achado-19) | P2 | GG-INFRA-002 |
| 20 | [Sem GitHub, o pack entrega cartas fora do tema e não avisa](#achado-20) | P2 | GG-INFRA-002 |
| 21 | [Falhas do GitHub e cache cheio são tratados como dev inexistente](#achado-21) | P2 | GG-INFRA-002 |
| 22 | [Carta viva e mercado da Liga não acompanham o crescimento do catálogo](#achado-22) | P2 | GG-SOCIAL-001 |
| 23 | [Erro em uma organização do Big Tech derruba a reposição de todos os packs](#achado-23) | P2 | GG-ADMIN-001 |
| 24 | [Selo '≥1 Rare' não garante nada a mais, e preços não refletem as chances](#achado-24) | P2 | GG-PACK-001 |
| 25 | [Diversity domina Open e Balanced; a liga Legendary é armadilha para iniciante](#achado-25) | P2 | GG-ECON-003 |
| 26 | [Fragmentos vêm quase só do drop de 15%, não das repetidas que o jogo anuncia](#achado-26) | P2 | GG-COLLECTION-001 |
| 27 | [Sprints e Liga Dev pagam sem o jogador entrar no jogo](#achado-27) | P2 | GG-ECON-001 |
| 28 | [Progressão de força e de nível acaba cedo; Legendary deixa de ser especial](#achado-28) | P2 | GG-CARD-004 |
| 29 | [Rival secreto transforma ordem e tipos em sorte](#achado-29) | P2 | GG-BATTLE-005 |
| 30 | [A ordem do time não é salva, e o defensor de Ranked luta em ordem arbitrária](#achado-30) | P2 | GG-UI-003 |
| 31 | [Lealdade cria vantagem de veterano maior que uma raridade inteira](#achado-31) | P2 | GG-BATTLE-007 |
| 32 | [Kotlin não tem efeito, e Go, Rust e PHP quase não têm](#achado-32) | P2 | GG-BATTLE-006 |
| 33 | [O número PWR engana, sobretudo na Liga Balanced](#achado-33) | P2 | GG-BATTLE-004 |
| 34 | [A tela de resultado não explica por que se ganhou ou perdeu](#achado-34) | P2 | GG-BATTLE-004 |
| 35 | [Treino e lealdade são invisíveis no montador e incoerentes no replay](#achado-35) | P2 | GG-BATTLE-004 |
| 36 | [Replay padrão dura quase 3 minutos sem nenhuma decisão](#achado-36) | P2 | GG-BATTLE-003 |
| 37 | [Abrir um pack executa 144 a 169 comandos SQL em 19 a 24 transações](#achado-37) | P2 | GG-CORE-002 |
| 38 | [Páginas e imagens públicas de carta não têm cache](#achado-38) | P2 | GG-INFRA-003 |
| 39 | [O log completo da batalha trafega sem necessidade](#achado-39) | P2 | GG-INFRA-003 |
| 40 | [Consultas que crescem com o jogo inteiro](#achado-40) | P2 | GG-CORE-002 |
| 41 | [Serviços com banco e telas não têm teste automático](#achado-41) | P2 | GG-QA-002 |
| 42 | [O dia 1 mostra todos os sistemas ao mesmo tempo](#achado-42) | P2 | GG-UI-005 |
| 43 | [A carta do próprio jogador entra na conta sem ninguém avisar](#achado-43) | P2 | GG-CARD-003 |
| 44 | [Abrir packs exige 5 a 7 cliques cada, sem opção de abrir vários](#achado-44) | P2 | GG-PACK-002 |
| 45 | [Avisos de conquista e subida de nível estragam a revelação das cartas](#achado-45) | P2 | GG-UI-006 |
| 46 | [No replay, vida, nocaute e placar mudam antes do golpe aparecer](#achado-46) | P2 | GG-UI-006 |
| 47 | [No celular, montar o time é um vai e vem de ~1.000 px, e a coleção abre como tabela](#achado-47) | P2 | GG-COLLECTION-001 |
| 48 | [O jogo não explica, na hora, por que a carta é rara nem por que a batalha foi ganha](#achado-48) | P2 | GG-CARD-003 |
| 49 | [Falhas de acessibilidade na batalha, no minigame e no login](#achado-49) | P2 | GG-UI-007 |
| 50 | [Links compartilhados e README não identificam quem trouxe a pessoa](#achado-50) | P2 | GG-GROWTH-003 |
| 51 | [Desafiante e quem pede amizade não são avisados da resposta](#achado-51) | P2 | GG-GROWTH-001 |
| 52 | [Sinergias por família funcionam; a postura Ship/Balanced/Refactor não](#achado-52) | P3 | GG-SYNERGY-001 |
| 53 | [O backup diário pode esgotar sozinho o tráfego do Neon](#achado-53) | P3 | GG-CORE-002 |
| 54 | [Cada carga de página leva 117 KB de textos e a foto do jogador embutida](#achado-54) | P3 | GG-CORE-002 |
| 55 | [Não existe central de desenvolvimento, backlog estruturado nem feature flag](#achado-55) | P3 | GG-ADMIN-002 |
| 56 | [Fora da carta, o visual parece painel de SaaS e muda a cada página](#achado-56) | P3 | GG-ART-001 |
| 57 | [Resultado da primeira escalação demora de 7 a 14 dias](#achado-57) | P3 | GG-SOCIAL-001 |

## Achado 1

**Não há como ver a própria carta sem login, e a página pública dá 404 para quase todo dev**

Gravidade P1 · esforço M · tarefa GG-GROWTH-002 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** src/app/page.tsx:28-41 só tem entrar, cadastrar e pack grátis. src/app/card/[login]/page.tsx:35 chama notFound() quando getShareCard (src/lib/shareCard.tsx:27-29) não acha a linha no banco. Não existe not-found.tsx. src/app/api/forge/search/route.ts:14-15 exige sessão e src/proxy.ts protege /forge.
- **Causa provável:** As páginas públicas só leem a tabela Card; nenhuma consulta o GitHub para um login novo.
- **Impacto técnico:** As peças já existem (fetchGitHubUserStats, CardArt, isDevRemoved, rateLimit, GithubCache), mas não estão ligadas para visitantes.
- **Impacto no jogador:** O gancho mais forte do jogo, ver a si mesmo como carta, fica escondido atrás do cadastro. Quem tenta /card/meu-login encontra uma 404 sem convite.
- **Solução:** Campo de @ na página inicial com prévia da carta, sem criar linha em Card. Cache de 24 h no banco, limite por IP, teto global próprio, respeito ao DevRemoval e botão para entrar com GitHub e ficar com a Signature. Usar a mesma prévia em /card/<login> desconhecido.
- **Pronto quando:** Um visitante sem conta digita um login válido que não está no banco e vê a carta. Um login removido ou inexistente mostra uma mensagem clara. A segunda consulta ao mesmo login não chama o GitHub e nenhuma linha é criada em Card.
- **Depende de:** Teto global de chamadas para visitantes; conferência do DevRemoval

## Achado 2

**No pico, o visitante 121 da hora é barrado e perde as tentativas do dia sem ganhar nada**

Gravidade P1 · esforço M · tarefa GG-INFRA-002 · checagem: confirmado · reúne 4 achados

- **Evidência e arquivos:** src/app/api/guest-pack/route.ts:29-32: conta primeiro 3 por IP em 24 h e só depois o teto global de 120 por hora. src/lib/rateLimit.ts:31-47 incrementa mesmo quando recusa. A mensagem é messages/en/apiErrors.json:5, com a espera em segundos.
- **Causa provável:** O contador do IP sobe antes da checagem global e não é devolvido em recusa nem em falha do sorteio (503).
- **Impacto técnico:** A vazão máxima é de 2.880 packs por dia; atender 100 mil visitantes levaria cerca de 35 dias. O teto de 120 já consome cerca de 2.700 a 3.500 das 5.000 chamadas core por hora.
- **Impacto no jogador:** O visitante lê 'tente de novo em até 3.600 s'. Depois de 3 cliques, o IP fica bloqueado até a meia-noite UTC. Redes de empresa, faculdade e celular dividem as mesmas 3 tentativas.
- **Solução:** Checar o teto global antes do IP e só gastar a tentativa quando o pack for entregue. Manter um estoque grande de cartas sorteadas só para o visitante. Ao esgotar, mostrar outra experiência (prévia da própria carta ou cadastro com pack garantido) em vez de erro.
- **Pronto quando:** Com o teto global cheio, cinco cliques não reduzem a cota do IP. O 121º visitante vê uma alternativa útil. O estoque do visitante cobre pelo menos 1.000 packs sem chamar o GitHub.
- **Depende de:** Reposição da reserva respeitando a cota de busca

## Achado 3

**Calendário de login pune quem entra uma vez por dia: 24 h corridas com janela de 48 h**

Gravidade P1 · esforço P · tarefa GG-ECON-002 · checagem: confirmado em parte

- **Evidência e arquivos:** src/lib/loginCalendar.ts:9-11 e 38-47; claimDailyReward em src/lib/economyService.ts:220-240. Funções reais: resgate 01/12 20:00, 02/12 19:50 bloqueado, 03/12 20:05 volta ao dia 1. Simulação de 70 mil dias com desvio de 15 min a 3 h: 4,4 resgates por semana, 105 BITS/dia (ideal 190), 1,5 dia-7 por mês (ideal 4,3), 2,8 sequências perdidas por mês.
- **Causa provável:** A espera é medida a partir do último resgate, não por dia de calendário. As missões já usam dia UTC (missionUtils.ts:103), então as duas mecânicas diárias seguem relógios diferentes.
- **Impacto técnico:** Mudança pequena em lógica pura. Os testes de loginCalendar.test.ts que fixam 24 h e 48 h precisam mudar junto.
- **Impacto no jogador:** O jogador fiel, que entra todo dia mais ou menos na mesma hora, perde quase metade da recompensa e vê a sequência zerar sem ter faltado. A contagem regressiva na loja só ajuda quem volta no mesmo dia.
- **Solução:** Permitir um resgate por dia UTC (utcDayStart) e manter a sequência se o último resgate foi ontem. Dar um dia de tolerância por ciclo para casuais.
- **Pronto quando:** Teste: uma sessão por dia às 20 h com variação de ±3 h resulta em 7 resgates por semana e nenhuma sequência perdida; faltar dois dias seguidos ainda zera.
- **Correção:** Manter o achado e trocar o conserto. Para sessões às 23 h UTC (20 h em Brasília), a regra de 1 resgate por dia UTC dá 6,06 resgates por semana e 4,0 sequências perdidas por mês com desvio de 1 h; com desvio de 3 h, dá 5,36 e 7,0, pior que hoje (3,1). Uma espera de cerca de 16 h com janela de cerca de 60 h dá 7,00 e 6,80 resgates por semana, sem perdas. Outra opção é usar o fuso do jogador. O critério de aceite proposto falharia com o próprio conserto se as 20 h forem no horário de Brasília.

## Achado 4

**Oponentes da liga padrão são fortes demais para quem começa**

Gravidade P1 · esforço M · tarefa GG-BATTLE-001 · checagem: confirmado em parte · reúne 3 achados

- **Evidência e arquivos:** src/app/battle/BattleClient.tsx:76 abre em OPEN; sampleOpponentCandidates em src/lib/battleService.ts:62-89 sorteia uniforme na tabela Card. LIVE_RARITY_MIX (balanceSim.ts:380): 147 C, 125 U, 35 R, 182 E, 229 L. Com o resolver real: 3 Common 7%, Common+Uncommon+Rare 20%, 3 Rare 39% na Open. Melhor trio só com o pack inicial: 31%; com 2 packs: 44%.
- **Causa provável:** O oponente do computador não considera a força do jogador nem o nível. A tabela Card tem proporção de Epic e Legendary muito acima da que os packs geram hoje.
- **Impacto técnico:** Exige outro critério de amostragem, como faixa de poder ou raridade média próxima à do time.
- **Impacto no jogador:** O passo de onboarding 'lute sua primeira batalha' tende a terminar em derrota pagando 10 BITS. É compatível com as zero batalhas em 14 dias do ROADMAP, mas essa ligação é inferência.
- **Solução:** Na Open, sortear oponentes com raridade média próxima à do time do jogador e facilitar as primeiras batalhas. Alternativa rápida: abrir a Arena na Common League quando o time couber.
- **Pronto quando:** No simulador, o melhor trio de 1 a 2 packs vence entre 55% e 70% das cinco primeiras batalhas; times de 3 Legendary ficam abaixo de 80% na Open.
- **Depende de:** Rever junto com os prêmios por liga e o bônus de zebra.
- **Correção:** O melhor trio do pack inicial vence 36,0% ±1,3 (não 31%). Com 2 packs, vence 56,8% ±1,4 (não 44%) e já está na meta proposta. O resultado depende muito do mix registrado: 54% se metade da tabela tivesse a proporção dos packs e 72% no mix puro dos packs. Isso precisa ser conferido no banco antes de calibrar. O passo da primeira batalha paga +200 BITS ganhando ou perdendo (onboarding.ts:38), além dos 10 da derrota. Juntar com battle#1.

## Achado 5

**Quem volta depois de uma pausa não recebe nada e não consegue abrir um pack**

Gravidade P1 · esforço M · tarefa GG-ECON-001 · checagem: confirmado em parte

- **Evidência e arquivos:** src/lib/loginCalendar.ts:44-47 devolve dia 1 (100 BITS) após 48 h. Pack normal mais barato: 250 (packDefinitions.ts:100); Junk Drawer: 150. Busca por comeback, winback e bem-vindo de volta em src e messages: nenhum resultado.
- **Causa provável:** Não existe recompensa nem tela de retorno. O onboarding roda uma vez só.
- **Impacto técnico:** Precisa de uma regra de inatividade (por exemplo, pela data do último resgate) e de um item de inventário com origem própria.
- **Impacto no jogador:** A base de cerca de 20 pessoas que não volta é o maior problema do produto. Quem aparece com saldo baixo encontra 100 BITS e nada para abrir.
- **Solução:** Ausência de 7 dias ou mais: dar 1 pack e um resumo do que mudou (cartas que ficaram mais fortes, evento da semana). Limitar a uma vez a cada 30 dias.
- **Pronto quando:** Conta sem resgate há 7 dias recebe um pack ao entrar, uma única vez por janela, e a origem fica registrada no inventário.
- **Depende de:** Melhor junto com o conserto do calendário de login.
- **Correção:** Quem volta não encontra nenhuma recepção nem recompensa própria. Só fica sem abrir pack quem gastou todo o saldo, não tem pack guardado e não aparece nos Sprints. A lacuna de produto continua importante. Um resumo do que rendeu durante a ausência aproveitaria os BITS que o jogo já paga.

## Achado 6

**Stamina derruba a 2ª batalha seguida e a tela informa o limite errado**

Gravidade P1 · esforço P · tarefa GG-BATTLE-002 · checagem: confirmado em parte

- **Evidência e arquivos:** src/lib/battleResolver.ts:203-217 corta ATK e DEF: x0,90 com stamina até 80, x0,75 até 60, x0,60 até 40, x0,40 até 20. Medido em times da mesma raridade (n=14.680): 49,7% na 1ª batalha, 31,5% na 2ª, 11,9% na 3ª, 2,8% na 4ª e 0,2% na 5ª. Em Ranked com coleção de 30 (n=2.272): 49,2%, 22,8%, 4,0%, 0%. A tela de resultado (messages/pt-BR/battle.json, results.fatigued) diz que cartas com menos de 60 sofrem penalidade; o selo 'Cansada' em TeamBuilderUI.tsx:360, 456 e 843 também usa < 60.
- **Causa provável:** A penalidade incide em ATK e DEF ao mesmo tempo, então o efeito se multiplica: -10% nos dois já custa cerca de 18 pp. Os textos usam um limite diferente do motor.
- **Impacto técnico:** A regra existe em dois lugares (battleResolver.ts e staminaUtils.ts) e a tela usa um terceiro limite, fixo.
- **Impacto no jogador:** O jogador perde na 2ª e na 3ª batalha sem entender o motivo. O rodízio não resolve: o 2º trio mais forte, descansado, vence só 13,3% em Ranked. Recuperar o trio custa 300 BITS, e uma vitória em Open paga 50.
- **Solução:** Tirar a penalidade das duas ou três primeiras batalhas, ou reduzi-la para 2% a 5%, e deixar a stamina limitar a recompensa em vez da força. Usar getStaminaMultiplier em todos os textos e selos e no motor.
- **Pronto quando:** Teste do simulador: a 3ª batalha seguida do mesmo time em jogo igual vence pelo menos 40%. Nenhum texto cita um limite diferente do usado no motor.
- **Depende de:** Decisão do dono sobre a nova curva
- **Correção:** A 2ª batalha seguida cai de cerca de 50% para 31%, e a mensagem e o selo usam <60 em vez de 80. O montador mostra os atributos reduzidos, mas só com dados recarregados. O 2º trio descansado vence 13% em Ranked, mas 55% em Open na mesma simulação, então o rodízio ajuda contra o computador. Esperar 6 minutos depois da 1ª batalha já devolve a força cheia, e ninguém avisa.

## Achado 7

**'Lutar de novo' volta com o time e a stamina do carregamento da página**

Gravidade P1 · esforço P · tarefa GG-UI-003 · checagem: confirmado · reúne 3 achados

- **Evidência e arquivos:** BattleClient.tsx:248-265 troca o montador pelo replay; ao voltar, TeamBuilderUI.tsx:1316-1327 recria os slots a partir de userCards, que vem do servidor e nunca é atualizado (não há router.refresh em src/app/battle). Lido no código, não testado no navegador.
- **Causa provável:** O estado do time vive no componente desmontado, e as cartas não são recarregadas depois da batalha.
- **Impacto técnico:** A tela mostra stamina 100 e ATK cheio enquanto o servidor usa os valores reais.
- **Impacto no jogador:** Quem montou o primeiro time nesta visita encontra slots vazios ao clicar em lutar de novo. Quem já tinha time não vê que as cartas cansaram, justamente quando a chance de vitória cai.
- **Solução:** Guardar o time em BattleClient e atualizar as cartas depois de cada batalha, com router.refresh ou com a stamina devolvida pela API.
- **Pronto quando:** Depois de uma batalha, o mesmo time aparece montado, na mesma ordem e com a stamina atual.

## Achado 8

**O sino consulta o servidor a cada 10 segundos mesmo com a aba oculta e mantém o banco ligado**

Gravidade P1 · esforço P · tarefa GG-INFRA-003 · checagem: confirmado em parte

- **Evidência e arquivos:** src/components/NotificationBell.tsx:82 usa setInterval de 10 s sem checar visibilidade; cada chamada faz 3 consultas e lê a lista inteira de notificações (api/notifications/route.ts:24-55). O saldo, em Navbar.tsx:69-83, já para com a aba oculta.
- **Causa provável:** Polling curto para mostrar avisos rápido, sem a regra de visibilidade usada no saldo.
- **Impacto técnico:** 8 invocações e 20 SQL por minuto visível: 74% das invocações do caso base (estimado). O Neon só dorme após 5 min sem consulta; no plano Free, 100 CU-h a 0,25 CU dão 13,3 h ligadas por dia, e uma aba esquecida passa disso. Plano e CU mínimo não verificados.
- **Impacto no jogador:** Se a cota do banco acabar, o jogo inteiro sai do ar até virar o mês ou alguém trocar de plano.
- **Solução:** Parar com a aba oculta, usar 60 s com a aba visível, atualizar ao voltar o foco e após ações, e juntar saldo, notificações e recompensas pendentes numa rota só.
- **Pronto quando:** Aba oculta gera zero requisições; aba visível gera no máximo 1 por minuto fora de ações do jogador.
- **Correção:** Navegadores reduzem timers de abas ocultas (no Chrome, a cerca de 1 por minuto depois de alguns minutos) e o celular suspende a aba. Ainda assim, uma chamada por minuto basta para impedir o Neon de dormir. O risco de suspensão do banco é condicional ao plano; a correção é pequena e vale antes de qualquer pico.

## Achado 9

**Não há medição de produto nem rastreio de erros**

Gravidade P1 · esforço M · tarefa GG-ANALYTICS-001 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** package.json e src não têm analytics nem Sentry; só console.*. User não guarda último acesso. O sorteio de reserva vazia só gera console.warn (boosterService.ts:321-324). O ROADMAP lista Sentry como pendente.
- **Causa provável:** O projeto avançou por features; a observabilidade ficou no backlog.
- **Impacto técnico:** Falhas viram linhas de log que duram 1 hora no plano Hobby. Não há como calibrar capacidade nem comparar versões.
- **Impacto no jogador:** Ninguém sabe em que passo os ~20 jogadores param: 0 batalhas em 14 dias e 0 escalações em 3 rodadas seguem sem explicação.
- **Solução:** Tabela AnalyticsEvent com track() dentro de after(), 8 eventos do funil e limpeza em 90 dias; rastreio de erros; consulta semanal de retenção com BitsTransaction e Battle.
- **Pronto quando:** É possível responder com uma consulta quantos visitantes passaram por /try, cadastro, primeiro pack, primeira batalha e volta no dia seguinte.
- **Depende de:** Rever a política de privacidade; rastreio de erros externo exige conta do dono

## Achado 10

**No celular não dá para pausar, acelerar nem pular o replay de batalha**

Gravidade P1 · esforço P · tarefa GG-UI-001 · checagem: confirmado

- **Evidência e arquivos:** src/components/BattleReplay.tsx:989-1064: 3 cartas fixas de 80 px (w-20) + até 5 botões na mesma linha, sem quebra, dentro de raiz `fixed inset-0 overflow-hidden` (746). Medido com o componente real: em 375 px, Pausar x=400-438, Velocidade 444-478, Pular 484-518; em 430 px, Velocidade e Pular continuam fora. Captura: nota da auditoria
- **Causa provável:** A barra foi desenhada para desktop e o overflow-hidden escondeu o vazamento, então a checagem de 'sem rolagem lateral em 375 px' não o pegou.
- **Impacto técnico:** Afeta batalha rápida, Torre, desafio e a página pública /replay/<id>.
- **Impacto no jogador:** Quem luta no celular assiste a ~3 min por batalha ou recarrega a página e perde a tela de resultado. É o ciclo principal do jogo.
- **Solução:** No celular, pôr os controles em uma linha própria acima das cartas (ou reduzir as cartas para ~48 px) e deixar Pular sempre visível, com texto e 44 px de altura.
- **Pronto quando:** Em 320, 375 e 430 px os botões Pausar, Velocidade e Pular ficam inteiros na tela e funcionam ao toque, na Arena e em /replay/<id>.

## Achado 11

**Convites se perdem no cadastro: link de desafio e convite de liga terminam na Loja**

Gravidade P1 · esforço P · tarefa GG-GROWTH-001 · checagem: confirmado · reúne 4 achados

- **Evidência e arquivos:** src/app/challenge/[id]/page.tsx: os botões apontam para /login?register=true e /login sem callbackUrl. src/components/SetupProfileModal.tsx:69 sempre faz router.push('/store'), mesmo quando o login trouxe callbackUrl (ex.: /league?join=CODIGO, enviado pelo proxy).
- **Causa provável:** O destino não é passado na página de desafio e é sobrescrito no modal de apelido.
- **Impacto técnico:** Anula o callbackUrl que o login já trata com segurança (callbackPath.ts).
- **Impacto no jogador:** O amigo convidado cria a conta e não encontra o desafio, que expira em 24 h. É o principal canal de crescimento de uma base de ~20 pessoas.
- **Solução:** Passar callbackUrl nos dois botões; no modal de apelido, ficar na página atual (só router.refresh). Quem aceita desafio sem 3 cartas deve abrir o pack inicial e voltar ao desafio.
- **Pronto quando:** Conta nova criada a partir de /challenge/<id> ou /league?join=X termina na página do convite após escolher o apelido.

## Achado 12

**A página inicial não mostra o jogo, e o link principal não tem imagem de prévia**

Gravidade P1 · esforço P · tarefa GG-UI-004 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** src/app/page.tsx:19-41: logo, frase e 3 botões; 'Abra um pack grátis' é o 3º e o único só com contorno. src/app/layout.tsx:29-39 sem openGraph; não existe src/app/opengraph-image, embora card, u e replay tenham.
- **Causa provável:** A página é anterior ao pack de visitante e ao visual novo das cartas.
- **Impacto técnico:** Mudança isolada, com os componentes Card e PackArt já prontos.
- **Impacto no jogador:** Quem chega não vê que devs reais são cartas. O link compartilhado no X ou no Discord sai sem imagem.
- **Solução:** Pôr 3 a 5 cartas reais e o pack na primeira dobra, com 'Abrir pack grátis' como botão principal e login discreto. Criar opengraph-image da página inicial.
- **Pronto quando:** Em 375 px a primeira tela mostra ao menos uma carta e o botão do pack grátis em destaque; o link raiz gera prévia com imagem.
- **Depende de:** Escolher cartas de devs que não pediram remoção

## Achado 13

**Quem esquece a senha perde a conta**

Gravidade P1 · esforço M · tarefa GG-SEC-002 · checagem: confirmado

- **Evidência e arquivos:** src/app/login/page.tsx não tem 'esqueci a senha' e não há rota de redefinição em src/app/api/auth. O registro grava o e-mail como digitado (register/route.ts:51-54) e o login busca igual, sem normalizar (auth.ts:48-49).
- **Causa provável:** Login por e-mail feito sem envio de mensagens nem verificação.
- **Impacto técnico:** Redefinir exige um provedor de e-mail; normalizar exige checar duplicatas existentes.
- **Impacto no jogador:** Em um jogo com base que não volta, senha esquecida ou maiúscula diferente encerra a relação com o jogador.
- **Solução:** Normalizar o e-mail para minúsculas no registro e no login. Criar redefinição por link ou, no curto prazo, destacar GitHub e Google e avisar que não há recuperação.
- **Pronto quando:** 'Nome@x.com' e 'nome@x.com' entram na mesma conta; existe um caminho de recuperação na tela de login.
- **Depende de:** Provedor de e-mail do dono

## Achado 14

**Nenhum canal alcança o jogador fora do app**

Gravidade P1 · esforço P · tarefa GG-GROWTH-004 · checagem: confirmado

- **Evidência e arquivos:** package.json não tem biblioteca de e-mail nem de push; a busca por service worker, web push, Discord e .ics não achou uso no código. O único aviso é o sino (src/lib/notifications.ts:47), consultado a cada 10 s com o app aberto (src/components/NotificationBell.tsx:82).
- **Causa provável:** As rodadas priorizaram modos de jogo; a PWA foi feita sem service worker por decisão da PR #53.
- **Impacto técnico:** Fim de temporada, resultado da Liga e desafio recebido só existem dentro do jogo.
- **Impacto no jogador:** Quem saiu nunca fica sabendo que há Torre nova, desafio ou prêmio. Não há motivo externo para voltar.
- **Solução:** 1) Webhook de Discord no cron existente, com o tema da semana e o campeão da Torre. 2) Card do README com elo, andar da Torre e temporada. 3) E-mail semanal com consentimento e descadastro. 4) Web push para desafio recebido.
- **Pronto quando:** Toda segunda sai uma mensagem automática com o tema e o campeão; jogador com consentimento recebe no máximo 1 e-mail por semana e consegue sair com um clique.
- **Depende de:** Servidor de Discord do dono; provedor e domínio de e-mail; revisão de LGPD.

## Achado 15

**Forja cobra pela raridade atual e entrega a carta gravada, que pode ser de outra raridade**

Gravidade P2 · esforço P · tarefa GG-PACK-001 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** src/app/api/forge/invoke/route.ts:40 calcula o preço com stats.rarity ao vivo; :58-62 reaproveita a carta existente sem atualizar; :88 responde com ...stats ao vivo. Custos em src/lib/forgeService.ts: Epic 250 fragmentos e 3.000 BITS, Legendary 500 e 8.000.
- **Causa provável:** O preço e a revelação usam o GitHub ao vivo, mas a posse aponta para a linha global antiga. A carta viva não corrige raridade, por decisão (src/lib/livingCards.ts:62-66).
- **Impacto técnico:** A resposta da API não corresponde ao que foi gravado para o jogador.
- **Impacto no jogador:** O jogador pode pagar por uma Legendary, ver uma Legendary na revelação e achar uma Epic na coleção. O contrário também acontece: pagar barato por uma carta gravada mais rara.
- **Solução:** Usar uma única fonte: se a carta já existe, cobrar e mostrar a raridade gravada na busca e na invocação. A alternativa é atualizar a carta na mesma operação, mas isso muda a carta dos outros donos.
- **Pronto quando:** Teste com carta gravada Epic e perfil ao vivo Legendary: preço mostrado, preço cobrado, carta revelada e carta na coleção têm a mesma raridade.
- **Depende de:** Decisão do dono sobre qual raridade vale

## Achado 16

**Carta ligada ao login: quem assume um login antigo assume a carta**

Gravidade P2 · esforço M · tarefa GG-CARD-001 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** prisma/schema.prisma: Card.githubUsername @unique, sem coluna de id do GitHub. src/lib/livingCardService.ts:64-75 busca só pelo login e grava nome, foto e bio. src/lib/githubService.ts:98-109 recebe o id e DevStats o descarta.
- **Causa provável:** O id numérico, que é estável, não é guardado na carta.
- **Impacto técnico:** Quem renomeia ganha uma segunda carta se for sorteado de novo, e a antiga congela. A Signature de quem renomeou também congela, porque o prêmio só roda em linkAccount (src/lib/auth.ts:151-156).
- **Impacto no jogador:** A carta de um dev querido pode virar a de um desconhecido, com o rosto e o nome de outra pessoa. É raro hoje, mas grave quando acontece.
- **Solução:** Criar Card.githubId único, preencher a partir do avatar com githubIdFromAvatar (src/lib/devRemoval.ts:24-27) e conferir na API. Buscar por id nas atualizações, trocar o login quando ele mudar e recusar a atualização se o id não bater.
- **Pronto quando:** Teste: mesmo login com id diferente não altera a carta; mesmo id com login novo atualiza a carta existente em vez de criar outra. Todas as cartas com avatar numérico ficam com githubId.
- **Depende de:** Migração e tratamento de cartas duplicadas já existentes

## Achado 17

**Uma linha global por dev, sem histórico: outro jogador ou um visitante muda a carta de todos**

Gravidade P2 · esforço M · tarefa GG-CARD-002 · checagem: confirmado

- **Evidência e arquivos:** src/lib/boosterService.ts:370-384 sobrescreve a carta inteira. src/lib/boosterService.ts:116 e src/lib/guestPack.ts:61 tratam a reserva como dado fresco, embora ela possa ter 7 dias (src/lib/boosterReserve.ts:20). src/lib/githubLink.ts:37-42 faz o mesmo na Signature.
- **Causa provável:** UserCard aponta para a carta compartilhada e nada guarda o estado anterior.
- **Impacto técnico:** Uma linha antiga da reserva pode desfazer uma atualização mais nova da carta viva. Sem retratos, edições não podem ser reconstruídas depois.
- **Impacto no jogador:** Uma Legendary pode virar Epic, ou perder status, porque outra pessoa abriu um pack. A wiki avisa em parte, mas também diz que os status só sobem.
- **Solução:** Não sobrescrever quando o dado for mais velho que profileUpdatedAt. Gravar CardSnapshot antes de cada mudança e guardar em UserCard o retrato do momento em que a carta foi tirada. Decidir se um sorteio alheio pode rebaixar cartas já possuídas.
- **Pronto quando:** Teste: uma linha da reserva com 6 dias não altera uma carta atualizada há 3. Toda mudança de raridade ou status deixa um retrato com data e origem.
- **Depende de:** githubId; decisão do dono sobre rebaixamento e edições

## Achado 18

**Pack canadense entrega muitos californianos; Índia e Alemanha também têm intrusos**

Gravidade P2 · esforço P · tarefa GG-PACK-001 · checagem: confirmado

- **Evidência e arquivos:** src/lib/packDefinitions.ts:365-455 usa siglas soltas (CA, IN, DE, US...). Medido no GitHub na faixa Rare: Canadá tem 1.097 devs sem CA e 2.518 com CA (56% só pela sigla); Índia 12%, Alemanha 10%. Os 547 de 'San Francisco, CA' estão todos dentro de location:CA, e os 120 de 'Rio de Janeiro' dentro de location:DE.
- **Causa provável:** A busca de local do GitHub casa palavras do texto, então CA é também Califórnia e DE é também a palavra 'de'.
- **Impacto técnico:** O sorteio continua uniforme, mas sobre o conjunto errado.
- **Impacto no jogador:** Quem paga 300 BITS por devs canadenses recebe muitos americanos, e o pack alemão pode trazer cariocas.
- **Solução:** Tirar CA, IN e DE, trocar Cambridge por 'Cambridge, UK' e medir as outras siglas antes de manter. Depois, limpar a reserva desses packs.
- **Pronto quando:** Nenhum pack regional usa sigla que aceite outro país sem medição registrada. A consulta do pack canadense não inclui os resultados de 'San Francisco, CA'.
- **Depende de:** Aumentar STAT_VERSION ou apagar a reserva dos packs alterados

## Achado 19

**O cron para no primeiro limite de busca e deixa o pack do visitante por último**

Gravidade P2 · esforço P · tarefa GG-INFRA-002 · checagem: confirmado em parte · reúne 2 achados

- **Evidência e arquivos:** src/lib/fallbackPoolService.ts:49-71: um GitHubUnavailableError encerra a execução inteira. src/lib/githubService.ts:75 espaça as buscas em só 350 ms, para um limite de 30 por minuto. Em src/lib/packDefinitions.ts:522-556, mystery-box é o último pack.
- **Causa provável:** A rotina não espera a cota voltar e ordena as lacunas só pelo tamanho.
- **Impacto técnico:** O alvo é de 752 linhas e cerca de 107 vencem por dia, sem contar o uso. Que o cron bata no limite cedo é inferência: os logs de produção não foram vistos.
- **Impacto no jogador:** A reserva dura cerca de 2,5 packs seguidos por tipo. Depois disso, abrir um pack fica lento ou traz cartas repetidas do jogo.
- **Solução:** Esperar até retryAt dentro do prazo, seguir com os slots por id enquanto a busca está bloqueada e priorizar mystery-box e open-source-heroes, o pack inicial, com alvos maiores.
- **Pronto quando:** Teste com limite simulado: a rotina retoma após a espera e continua os Commons por id. O relatório do cron mostra os dois packs prioritários cheios.
- **Depende de:** Consultar os logs do cron em produção para confirmar o tamanho do problema
- **Correção:** O cron para no primeiro limite do GitHub e não retoma. mystery-box fica no fim só entre lacunas do mesmo tamanho, e também é reposta depois de cada pack de visitante (guest-pack/route.ts:43, até 4 por raridade). O risco real é a reserva pequena num pico.

## Achado 20

**Sem GitHub, o pack entrega cartas fora do tema e não avisa**

Gravidade P2 · esforço M · tarefa GG-INFRA-002 · checagem: confirmado

- **Evidência e arquivos:** src/lib/boosterService.ts:234-263 filtra só por raridade e linguagem e carrega todas as cartas da raridade, sem limite nem select. A resposta (:118-126) não inclui a origem da carta.
- **Causa provável:** A tabela Card não guarda local nem organização, e o último recurso ignora esses filtros.
- **Impacto técnico:** Quebra a uniformidade, porque só entram cartas já conhecidas. A consulta cresce com o catálogo e roda uma vez por slot, justamente no pico.
- **Impacto no jogador:** Quem comprou um pack regional, de época ou Big Tech pode receber devs que não têm nada a ver com ele, sem saber por quê.
- **Solução:** Para packs cujo filtro não pode ser aplicado, devolver o pack com uma mensagem. Nos outros, avisar que vieram cartas do acervo. Sortear no banco com contagem e deslocamento, buscando só uma linha.
- **Pronto quando:** Com o GitHub fora e a reserva vazia, um pack regional volta ao inventário. Um pack amplo informa a origem, e cada slot lê uma única carta do banco.

## Achado 21

**Falhas do GitHub e cache cheio são tratados como dev inexistente**

Gravidade P2 · esforço P · tarefa GG-INFRA-002 · checagem: confirmado

- **Evidência e arquivos:** src/lib/githubService.ts:371-376 devolve null para qualquer erro que não seja limite ou token. O cache tem maxKeys 5000 (:30) e o node-cache lança ECACHEFULL ao encher. Reproduzido em script com axios simulado: timeout e cache cheio devolvem null.
- **Causa provável:** Um catch único mistura 404 real com timeout, 5xx e erro interno.
- **Impacto técnico:** Com 5.000 devs em cache, a instância deixa de aceitar qualquer dev novo até chaves vencerem. scripts/recalculate-cards.ts --apply trata a falha como conta órfã e grava a mediana da raridade por cima dos status.
- **Impacto no jogador:** A Forja diz que o dev não existe quando o GitHub só demorou. Em pico longo, os packs passam a repetir cartas do jogo.
- **Solução:** Devolver null só em 404 e em conta que não é de usuário; lançar GitHubUnavailableError no resto. Isolar cache.set em um try próprio, ou usar um cache que descarte o item mais antigo.
- **Pronto quando:** Testes: timeout e 502 lançam erro de indisponibilidade; com 5.000 chaves a busca continua devolvendo o dev; o script não altera cartas quando a falha é temporária.

## Achado 22

**Carta viva e mercado da Liga não acompanham o crescimento do catálogo**

Gravidade P2 · esforço M · tarefa GG-SOCIAL-001 · checagem: confirmado

- **Evidência e arquivos:** src/lib/livingCards.ts:24-29: 3 cartas a cada 5 minutos com tráfego, mais 30 por dia no cron. src/app/api/cron/rebuild-fallback-pool/route.ts:13 dá 90 s à Liga. O ROADMAP registra 843 devs em cerca de 3 min. src/lib/leagueService.ts:60-64 ordena por id. src/lib/leagueGithub.ts:76-84 só devolve no fim.
- **Causa provável:** Os lotes são fixos, e uma falha no meio descarta os preços já lidos na execução.
- **Impacto técnico:** Sem tráfego, 843 cartas levam cerca de 28 dias por ciclo, contra os 7 da wiki. Acima de cerca de 2.950 cartas, o mercado não fecha na semana e as mesmas cartas ficam sempre sem preço.
- **Impacto no jogador:** Cartas desatualizadas apesar da promessa da wiki e devs ausentes do mercado depois de um pico.
- **Solução:** Gravar os preços a cada lote, priorizar cartas que têm dono e dimensionar o lote do cron pelo tamanho do catálogo. Mostrar na wiki o prazo real.
- **Pronto quando:** Uma falha simulada no quinto lote mantém os quatro primeiros gravados. O relatório do cron informa quantas cartas passaram de 7 dias.
- **Depende de:** Contagem de cartas em produção

## Achado 23

**Erro em uma organização do Big Tech derruba a reposição de todos os packs**

Gravidade P2 · esforço P · tarefa GG-ADMIN-001 · checagem: confirmado

- **Evidência e arquivos:** src/lib/fallbackPoolService.ts:35-41 atualiza as organizações antes da reserva. graphql() lança Error comum (src/lib/githubService.ts:191-198), e :65-70 só absorve OutOfTime e GitHubUnavailableError. A rota responde 500.
- **Causa provável:** A atualização de uma organização não é isolada e a reserva depende dela.
- **Impacto técnico:** Uma organização com erro permanente repetiria a falha todos os dias, com a reserva vencendo em 7. Não verifiquei se alguma falha hoje.
- **Impacto no jogador:** Todos os packs ficam sem reserva por causa de um único pack.
- **Solução:** Tratar o erro por organização, registrar no relatório e seguir para a reserva.
- **Pronto quando:** Teste: com uma organização lançando erro, as outras são atualizadas, a reserva é reposta e o relatório mostra a falha.

## Achado 24

**Selo '≥1 Rare' não garante nada a mais, e preços não refletem as chances**

Gravidade P2 · esforço P · tarefa GG-PACK-001 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** src/lib/rarity.ts:52-58: o slot 5 é Rare, Epic ou Legendary em 100% dos casos, então ensureMinimumRarity (boosterService.ts:29-48) nunca age para Rare em pack de 5 cartas. Afeta open-source-heroes (400), solo-architects (380), maintainers (400) e os 6 packs de evento (350). css-wizards (250) e mystery-box (500) têm chances idênticas.
- **Causa provável:** A garantia foi definida sem comparar com a tabela de slots.
- **Impacto técnico:** Nenhum defeito de código; só configuração.
- **Impacto no jogador:** O jogador paga até 60% a mais por um selo que todo pack já cumpre. Num jogo que promete transparência, é um golpe na confiança quando alguém percebe.
- **Solução:** Trocar a garantia desses packs por algo real (por exemplo, dois Rare+), ou tirar o selo e igualar o preço a 300. Dar à Mystery Box uma diferença de verdade ou baixar o preço.
- **Pronto quando:** Teste automático: todo pack com guaranteedMinRarity tem packAtLeastOdds ou composição média diferente do pack sem garantia.
- **Depende de:** Decisão do dono sobre preços.

## Achado 25

**Diversity domina Open e Balanced; a liga Legendary é armadilha para iniciante**

Gravidade P2 · esforço P · tarefa GG-ECON-003 · checagem: confirmado em parte · reúne 2 achados

- **Evidência e arquivos:** src/lib/battleConfig.ts:37-79. EV simulado com 3 Legendary: Open 41, Balanced 77, Diversity 98. Com 3 Rare: 27, 43 e 55. Legendary: equilíbrio em 55,6% de vitória; time aleatório de 3 Legendary vence de 45% a 48% (EV de -66 a -95); melhor de 5 por vaga vence 88% (+288).
- **Causa provável:** Diversity paga mais sem teto de poder, e a exigência de 3 linguagens ainda ativa a sinergia de +8% de ATK. O ROADMAP já lista o caso como pendente.
- **Impacto técnico:** Só constantes.
- **Impacto no jogador:** Escolher outra liga é erro, o que esvazia a variedade de modos. Quem junta 3 Legendary pela primeira vez tende a perder 500 BITS por derrota.
- **Solução:** Baixar Diversity para cerca de 90 ou dar a ela um teto de raridade média, subir Balanced para cerca de 130 e mostrar a chance estimada antes de cobrar a entrada da Legendary.
- **Pronto quando:** Na tabela do script battle-ev, nenhuma liga tem EV maior que as outras para todos os times.
- **Depende de:** Mesmo ajuste do oponente por força.
- **Correção:** Diversity domina Open e Balanced para times com Rare ou melhor. Para times Common e Uncommon, a melhor liga é a Common. A liga Legendary dá prejuízo a quem tem exatamente 3 Legendary (cerca de -57 a -95 por batalha) e lucro a quem escolhe entre muitas. O ROADMAP já registra o caso da Diversity.

## Achado 26

**Fragmentos vêm quase só do drop de 15%, não das repetidas que o jogo anuncia**

Gravidade P2 · esforço M · tarefa GG-COLLECTION-001 · checagem: confirmado em parte

- **Evidência e arquivos:** src/lib/fragments.ts:12-21; earnGuide.ts:54 diz que repetidas viram fragmentos. Drop médio: 3 fragmentos por pack. Com universo hipotético de 3.800 Legendary, 100 packs geram 0,03 Legendary repetida. Um Legendary na forja exige 167 packs na mesma linguagem ou 500 via coringa; treino completo de Legendary custa 480 fragmentos.
- **Causa provável:** O sistema foi desenhado para um elenco fechado, mas os packs sorteiam entre milhões de devs.
- **Impacto técnico:** Nenhum defeito. themeLanguage existe no tipo e nunca é preenchido em nenhum pack.
- **Impacto no jogador:** Forja e treino parecem inalcançáveis para quem abre poucos packs. A média atual, 44 cartas por jogador, equivale a uns 27 fragmentos na vida toda.
- **Solução:** Dar fragmentos fixos por pack (por exemplo 5) ou deixar converter cartas Common em fragmentos. Corrigir o texto. Não construir proteção contra repetidas.
- **Pronto quando:** O primeiro Common pode ser forjado em até 5 packs, e o texto da forja descreve a fonte principal real.
- **Depende de:** Decisão do dono.
- **Correção:** O texto que omite os drops é o do guia de BITS (earnGuide.ts:54 e game.json:76). A página da Forja cita as duas fontes, mas põe as repetidas primeiro. O problema principal é a Forja ser inalcançável no volume atual (cerca de 9 packs por jogador, ou 27 fragmentos), não o texto. A quantidade de repetidas depende de um universo hipotético.

## Achado 27

**Sprints e Liga Dev pagam sem o jogador entrar no jogo**

Gravidade P2 · esforço M · tarefa GG-ECON-001 · checagem: confirmado em parte · reúne 3 achados

- **Evidência e arquivos:** src/lib/sprintService.ts:46-65 e 84-108 pontuam pela coleção existente e pagam no fechamento. Total: 610 por dia e 3.050 por semana, ou 7.320 BITS semanais para os 10 primeiros. leagueService.ts:159 e 223-243: a escalação se repete e não há mínimo de participantes; um único inscrito recebe 1.050 BITS.
- **Causa provável:** Decisão de projeto: ninguém monta nada nos Sprints.
- **Impacto técnico:** Nenhum.
- **Impacto no jogador:** Com 20 jogadores, até metade recebe por inércia. O primeiro lugar em tudo leva 2.400 BITS por semana, mais que os cerca de 3.000 semanais de um casual ativo menos as missões semanais. O novato não alcança e o veterano não precisa voltar.
- **Solução:** Exigir uma ação na semana (abrir 1 pack ou lutar 1 batalha) para receber, ou reservar parte do prêmio a cartas tiradas durante o Sprint.
- **Pronto quando:** Conta sem atividade no período aparece no ranking, mas não recebe BITS.
- **Depende de:** Decisão registrada como PR #49 no ROADMAP precisa ser reaberta.
- **Correção:** O primeiro lugar passivo recebe 2.400 BITS por semana, valor próximo da renda semanal de um casual ativo (cerca de 3.000 a 4.000), sem jogar. Para uma base que não volta, uma versão melhor é creditar o prêmio só quando o jogador entra e resgata: vira motivo de retorno em vez de punição.

## Achado 28

**Progressão de força e de nível acaba cedo; Legendary deixa de ser especial**

Gravidade P2 · esforço M · tarefa GG-CARD-004 · checagem: confirmado em parte

- **Evidência e arquivos:** economy-sim: 3 Rare+ no dia 1 em todos os tipos; 3 Legendary em 2 a 5 dias (mediana, 5 a 8 packs por sessão); jogador diário com 25 a 37 Legendary em 30 dias e nível 50 por volta do dia 32. Último título por nível: 50 (collections.ts:77). Conquistas: 28 níveis e 10.350 BITS no total.
- **Causa provável:** Slot 5 dá 15% de Legendary por pack, e cada nível dá um pack grátis sem teto.
- **Impacto técnico:** Só constantes e conteúdo novo.
- **Impacto no jogador:** Depois da primeira semana, abrir mais packs não muda o que o jogador consegue fazer. O único objetivo longo são os 18 sets (131 a mais de 365 dias), que só dão cosméticos.
- **Solução:** Criar metas médias: recompensa por set completo, marcos de coleção e títulos além do nível 50. Não aumentar a chance de Legendary.
- **Pronto quando:** Para o perfil diário, existe um marco novo com recompensa pelo menos a cada 7 dias nos primeiros 90 dias da simulação.
- **Depende de:** Pagar por sets exige gravar quem já recebeu (ROADMAP, PR #52).
- **Correção:** Para quem abre 5 ou mais packs por dia, a progressão de força acaba na primeira semana. A média real é de cerca de 44 cartas por jogador, ou uns 9 packs, então quase ninguém chegou a esse ponto. O gargalo atual é anterior (primeira semana e retorno), e este item deve vir depois.

## Achado 29

**Rival secreto transforma ordem e tipos em sorte**

Gravidade P2 · esforço M · tarefa GG-BATTLE-005 · checagem: confirmado em parte

- **Evidência e arquivos:** api/battle/route.ts:91-98 sorteia o rival depois do envio do time; só a Torre mostra os oponentes (towerService.ts:85). Variância em Ranked: atributos 40%, linguagens 31%, ordem 23%, sorte do motor 6%. Melhor ordem às cegas: 50,2% contra 50,3% da ordem aleatória. Vendo o rival (n=12.752, base 48,9%): alinhar tipos slot a slot dá 62,0%; escolher também entre as 8 cartas mais fortes dá 75,6%; escolher 1 de 3 rivais dá 61,5%.
- **Causa provável:** A vantagem de tipo vale +20 pp no mesmo slot e só +3 pp em slots diferentes, mas o jogador não sabe contra quem vai jogar.
- **Impacto técnico:** É preciso separar o sorteio da luta: criar um confronto pendente, com validade e sem novo sorteio grátis.
- **Impacto no jogador:** A única decisão é escolher as cartas de maior número. Não há motivo para pensar na ordem nem para colecionar linguagens.
- **Solução:** Mostrar 3 rivais (nome, raridade, linguagem e ordem) antes de montar o time, em Ranked e em Open. Marcar vantagem e desvantagem de tipo em cada slot.
- **Pronto quando:** O jogador vê o rival antes de confirmar e não consegue sortear outro sem custo. No simulador, a regra simples de alinhar tipos rende pelo menos +10 pp.
- **Depende de:** Salvar a ordem do time defensor
- **Correção:** 'A única decisão é escolher as cartas de maior número' é exagero. Há escolha de liga, a sinergia de Time Misto (+8 pp) é visível e, na simulação, otimizar o time às cegas rende +8 pp em Ranked. Não recalculei as parcelas de variância. É a melhor direção de design para a batalha, depois de corrigir a dificuldade e o retorno à Arena.

## Achado 30

**A ordem do time não é salva, e o defensor de Ranked luta em ordem arbitrária**

Gravidade P2 · esforço P · tarefa GG-UI-003 · checagem: confirmado em parte

- **Evidência e arquivos:** prisma/schema.prisma:169 guarda só o booleano inActiveTeam. battleService.ts:521-525 lê o time defensor com take: 3 e sem orderBy. api/team/route.ts:61-70 descarta a posição recebida. battle/page.tsx:17 e TeamBuilderUI.tsx:1316-1322 refazem os slots por ATK decrescente.
- **Causa provável:** A marca foi criada para lembrar as cartas, não a formação, e depois passou a ser usada como time de defesa.
- **Impacto técnico:** O resultado do defensor depende da ordem física das linhas no banco e pode mudar sem ninguém mexer no time.
- **Impacto no jogador:** Em Ranked a ordem responde por 23% da variância, e o defensor não a controla, embora a tela prometa 'Seu time (em ordem)' e o rating dele mude.
- **Solução:** Trocar o booleano por activeSlot (0, 1, 2 ou nulo), gravar em /api/team e ordenar por ele na defesa e na Arena.
- **Pronto quando:** Recarregar a Arena mantém a ordem escolhida. Um teste confirma que o time defensor entra na ordem salva.
- **Depende de:** Migração aditiva
- **Correção:** O time de defesa em Ranked sempre entra na ordem do UUID de UserCard: arbitrária e fora do controle do jogador, porém estável. O dono não escolhe nem vê essa ordem, e a Arena esquece a que ele montou. O conserto com activeSlot continua certo. P2, porque Ranked está sem uso.

## Achado 31

**Lealdade cria vantagem de veterano maior que uma raridade inteira**

Gravidade P2 · esforço P · tarefa GG-BATTLE-007 · checagem: confirmado

- **Evidência e arquivos:** battleConfig.ts:376-417: Eternal dá +25% de ATK e DEF e +10% de HP com 200 batalhas. Medido com cartas da mesma raridade (n=14.680): Reliable 67,5%, Eternal 87,0% (+330 Elo), Eternal com treino máximo 94,9% (+508). Com as mesmas 3 cartas, Eternal vence 99,98%. Epic Eternal vence Legendary nova em 74,0%.
- **Causa provável:** O treino foi calibrado com meta e teste no simulador; a lealdade não tem nenhum dos dois, e os bônus se multiplicam.
- **Impacto técnico:** Falta uma verificação de lealdade em balanceSim.test.ts.
- **Impacto no jogador:** Quem chega depois não alcança em Ranked com cartas iguais. Derrotas e batalhas cansadas contam para o marco, então perder de propósito é a rota mais rápida.
- **Solução:** Limitar a lealdade a cerca de +5% a +7% em Ranked, ou deixá-la só cosmética nesse modo, e mover a recompensa para cosméticos e BITS.
- **Pronto quando:** Teste do simulador: o bônus máximo de veterano, com treino, fica em no máximo 70% contra a mesma raridade em Ranked.
- **Depende de:** Decisão do dono; é mais barato agora, com poucos jogadores

## Achado 32

**Kotlin não tem efeito, e Go, Rust e PHP quase não têm**

Gravidade P2 · esforço M · tarefa GG-BATTLE-006 · checagem: confirmado · reúne 3 achados

- **Evidência e arquivos:** battleConfig.ts:252 e battleResolver.ts:426-432: o teto é 30% do HP máximo (cerca de 229 em uma Rare), e um golpe comum tira cerca de 30. Trocar só a linguagem de uma carta Rare (n=9.464): Kotlin 0,00 pp; Go, Rust e PHP +1,9; C# +4,6; C e C++ +9,9; Shell +12,6 ±0,7. O teto disparou 29 vezes em 13.352 batalhas.
- **Causa provável:** O limite não foi ajustado depois que as batalhas ficaram longas. O teste 'no dead card' mede a vitória geral do tipo, não a passiva.
- **Impacto técnico:** O teste atual passa com uma passiva inerte.
- **Impacto no jogador:** A carta Kotlin promete uma habilidade que nunca acontece. Shell vale cerca de +12% em todos os atributos da carta.
- **Solução:** Levar o teto de Kotlin para cerca de 3% a 4% do HP, ou trocar a regra, e calibrar com o simulador. Dar um segundo efeito a Go, Rust e PHP, e reduzir Shell para x1,75.
- **Pronto quando:** Teste novo por passiva isolada: todas entre +4 e +10 pp ao trocar uma carta Rare.

## Achado 33

**O número PWR engana, sobretudo na Liga Balanced**

Gravidade P2 · esforço M · tarefa GG-BATTLE-004 · checagem: confirmado em parte

- **Evidência e arquivos:** TeamBuilderUI.tsx:351 e 1386 e opponentPicker.ts:14 usam ATK+DEF+HP; o HP é 80,4% desse valor. Pela fórmula de dano, a força cresce com ATK x HP x (1+DEF/100). Sob o teto da Balanced (n=10.152): 38,3% escolhendo por PWR contra 75,4% por poder efetivo.
- **Causa provável:** Os três atributos são somados como se um ponto de cada valesse o mesmo; 1 de ATK vale cerca de 14 de HP.
- **Impacto técnico:** O teto da Balanced e a pontuação dos Sprints usam a mesma soma.
- **Impacto no jogador:** Quem confia no número da tela monta times piores e perde na liga anunciada como equilibrada.
- **Solução:** Calcular e exibir um poder de batalha efetivo, já com treino, lealdade e cansaço, e usá-lo na ordenação e no teto.
- **Pronto quando:** No simulador, escolher pelo número exibido fica a no máximo 5 pp do melhor time sob o teto.
- **Depende de:** Avisar os jogadores se o teto da Balanced mudar
- **Correção:** Na Balanced, maximizar a soma de PWR por busca exaustiva vence 36,3% ±2,1, mas o jogador que segue a lista da tela vence 70,3% ±2,0, contra 74,2% ±1,9 pelo poder efetivo. O prejuízo real é de cerca de 4 pp na Balanced e de 5 a 7 pp em Ranked (49,5% contra 56,1%). O número é impreciso, mas não faz o jogador perder na liga.

## Achado 34

**A tela de resultado não explica por que se ganhou ou perdeu**

Gravidade P2 · esforço M · tarefa GG-BATTLE-004 · checagem: confirmado em parte

- **Evidência e arquivos:** BattleReplay.tsx:616-642 mostra dano, passivas e Momentum, sem tipo, sinergia, cansaço ou nocautes. Só 9 das 17 passivas somam statsPassivesTriggered (battleResolver.ts:281, 398, 415, 429, 445): Python, Jupyter, TypeScript, HTML, C/C++, Go e Rust aparecem com 0 em cerca de 98% das lutas; C# grava críticos que a tela não exibe. A Torre não devolve battleStats (towerService.ts:129 e 154-164).
- **Causa provável:** Os contadores nasceram para algumas passivas e não acompanharam as novas.
- **Impacto técnico:** As estatísticas de vida das cartas e as conquistas ligadas a passivas também ficam subcontadas.
- **Impacto no jogador:** O jogador lê 'Passivas: 0' em uma carta que curou a luta toda e não aprende o que mudar.
- **Solução:** Contar todas as passivas e mostrar duas ou três causas principais (tipo, cansaço, sinergia, carta decisiva) com uma sugestão de troca. Devolver battleStats na Torre.
- **Pronto quando:** Toda derrota mostra pelo menos uma causa concreta, e toda passiva ativada soma no contador.
- **Correção:** Nenhuma conquista usa passivas ou críticos; só as estatísticas da carta na Coleção ficam subcontadas. Os críticos de C# não aparecem no resultado da batalha, mas aparecem na Coleção (CollectionClient.tsx:744). O replay e o log mostram vantagem de tipo e sinergias; o que falta é o resumo.

## Achado 35

**Treino e lealdade são invisíveis no montador e incoerentes no replay**

Gravidade P2 · esforço P · tarefa GG-BATTLE-004 · checagem: confirmado

- **Evidência e arquivos:** battle/page.tsx:25-40 não envia trainingLevel, loyaltyTier nem loyaltyCount, então os selos de lealdade do montador nunca aparecem. O motor aplica os bônus, mas o replay recebe o time base (battleService.ts:161-175 e 266-276): uma Common com treino 8 aparece com vida 694/599.
- **Causa provável:** A página da Arena e a resposta da batalha usam os atributos de base.
- **Impacto técnico:** Código de interface morto e barra de vida acima do máximo.
- **Impacto no jogador:** Quem gastou BITS em treino não vê o resultado ao montar o time nem na luta.
- **Solução:** Enviar os três campos para a Arena e devolver, para o replay, os atributos com que cada carta entrou em campo.
- **Pronto quando:** Uma carta treinada mostra os atributos aumentados no montador, e a vida no replay nunca passa do máximo.

## Achado 36

**Replay padrão dura quase 3 minutos sem nenhuma decisão**

Gravidade P2 · esforço M · tarefa GG-BATTLE-003 · checagem: confirmado em parte · reúne 2 achados

- **Evidência e arquivos:** Tempos de BattleReplay.tsx:446-520 aplicados a 13.352 batalhas reais do motor: mediana de 176 s na velocidade normal (p10 120, p90 250) e 19 s na rápida. Mediana de 53 turnos. O log tem mediana de 40,8 KB em JSON.
- **Causa provável:** Cada passiva pausa 1,2 s e cada golpe cerca de 0,94 s, e são 156 eventos por batalha.
- **Impacto técnico:** Cada batalha grava cerca de 40 KB no banco, o que pesa em um pico de acesso.
- **Impacto no jogador:** A espera cansa logo na primeira batalha. O botão de pular existe, mas elimina toda a emoção.
- **Solução:** Começar em uma velocidade que termine em 30 a 40 s, destacando entradas, nocautes e golpes de tipo, e resumindo os turnos repetidos.
- **Pronto quando:** Mediana do replay padrão de no máximo 40 s, medida com o mesmo script.
- **Correção:** O replay padrão dura quase 3 minutos (confirmado). O log pesa no tráfego (cerca de 40 KB por resposta), não no armazenamento. Já existem os botões de 2x e de pular; a mudança mais barata é começar em uma velocidade intermediária.

## Achado 37

**Abrir um pack executa 144 a 169 comandos SQL em 19 a 24 transações**

Gravidade P2 · esforço M · tarefa GG-CORE-002 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** Contado com queries.mts. api/inventory/open/route.ts:68-72 chama advanceMissionProgress 11 vezes, cada uma com sua trava (economyService.ts:109-148): 68 comandos. O resto vem de uma transação por carta em addCardToUser (boosterService.ts:386-411).
- **Causa provável:** Cada efeito colateral abre a própria transação com trava, em sequência.
- **Impacto técnico:** 0,3 a 0,7 s com banco próximo (estimado) e mais de 14 s se função e banco estiverem em regiões distantes. É o maior consumidor de conexões num pico.
- **Impacto no jogador:** A ação mais importante do jogo é a mais lenta e a primeira a falhar sob carga.
- **Solução:** advanceMissionProgress aceitar uma lista de eventos; conceder as cartas, fragmentos, XP e missões numa única transação. O sorteio continua fora da trava.
- **Pronto quando:** Abrir um pack usa no máximo 40 comandos e 3 transações, com o teste de concorrência passando.
- **Depende de:** Teste de integração da abertura antes de mexer

## Achado 38

**Páginas e imagens públicas de carta não têm cache**

Gravidade P2 · esforço P · tarefa GG-INFRA-003 · checagem: confirmado

- **Evidência e arquivos:** src/app/card/[login]/opengraph-image.tsx não define cache; o padrão do Next é max-age=0, must-revalidate (confirmado rodando ImageResponse). A página lê a carta duas vezes, em metadados e no corpo (page.tsx:16 e 33). O layout lê cookies, então toda página é dinâmica.
- **Causa provável:** Idioma por cookie e sessão no layout raiz tornam tudo dinâmico; só /api/card-image recebeu s-maxage.
- **Impacto técnico:** Cada prévia de link custa de 281 a 593 ms de CPU e um PNG de 156 KB (medido em máquina local ocupada). A cota Hobby é de 4 h de CPU por mês.
- **Impacto no jogador:** A superfície feita para atrair gente nova é a que mais pesa quando dá certo.
- **Solução:** Definir s-maxage e stale-while-revalidate na OG; usar cache() do React em getShareCard; guardar os dados da carta por alguns minutos no servidor.
- **Pronto quando:** A segunda requisição da mesma OG sai do CDN (x-vercel-cache HIT) e a página da carta faz a leitura uma só vez.

## Achado 39

**O log completo da batalha trafega sem necessidade**

Gravidade P2 · esforço P · tarefa GG-INFRA-003 · checagem: confirmado

- **Evidência e arquivos:** battleService.ts:206 e 540 e towerService.ts:119 criam a batalha sem select, então o banco devolve ~47 KB. api/battle/history/route.ts:18-36 traz até 20 logs para uma lista. api/profile/[username]/route.ts:67-100 lê o log de TODAS as batalhas para mostrar 10 placares.
- **Causa provável:** O placar é recalculado do log em vez de ser guardado, e faltam selects.
- **Impacto técnico:** Log médio de 41,5 KB. Abrir o histórico move ~0,9 MB; o perfil de quem tem 200 batalhas move ~9 MB por visita.
- **Impacto no jogador:** Perfil e histórico ficam mais lentos quanto mais a pessoa joga.
- **Solução:** Usar select do id ao criar; gravar o placar na linha; tirar log do histórico e do perfil; limitar o perfil a 10 batalhas e contar o resto por agregação.
- **Pronto quando:** O perfil não lê a coluna log e a resposta do histórico fica abaixo de 60 KB.
- **Depende de:** Migração aditiva para o placar

## Achado 40

**Consultas que crescem com o jogo inteiro**

Gravidade P2 · esforço M · tarefa GG-CORE-002 · checagem: confirmado

- **Evidência e arquivos:** battle/page.tsx:21 lê todas as cartas para uma média (já existe getBalancedPowerCap). leagueService.ts:326 devolve o mercado inteiro: 192 KB com 740 cartas. leaderboard/page.tsx:41-46 agrupa toda a tabela Battle em página pública. Account não tem índice em userId, mas é consultada por ele 12 vezes por pack. Buscas insensitive em shareCard.tsx:28 e 116 não usam índice.
- **Causa provável:** Feito para ~740 cartas e 20 jogadores, o que hoje é razoável.
- **Impacto técnico:** Com ~17 mil cartas, /api/league passaria de 4,5 MB, o limite de resposta da função. O cron precifica ~10 cartas por consulta em 90 s por dia e deixaria de completar o mercado.
- **Impacto no jogador:** Nenhum hoje; a Liga pararia dias depois de um pico.
- **Solução:** Índice em Account.userId e índices em lower(login) e lower(username); agregação na Arena; mercado paginado; rankings com cache de 5 min.
- **Pronto quando:** Com 20 mil cartas de teste, Arena, Liga e carta pública respondem em menos de 300 ms e a Liga abaixo de 200 KB.

## Achado 41

**Serviços com banco e telas não têm teste automático**

Gravidade P2 · esforço M · tarefa GG-QA-002 · checagem: confirmado

- **Evidência e arquivos:** 48 arquivos de teste só cobrem regras puras. Dos 35 módulos de src/lib que usam o banco, 2 são importados por teste, e só na parte pura. bitsLedger.test.ts não importa bitsLedger.ts. Não há Playwright, Cypress nem Testing Library. scripts/concurrency-test.ts é manual e está fora do CI.
- **Causa provável:** O CI roda sem banco de propósito.
- **Impacto técnico:** PvE, Ranked, Torre, fechamento de temporada e Sprint, indicação e pack de visitante mudam sem rede de proteção.
- **Impacto no jogador:** Um erro no caminho cadastro, pack e batalha pode chegar à produção.
- **Solução:** Postgres temporário no CI para rodar o teste de concorrência e os serviços; um teste de tela do caminho /try, cadastro, pack e batalha com GitHub falso.
- **Pronto quando:** O CI reprova quando o caminho principal quebra ou quando o livro-razão não fecha.

## Achado 42

**O dia 1 mostra todos os sistemas ao mesmo tempo**

Gravidade P2 · esforço M · tarefa GG-UI-005 · checagem: confirmado em parte

- **Evidência e arquivos:** 9 links no menu (Navbar.tsx:26-36). WelcomeModal com 10 formas de ganhar (earnGuide.ts:37-57): 1.755 px de conteúdo em janela de 672 px no celular. 6 ligas antes da 1ª batalha (battleConfig.ts:13). Convite da Liga Dev no topo da Loja (StoreClient.tsx:577). Bloqueio por progresso só em presentes e trocas (nível 5).
- **Causa provável:** Cada PR somou um sistema visível para todos; não há liberação por progresso.
- **Impacto técnico:** Basta condicionar a interface a nível, batalhas ou cartas; nenhuma migração.
- **Impacto no jogador:** 11 moedas ou medidores e mais de 10 modos antes da primeira vitória. O ROADMAP registra zero escalações na Liga Dev em 3 rodadas.
- **Solução:** Boas-vindas só com o presente e um botão. Menu inicial: Gacha, Packs, Cartas, Batalha. Liberar Forja (1ª repetida), Torre e Desafio (1ª batalha), Ranked e demais ligas (3-5 batalhas), Liga Dev (nível 3 ou 5 batalhas).
- **Pronto quando:** Conta nova vê no máximo 4 destinos principais e 1 liga até a primeira batalha; cada liberação avisa uma vez; contas antigas não mudam.
- **Depende de:** Decisão do dono sobre os marcos
- **Correção:** O WelcomeModal já começa com o pack inicial e um botão principal focado, e há um checklist de 4 passos com recompensa. O excesso está no que vem em volta. Reduzir o modal e o menu é barato; travar sistemas por progresso só depois de medir o funil.

## Achado 43

**A carta do próprio jogador entra na conta sem ninguém avisar**

Gravidade P2 · esforço M · tarefa GG-CARD-003 · checagem: confirmado

- **Evidência e arquivos:** auth.ts:151-160 e githubLink.ts:18-57 dão +300 BITS e a carta Signature no login. WelcomeModal não recebe essa informação; onboardingService.ts:43 a exclui da contagem; earnGuide.ts:52 ainda manda 'Conectar GitHub' para quem entrou com GitHub.
- **Causa provável:** O prêmio é dado em um evento do login, sem estado para a tela mostrar.
- **Impacto técnico:** Falta passar um campo ao WelcomeModal, como já se faz com guestCards.
- **Impacto no jogador:** O momento mais pessoal e mais compartilhável do jogo passa em branco; achar a carta exige ir à Coleção e abrir uma linha.
- **Solução:** Após o apelido, revelar a carta Signature em tela própria, com PNG e compartilhar. Esconder 'Conectar GitHub' de quem já ligou.
- **Pronto quando:** Cadastro com GitHub mostra a própria carta antes da Loja, com botão de compartilhar; quem entra por e-mail vê o convite para ligar o GitHub.

## Achado 44

**Abrir packs exige 5 a 7 cliques cada, sem opção de abrir vários**

Gravidade P2 · esforço M · tarefa GG-PACK-002 · checagem: confirmado

- **Evidência e arquivos:** InventoryClient.tsx: pack, 'Rasgar!' (378-383), 'Pular' (HackingMiniGame), 'Revelar todas', 'Adicionar'. Comprando são 7: 'Comprar e abrir' ainda abre a confirmação (88-98). api/inventory/open/route.ts:31-40 abre um por chamada. Pular o minigame não é lembrado. 'Abrir agora' do WelcomeModal só leva ao inventário.
- **Causa provável:** Cada camada (confirmação, minigame, rasgo, resumo) foi somada sem preferência do jogador.
- **Impacto técnico:** Abrir vários pede uma rota em lote com as mesmas travas e devolução.
- **Impacto no jogador:** O gesto mais repetido do jogo cansa: 1.000 packs são 5.000 a 7.000 cliques.
- **Solução:** Tirar a confirmação, lembrar 'sempre pular o minigame' (ou deixá-lo opcional), fazer 'Comprar e abrir' e 'Abrir agora' abrirem direto, oferecer 'Abrir outro' no resumo e 'Abrir 5/10' com resumo único.
- **Pronto quando:** Abrir um pack do inventário até o resumo leva no máximo 2 cliques; 10 packs iguais abrem em uma ação; falha no meio devolve só os não entregues.
- **Depende de:** Limites de cota do GitHub para o lote

## Achado 45

**Avisos de conquista e subida de nível estragam a revelação das cartas**

Gravidade P2 · esforço P · tarefa GG-UI-006 · checagem: confirmado

- **Evidência e arquivos:** InventoryClient.tsx:145-146 dispara os avisos quando a API responde, ainda no minigame. achievementToast.ts emite bits:refresh, que faz LevelUpModal.tsx:71-76 abrir (z-100) sobre o minigame (z-60). O comentário em InventoryClient.tsx:177-178 diz evitar isso.
- **Causa provável:** Avisos ligados à resposta da API, não ao fim da revelação. A batalha já trata certo (BattleReplay.tsx:420-429).
- **Impacto técnico:** Só ordem de eventos no cliente.
- **Impacto no jogador:** 'Legendary Hunter' pode aparecer antes de virar a carta, e o modal de nível pode cobrir a abertura.
- **Solução:** Guardar conquistas e lista de desejos e mostrá-las em resetView, junto com bits:refresh.
- **Pronto quando:** Pack que libera conquista e nível só mostra avisos depois de fechar o resumo.

## Achado 46

**No replay, vida, nocaute e placar mudam antes do golpe aparecer**

Gravidade P2 · esforço P · tarefa GG-UI-006 · checagem: confirmado

- **Evidência e arquivos:** BattleReplay.tsx:379-382 aplica cHpEnd e dHpEnd assim que a rodada começa; `defeated` e o placar derivam disso (395-398, 891, 942), enquanto a animação do golpe roda depois (488-509).
- **Causa provável:** A vida é calculada por rodada, e a animação, por evento.
- **Impacto técnico:** O log já traz `value` e `targetId` por dano, o que permite calcular por evento (curas não têm valor próprio e fecham no fim da rodada).
- **Impacto no jogador:** A carta aparece morta e continua atacando; não há suspense no golpe final.
- **Solução:** Durante a rodada, partir da vida inicial e descontar cada dano no momento do impacto; igualar ao valor final quando a rodada termina.
- **Pronto quando:** A caveira e o placar só mudam depois da animação do golpe que derruba a carta, a 1x e no modo rápido.
- **Depende de:** Fazer junto com o ajuste de tempos

## Achado 47

**No celular, montar o time é um vai e vem de ~1.000 px, e a coleção abre como tabela**

Gravidade P2 · esforço M · tarefa GG-COLLECTION-001 · checagem: confirmado

- **Evidência e arquivos:** Arena em 375 px com 10 cartas (medido): altura 2.233 px, botão de batalha em y=723, espaços empilhados de 803 a 1.499, primeira carta em 1.754, em caixa com rolagem própria (TeamBuilderUI.tsx:1663, 1767). CollectionClient.tsx:187 inicia em 'LIST', tabela de 9 colunas; a escolha de grade não é salva.
- **Causa provável:** Espaços em 1 coluna abaixo de 640 px e padrão de lista herdado do desktop.
- **Impacto técnico:** Mudança de layout nos dois componentes.
- **Impacto no jogador:** Não dá para ver o time enquanto se escolhe. O passo 'Conheça seus devs' leva a uma tabela, sem a arte das cartas.
- **Solução:** No celular, 3 espaços compactos lado a lado, fixos com o botão de lutar, e cartas logo abaixo. Coleção em grade por padrão, com a escolha salva.
- **Pronto quando:** Em 375 px, time, botão e ao menos 3 cartas cabem na mesma tela; conta nova vê as cartas em grade.

## Achado 48

**O jogo não explica, na hora, por que a carta é rara nem por que a batalha foi ganha**

Gravidade P2 · esforço M · tarefa GG-CARD-003 · checagem: confirmado

- **Evidência e arquivos:** O motivo do título fica só em title= (Card.tsx:189), invisível no toque; seguidores e estrelas não aparecem na carta nem no detalhe da coleção (CollectionClient.tsx:577-758). A regra de raridade só está na Wiki. O resultado mostra dano, passivas e momentum (BattleReplay.tsx:617-642), sem citar vantagem de tipo ou sinergia.
- **Causa provável:** As explicações foram concentradas na Wiki (~3.330 palavras).
- **Impacto técnico:** Os dados já existem na linha da carta e no log da batalha.
- **Impacto no jogador:** Raridade parece sorte arbitrária e derrota parece injusta; o vínculo com o GitHub real, que é o diferencial, não aparece.
- **Solução:** Na revelação e no detalhe: 'Legendary: 12 mil seguidores · 48 mil estrelas'. No resultado, uma frase com o fator principal e uma sugestão de troca.
- **Pronto quando:** Toda carta aberta mostra em texto o motivo da raridade; todo resultado traz uma frase de motivo coerente com o log.
- **Depende de:** Cartas anônimas não podem mostrar números do GitHub

## Achado 49

**Falhas de acessibilidade na batalha, no minigame e no login**

Gravidade P2 · esforço M · tarefa GG-UI-007 · checagem: confirmado

- **Evidência e arquivos:** Replay e resultado sem role=dialog, foco ou aria-live (BattleReplay.tsx:551, 737-747, 958-1063). Carta revelada não anunciada (BoosterReveal.tsx:1043). E-mail e senha sem rótulo (login/page.tsx:107-126). Minigame ignora 'reduzir movimento' (HackingMiniGame.css:59, 435, 529-535). Abas da Arena, Loja e Coleção sem estado; raridade só por cor no replay (128-134).
- **Causa provável:** A rodada de acessibilidade cobriu os modais comuns; as telas cheias próprias ficaram de fora.
- **Impacto técnico:** useDialog e MotionConfig já existem e podem ser reusados.
- **Impacto no jogador:** Quem usa leitor de tela não acompanha a batalha nem ouve qual carta saiu; quem é sensível a movimento recebe cintilação contínua.
- **Solução:** Aplicar useDialog ao replay, aria-live no resultado e na carta virada, rótulos no login e nos controles, aria-pressed nas abas, texto da raridade no replay e pular o minigame quando 'reduzir movimento' estiver ativo.
- **Pronto quando:** Batalha e abertura completas só com teclado e leitor de tela, com vencedor e carta anunciados; nenhuma animação infinita com 'reduzir movimento'.

## Achado 50

**Links compartilhados e README não identificam quem trouxe a pessoa**

Gravidade P2 · esforço P · tarefa GG-GROWTH-003 · checagem: confirmado · reúne 2 achados

- **Evidência e arquivos:** CTA '/try' sem ref em src/app/card/[login]/page.tsx:75, src/app/u/[username]/page.tsx:103 e src/app/replay/[id]/page.tsx:110; markdown do README sem ref em src/components/GitHubConnect.tsx:133. Só inviteLink leva ref (src/lib/referral.ts:26). Não há UTM no código.
- **Causa provável:** Compartilhamento (PR #39) e indicação (PR #40) foram feitos em separado.
- **Impacto técnico:** Impossível saber qual superfície traz gente. ReferralCapture lê ?ref só na montagem do layout (src/components/ReferralCapture.tsx:11-15), então um Link interno com ref não seria capturado.
- **Impacto no jogador:** Quem põe a carta no README não recebe os 200 BITS da indicação.
- **Solução:** Na página da carta com Signature, usar o dono como indicador; em /u, o próprio jogador; no replay, o desafiante. Acrescentar ref e src nos links do ShareButtons e fazer o ReferralCapture reagir à navegação.
- **Pronto quando:** Visitante que chega por um README já colado, abre o pack e cria conta com GitHub fica com referredById do dono da carta.

## Achado 51

**Desafiante e quem pede amizade não são avisados da resposta**

Gravidade P2 · esforço P · tarefa GG-GROWTH-001 · checagem: confirmado

- **Evidência e arquivos:** pushNotification não é chamado em src/lib/challengeService.ts, em src/app/api/battle/challenge/[id]/route.ts nem em src/app/api/friends/accept/route.ts.
- **Causa provável:** O sino só calcula pedidos e desafios recebidos (src/app/api/notifications/route.ts:32-55).
- **Impacto técnico:** Nenhum
- **Impacto no jogador:** Quem mandou o link não sabe que alguém aceitou nem se ganhou a aposta. O loop social fica sem fecho.
- **Solução:** Avisar o desafiante com o resultado e o link do replay; avisar quem pediu amizade quando for aceita.
- **Pronto quando:** Ao aceitar um desafio, o desafiante vê no sino o resultado com link para /replay/<id>.
- **Depende de:** Textos em en e pt-BR.

## Achado 52

**Sinergias por família funcionam; a postura Ship/Balanced/Refactor não**

Gravidade P3 · esforço M · tarefa GG-SYNERGY-001 · checagem: confirmado em parte

- **Evidência e arquivos:** Protótipo em Ranked. Famílias (280 coleções, 4.480 batalhas por célula): o ganho de montar bem às cegas sobe de +4,9 pp hoje para +7,1 (+5%/+10%), +11,0 (+8%/+16%) e +17,2 (+12%/+24%). Postura com números intuitivos: Refactor vence Balanced em 56% a 67%. Postura equilibrada: a melhor escolha com rival conhecido rende só +1,6 a +2,9 pp (n=8.144).
- **Causa provável:** A batalha dura 53 turnos, então redistribuir dano no tempo domina ou se anula. A família muda quais cartas compensa usar.
- **Impacto técnico:** Famílias cabem em applySynergies e reaproveitam WEEKLY_SPRINT_FAMILIES. A postura exigiria estado novo no motor, na tela e no replay.
- **Impacto no jogador:** As famílias dão motivo para colecionar além da raridade. A postura seria uma escolha sem consequência.
- **Solução:** Adotar famílias em torno de +8%/+16%, rebalanceando Misto e Rust junto. Tirar a postura do ROADMAP, ou só retomá-la depois de mostrar o rival.
- **Pronto quando:** No simulador, o ganho de montar bem às cegas fica em pelo menos +10 pp, e nenhum trio passa de 65% contra o campo.
- **Depende de:** Mostrar o rival rende mais e deve vir antes
- **Correção:** Famílias em torno de +8%/+16% são promissoras em simulação sintética, com ganho de +11 pp para um otimizador, não para uma pessoa. A postura única escolhida antes da luta rende pouco. A versão por confronto, com reação ao estado da luta, não foi testada, então não há base para tirá-la do ROADMAP. É melhoria futura, sem urgência com 0 batalhas.

## Achado 53

**O backup diário pode esgotar sozinho o tráfego do Neon**

Gravidade P3 · esforço M · tarefa GG-CORE-002 · checagem: confirmado

- **Evidência e arquivos:** .github/workflows/backup.yml roda pg_dump completo todo dia pela rede pública; cada batalha ocupa ~47 KB em texto no dump (medido).
- **Causa provável:** O dump sai descomprimido do banco e leva todos os logs de replay.
- **Impacto técnico:** No Neon Free (5 GB por mês), cerca de 3.400 batalhas guardadas bastam para gastar a cota só com backup. Plano atual não verificado.
- **Impacto no jogador:** O banco seria suspenso sem relação aparente com o uso.
- **Solução:** Compactar o log (5,4 KB em formato de listas) ou apagar logs antigos de PvE; acompanhar o tráfego; backup completo semanal somado à restauração por ponto no tempo do Neon.
- **Pronto quando:** O tráfego mensal estimado do backup fica abaixo de 20% da cota com 10 mil batalhas.
- **Depende de:** BattleReplay.tsx:385 e 489 leem a frase em inglês do log; trocar por campos antes de compactar

## Achado 54

**Cada carga de página leva 117 KB de textos e a foto do jogador embutida**

Gravidade P3 · esforço M · tarefa GG-CORE-002 · checagem: confirmado

- **Evidência e arquivos:** layout.tsx:58 usa NextIntlClientProvider sem escolher mensagens, e a versão 4 herda todas: 116.983 B em pt-BR (34.712 com brotli), incluindo wiki (23,7 KB) e apiErrors (12,4 KB). session.ts:12 lê User.image em toda página, duas vezes (layout e página), e layout.tsx:60 a envia ao cliente.
- **Causa provável:** Provedor global de textos e imagens guardadas em base64 na linha do usuário.
- **Impacto técnico:** Avatar pode ter até 300 KB (400 KB em base64) e aparece também em listas de amigos, rankings e histórico.
- **Impacto no jogador:** Primeira carga mais lenta no celular.
- **Solução:** Enviar só os grupos de texto usados no cliente; guardar imagens em armazenamento de arquivos ou servir por rota com cache; usar cache() em getCurrentUser.
- **Pronto quando:** Textos no HTML abaixo de 40 KB e nenhuma imagem em base64 no HTML.

## Achado 55

**Não existe central de desenvolvimento, backlog estruturado nem feature flag**

Gravidade P3 · esforço M · tarefa GG-ADMIN-002 · checagem: confirmado

- **Evidência e arquivos:** ROADMAP.md tem 793 linhas e 112 KB e mistura estado, regras, decisões, histórico e pendências. /dev/cards é só galeria e responde 404 em produção. Preços, recompensas e limites são constantes em código. GitHub Issues não foi verificado.
- **Causa provável:** O documento nasceu como passagem de bastão entre sessões.
- **Impacto técnico:** Prioridades difíceis de filtrar; desligar polling, OG ou sorteio ao vivo numa emergência exige deploy.
- **Impacto no jogador:** Correções urgentes demoram mais.
- **Solução:** Separar estado, decisões e backlog em arquivos com campos fixos; tabela GameConfig com cache de 60 s, validação e valor padrão no código, usada também para flags.
- **Pronto quando:** Uma flag muda o comportamento em produção em até 60 s sem deploy, e cada pendência tem prioridade, esforço e critério de aceite.

## Achado 56

**Fora da carta, o visual parece painel de SaaS e muda a cada página**

Gravidade P3 · esforço G · tarefa GG-ART-001 · checagem: confirmado

- **Evidência e arquivos:** 6 gradientes diferentes em títulos, nenhum igual ao da marca (StoreClient.tsx:581, BattleClient.tsx:271, friends/page.tsx:110, leaderboard/page.tsx:302, LeagueClient.tsx:176, profile/[username]/page.tsx:331). Emoji como arte em ~30 arquivos. Na batalha a carta vira outro desenho (BattleReplay.tsx:118-258). 30 packs usam o mesmo desenho e só mudam o gradiente (BoosterReveal.tsx:120-156).
- **Causa provável:** A identidade nova foi aplicada à carta e ao pack, não às telas em volta.
- **Impacto técnico:** 4 implementações de carta e 4 de pack dificultam a consistência.
- **Impacto no jogador:** A carta bonita aparece na abertura e some justamente na batalha; o conjunto parece menos jogo.
- **Solução:** Um título e um botão principal da marca, versão compacta da carta com a moldura por raridade para batalha e montador, um símbolo por pack e ícones no lugar de emoji.
- **Pronto quando:** Todas as páginas usam o mesmo título e botão principal; a carta na batalha tem a moldura da raridade; cada pack se reconhece sem ler o nome.
- **Depende de:** docs/visual-proposta.html

## Achado 57

**Resultado da primeira escalação demora de 7 a 14 dias**

Gravidade P3 · esforço M · tarefa GG-SOCIAL-001 · checagem: confirmado em parte

- **Evidência e arquivos:** A escalação vale só para a rodada seguinte (src/lib/leagueService.ts:184-198); o fechamento ocorre 6 h depois do fim (:207-220) e depende do cron diário. ROADMAP.md:65 registra 0 escalações em 3 rodadas.
- **Causa provável:** Modelo do Cartola aplicado sem rodada de estreia.
- **Impacto técnico:** Nenhum
- **Impacto no jogador:** O novato escolhe 5 devs e nada acontece no dia. O convite na Loja compete com recompensas imediatas.
- **Solução:** Logo após salvar, mostrar quanto o time teria feito na semana passada. Não investir mais na Liga até haver escalações.
- **Pronto quando:** Ao salvar, o jogador vê na hora a pontuação simulada da última semana fechada.
- **Depende de:** Dados de forma já gravados em LeaguePrice.
- **Correção:** O resultado final sai de 7 a 14 dias depois, mais a espera do cron. Mas os pontos parciais são atualizados uma vez por dia assim que a rodada começa (scoreRound), então o primeiro retorno vem entre 1 e 8 dias. A simulação da semana passada é boa ideia, mas não é prioridade sem uso.
