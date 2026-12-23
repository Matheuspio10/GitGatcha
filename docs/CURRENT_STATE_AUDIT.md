# Auditoria do estado atual

> O que existe, o que funciona, o que está quebrado e quem usa. Retrato de 23/12/2026, commit `075c6ea` (PR #78).
> Registro completo, com evidência e arquivo de cada problema: [`AUDIT_FINDINGS.md`](AUDIT_FINDINGS.md).

## 1. Conclusão

**O jogo está tecnicamente bem feito e praticamente sem jogadores.** O núcleo (sorteio, motor de batalha, histórico de BITS, carta) é sólido. As quebras estão na superfície: celular, primeira sessão, convite e página inicial. São as partes que um recém-chegado vê primeiro.

## 2. Quem joga

Leitura agregada da produção em 23/12/2026, sem nomes nem e-mails.

| Medida | Valor |
|---|---:|
| Contas | 20, todas de março de 2026 |
| Contas novas desde então | 0 |
| Pessoas que ganharam carta, por semana de março | 12, depois 7, depois 1 |
| Retorno da leva de março: no dia seguinte, após 7 dias ou mais, após 30 ou mais | 7, 5 e 1 de 20 |
| Batalhas por semana de março | 320, depois 9, depois 9 |
| Batalhas desde outubro | 4, de 1 pessoa |
| Contas com ação voluntária desde 13/10 | 1 |
| Contas com GitHub conectado | 1 |
| Presentes, trocas, ligas privadas, partidas da Torre, indicações | 0 |
| Packs de visitante abertos na história | 2, nenhum virou conta |

**A atividade registrada era ilusão.** O `ROADMAP.md` contava de 11 a 13 jogadores ativos por semana. São contas paradas recebendo prêmio automático de Sprint: 654 pagamentos e 68.050 BITS desde outubro. O saldo somado de todos os jogadores, no início do histórico, era 7.380.

**Não verificado:** quem é a conta ativa (provavelmente o dono) e quantas pessoas visitam o site sem agir. Nada mede visita.

## 3. Como foi verificado

| Verificação | Resultado |
|---|---|
| Tipos e lint | Sem erros |
| Testes | 283 de 283 passam. São regras puras: nenhum de tela, rota ou banco |
| Jogo no navegador | Conta nova criada do zero, do pack de visitante ao fim da primeira batalha, em 646 e 375 px |
| Site publicado | Mesma versão do código. Só páginas públicas foram abertas |
| Backups | Execuções de 17 a 22/12/2026 com sucesso. Nenhuma restauração feita |
| Banco de produção | Só leitura, só números agregados |
| Simulações | Motor real, cartas sintéticas. Servem para comparar, não para prever |

**Não foi testado:** login com GitHub e Google, aparelho físico, leitor de tela, carga e o painel da Vercel e do Neon.

## 4. Inventário

Estados: ✅ validada · 🟡 parcial · 🧪 sem testes suficientes · ⚖️ desbalanceada · 🔌 desconectada · ❌ quebrada · 🕳️ ausente · 🗄️ obsoleta · 🧬 duplicada.
"Uso" é o uso real em produção. As taxas de vitória são de simulação.

### Núcleo

| Funcionalidade | Estado | Uso | Observação |
|---|---|---|---|
| Sorteio uniforme de devs | ✅ | 1 | Testado com qui-quadrado |
| Reserva de cartas pré-sorteadas | 🧪 | 1 | Cobre cerca de 3 packs. No dia, só havia Commons |
| Packs regionais | ❌ | baixo | Siglas ambíguas: na faixa Rare, 56% do pool do Canadá só entra pela sigla CA |
| Pack inicial e "Maintainers" | 🧬 | baixo | Mesmo filtro, preço e garantia. O texto do primeiro promete um filtro que não existe |
| Selo "≥1 Rare" | 🗄️ | — | A quinta carta já é sempre Rare ou melhor |
| Chances publicadas | ✅ | — | Iguais às aplicadas |
| Garantia de Legendary | ✅ | 1 | O inventário mostra 15% quando já é 100% |
| Forja | 🟡 | 0 | Pode cobrar uma raridade e entregar outra |
| Carta viva | 🟡 | automático | 30 cartas por dia sem tráfego. Não guarda histórico |
| Identidade da carta | 🟡 | — | Ligada ao login, não ao id numérico |
| Edições e retratos | 🕳️ | — | Só existe a Signature |

### Batalha

| Funcionalidade | Estado | Uso | Observação |
|---|---|---|---|
| Motor 3 contra 3 | ✅ | 1 | Viés de lado de 0,8 ponto. Sem laço infinito |
| Montador de time | ❌ | 1 | Time some após a luta e é apagado ao trocar de liga. A ordem não é salva |
| Replay no celular | ❌ | 1 | Pausar, velocidade e pular fora da tela |
| Replay no computador | 🟡 | 1 | Mediana de 2 min 52 s em velocidade normal |
| Escolha do rival | ⚖️ | 1 | Pack inicial vence cerca de 36% da primeira luta |
| Passivas | ⚖️ | 1 | De 0 (Kotlin) a +12,6 pontos (Shell) |
| Sinergias | ⚖️ | 1 | Trio JavaScript e trio Go têm efeito zero |
| Stamina | ⚖️ | 1 | Segunda luta cai de 50% para 31%. A tela informa outro limite |
| Lealdade | ⚖️ | 1 | Vantagem de até 87% com cartas iguais |
| Ligas | ⚖️ | 1 | Diversity domina. Legendary dá prejuízo a quem tem só 3 |
| Torre | ✅ | 0 | A melhor decisão do jogo: mostra o rival |
| Ranked e temporadas | 🟡 | 0 | Faltam pessoas. Ordem da defesa arbitrária |

### Retenção e social

| Funcionalidade | Estado | Uso | Observação |
|---|---|---|---|
| Missões | 🟡 | 1 | De 2 a 3 das 3 diárias dependem de abrir packs |
| Calendário de login | ⚖️ | 1 | Quem varia o horário resgata cerca de 4 vezes por semana, não 7 |
| Sprints | ⚖️ | automático | Paga quem não joga |
| Liga Dev e ligas privadas | 🧪 | 0 | Nenhuma escalação paga |
| Desafio por link | ❌ | 0 | O destino se perde no login |
| Presentes e trocas | ✅ | 0 | Bem protegidos, sem uso |
| Indicação | 🟡 | 0 | Só um tipo de link leva o indicador |
| Notificações | 🟡 | automático | Não avisa quem criou o desafio |
| E-mail, push, Discord | 🕳️ | — | Nada alcança quem saiu |

### Entrada

| Funcionalidade | Estado | Uso | Observação |
|---|---|---|---|
| Página inicial | 🟡 | — | Não mostra o jogo. Sem prévia de link |
| Pack de visitante | 🟡 | 2 | Bom fluxo. Teto de 120 por hora para o mundo todo |
| Ver a própria carta sem login | 🕳️ | — | 404 para quase todo dev |
| Carta Signature | 🔌 | 1 | Entregue sem nenhum aviso |
| Boas-vindas e primeiros passos | 🟡 | — | A lista cobre o pack no celular. O passo 1 completa antes da hora |
| Recuperar senha | 🕳️ | — | Quem esquece perde a conta |

### Operação

| Funcionalidade | Estado | Observação |
|---|---|---|
| Histórico de BITS | ✅ | Porta única, conferido em produção em 01/11 |
| CI | ✅ | Tipos, lint, testes e build |
| Teste de concorrência | 🟡 | 11 cenários, manual |
| Backup | 🟡 | Funciona. Pode ser desativado por inatividade perto de 02/01/2027 |
| Medição de produto, alertas, chaves de emergência | 🕳️ | — |
| Testes de tela e de banco no CI | 🕳️ | — |
| Tabelas `BoosterFallbackDev` e `BattleRound` | 🗄️ | Restos de versões antigas |
| Sons | 🔌 | 17 de 24 nunca tocam |

## 5. Diferenças encontradas

| Entre | Diferença |
|---|---|
| Código e site publicado | Nenhuma: os dois estão na PR #78 |
| `ROADMAP.md` e realidade | Jogadores ativos por semana; "cadastro novo respeita o destino do link" |
| Texto do jogo e regra | "Batalhas de repositório"; filtro do pack inicial; limite da stamina; Double Callback; siglas regionais |
| Planejado e abandonado | "Comprar BITS, em breve"; sinergia Big Tech com Indie, já removida |

## 6. Os 20 maiores problemas

| # | Problema | Tarefa |
|---:|---|---|
| 1 | Ninguém volta e ninguém chega: 1 pessoa ativa em 10 semanas | [F4 e F5](GIT_GACHA_MASTER_ROADMAP.md) |
| 2 | A métrica de atividade media contas paradas | GG-ANALYTICS-001 |
| 3 | Não há motivo claro para voltar amanhã | GG-PVE-002 |
| 4 | O rival secreto transforma estratégia em sorte | GG-BATTLE-005 |
| 5 | Um dev não consegue ver a própria carta | GG-GROWTH-002 |
| 6 | O primeiro pack no celular fica encoberto | GG-UI-002 |
| 7 | O replay no celular não pode ser pulado | GG-UI-001 |
| 8 | O novato perde a maior parte das primeiras lutas | GG-BATTLE-001 |
| 9 | O time montado some depois da luta | GG-UI-003 |
| 10 | A segunda luta seguida já é punida, sem aviso correto | GG-BATTLE-002 |
| 11 | A página inicial não mostra o jogo nem tem prévia | GG-UI-004 |
| 12 | O convite de um amigo termina na Loja | GG-GROWTH-001 |
| 13 | As cartas não contam por que a pessoa importa | GG-CARD-003 |
| 14 | O visitante 121 da hora é barrado e culpado | GG-INFRA-002 |
| 15 | Missões ligadas a atividade no GitHub | GG-GITHUB-001 |
| 16 | O backup pode parar em janeiro, sem restauração testada | GG-INFRA-001 |
| 17 | Dependências desatualizadas | GG-SEC-001 |
| 18 | Ninguém é avisado quando algo quebra | GG-ADMIN-001 |
| 19 | Excesso de sistemas no primeiro dia | GG-UI-005 |
| 20 | Conta sem recuperação, exclusão nem política de privacidade | GG-SEC-002 |

## 7. As 20 maiores oportunidades

| # | Oportunidade | Por que é grande | Tarefa |
|---:|---|---|---|
| 1 | Repo do Dia | Ritual diário que não exige coleção nem multidão | GG-PVE-001 |
| 2 | Mostrar o rival | Na simulação, +13 a +27 pontos para quem decide bem | GG-BATTLE-005 |
| 3 | Própria carta em um passo | É como os projetos parecidos cresceram. São poucos casos | GG-GROWTH-002 |
| 4 | Projeto em destaque na carta | A história já está nos dados | GG-CARD-003 |
| 5 | Retratos das cartas | Valor que só cresce, e só existe se começar agora | GG-CARD-002 |
| 6 | Sinergias por família | Na simulação, dobra o ganho de quem monta bem | GG-SYNERGY-001 |
| 7 | Prêmio guardado como convite de volta | Aproveita BITS que o jogo já distribui | GG-ECON-001 |
| 8 | Explicar a derrota | Transforma frustração em nova tentativa | GG-BATTLE-004 |
| 9 | Compartilhar na revelação | O momento de maior emoção não tem botão | GG-GROWTH-003 |
| 10 | Torre em destaque | O modo mais estratégico está escondido numa aba | GG-UI-005 |
| 11 | Hackathon | Expansão com as mesmas peças | GG-RUN-001 |
| 12 | Álbuns finitos | Objetivo que termina, num universo infinito | GG-COLLECTION-001 |
| 13 | Edições e "antes da fama" | Colecionismo impossível com personagem fictício | GG-CARD-004 |
| 14 | Replay curto | De 3 minutos para 40 segundos | GG-BATTLE-003 |
| 15 | Identidade da carta em todo o jogo | A melhor peça visual já existe | GG-ART-001 |
| 16 | Cache das páginas públicas | Aguenta um pico por quase nada | GG-INFRA-003 |
| 17 | Público brasileiro | O caso mais próximo de crescimento começou aqui | GG-GROWTH-004 |
| 18 | Reivindicar a carta | O retratado vira divulgador | GG-CARD-005 |
| 19 | Sons que já existem | Prontos e desligados | GG-AUDIO-001 |
| 20 | Retrospectiva de 2027 | Pico anual previsível | GG-GROWTH-005 |

## 8. O que está bom e deve ser preservado

- **Sorteio justo de verdade**, com teste estatístico. Raro em jogos deste gênero.
- **Chances transparentes**, iguais às aplicadas.
- **O visual da carta** e a abertura do pack.
- **Pack sem cadastro**, com as cartas guardadas para depois.
- **Regras puras e testáveis.** Foi isso que permitiu simular o Repo do Dia sem mudar o jogo.
- **Histórico de BITS** com porta única.
- **Página de remoção** para devs, com prova de posse.
- **Dois idiomas**, com números vindos do código.

## 9. Leituras por área

[Batalha](systems/BATTLE.md) · [Packs e economia](systems/PACKS_AND_ECONOMY.md) · [Cartas e GitHub](systems/CARDS_AND_GITHUB.md) · [Experiência](systems/PLAYER_EXPERIENCE.md) · [Retenção e social](systems/RETENTION_AND_SOCIAL.md) · [Arquitetura](architecture/ARCHITECTURE.md)
