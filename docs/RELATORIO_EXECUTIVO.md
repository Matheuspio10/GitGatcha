# Relatório executivo da auditoria

> Diagnóstico, direção e próximos passos do Git Gacha. 23/12/2026, commit `075c6ea`. Nenhuma mudança foi feita no jogo.
> **Como ler:** "medido" veio do código, do banco ou do navegador. "Simulado" usou o motor real com cartas sintéticas. "Avaliação" é opinião profissional. Nenhum resultado aqui vem de playtest com pessoas, porque nenhum foi feito.

## Em cinco frases

1. O jogo está bem construído e **ninguém joga**: uma conta com ação voluntária desde outubro, nenhum cadastro novo desde março.
2. A atividade que parecia existir eram **prêmios automáticos pagos a contas paradas**.
3. A primeira sessão quebra justamente no celular, e o rival secreto transforma a parte estratégica em sorte.
4. A proposta é parar de somar recursos e testar uma ideia central, o **Repo do Dia**: um repositório real por dia, igual para todos, vencível com cabeça e sem coleção.
5. Depois de um lançamento pequeno, há um **portão** com número combinado antes: seguir, tentar mais uma vez ou parar.

## 1. Diagnóstico atual

Um jogo de cartas com devs reais do GitHub, feito em Next.js, com packs, batalha automática de três contra três, forja, torre, temporadas, trocas, liga, replays e dois idiomas. Foram 60 PRs entre outubro e novembro. Na leva de março, 12 pessoas ganharam cartas na primeira semana, 7 na segunda e 1 na terceira. Das 20 contas, 7 voltaram no dia seguinte e 1 passou de um mês: nossa leitura é que **a curiosidade existe e falta motivo para ficar.** O grupo é pequeno demais para provar.

## 2. Avaliação técnica

Boa. Tipos e lint limpos, 283 testes passando, histórico de BITS confiável, CI e backup diário. **Não há motivo para reescrever.** Fraquezas: nenhum teste de tela, rota ou banco; ninguém é avisado quando algo quebra; abrir um pack executa de 144 a 169 comandos no banco; dependências precisam de atualização. Ver [`ARCHITECTURE.md`](architecture/ARCHITECTURE.md).

## 3. Avaliação de game design

| Aspecto | Nota | Por quê |
|---|---:|---|
| Abertura de pack | 8 | Gesto, suspense e som muito bons. Pessoas sem contexto tiram o peso |
| Coleção | 5 | A carta é linda e não conta quem é a pessoa |
| Estratégia | 4 | O motor tem profundidade. A tela esconde o rival |
| Progressão | 5 | Na simulação, três Legendaries em dois a cinco dias. Depois, pouco a buscar |
| Primeira sessão | 3 | Excesso, derrota provável e telas encobertas no celular |
| Motivo para voltar | 2 | Tarefas, não curiosidade |

## 4. Inventário completo

Em [`CURRENT_STATE_AUDIT.md`](CURRENT_STATE_AUDIT.md), com estado, uso real e observação de cada funcionalidade.

## 5. Os 20 maiores problemas

Lista ordenada em [`CURRENT_STATE_AUDIT.md`](CURRENT_STATE_AUDIT.md#6-os-20-maiores-problemas). Os cinco primeiros: ninguém volta; a métrica enganava; falta motivo para amanhã; o rival é secreto; um dev não vê a própria carta. Evidência e arquivo de cada um em [`AUDIT_FINDINGS.md`](AUDIT_FINDINGS.md).

## 6. As 20 maiores oportunidades

Em [`CURRENT_STATE_AUDIT.md`](CURRENT_STATE_AUDIT.md#7-as-20-maiores-oportunidades). As três com melhor relação entre valor e esforço: mostrar o rival, contar a história da carta e guardar retratos desde já.

## 7. Auditoria do GitHub

- **O sorteio é justo de verdade.** Todo dev elegível tem a mesma chance.
- **A cota de busca é o teto do jogo:** 30 por minuto. Pelo cálculo, um token satura perto de 900 jogadores por dia.
- **A reserva cobre cerca de 3 packs.** No dia da auditoria, só tinha Commons.
- **A carta é ligada ao login**, que pode mudar de dono. Precisa do id numérico.
- **Não há histórico.** Cada atualização apaga o passado.

Ver [`CARDS_AND_GITHUB.md`](systems/CARDS_AND_GITHUB.md).

## 8. Auditoria matemática

| Pergunta | Resposta |
|---|---|
| Chance de Legendary por pack | 15%, ou cerca de 16% com o bônus de estrelas |
| Packs até a primeira Legendary | Média 6,6, mediana 5, P95 19, P99 29 |
| A garantia de 30 packs importa? | Dispara em 0,9% dos ciclos. É rede de segurança |
| Cartas nas coleções de hoje | 35% Legendary, herança das regras de março |
| Double Callback | O texto sugere +49,5% de dano. O real é de +13,5% a +16,5% |
| Passivas nulas | Kotlin, trio JavaScript e trio Go |
| O que decide uma luta de Ranked (simulado) | 40% atributos, 31% linguagens, 23% ordem, 6% sorte. Com o rival secreto, a parte dele nas linguagens e na ordem funciona como sorte |
| Commons vencem Legendaries? (simulado) | Sim: 65,5% quando estão treinadas e têm vantagem de tipo sobre o time todo |

Ver [`BATTLE.md`](systems/BATTLE.md) e [`PACKS_AND_ECONOMY.md`](systems/PACKS_AND_ECONOMY.md).

## 9. Avaliação crítica da experiência

**Onde acertamos:** pack sem cadastro, visual da carta, chances transparentes, respeito a quem quer sair.

**Onde erramos.** No teste, o pack inicial trouxe o cocriador do Ember.js. A carta dizia *"Master of the C++ shadows"*. O jogo tinha uma descoberta ótima na mão e não contou. Logo antes, a lista de primeiros passos cobriu o pack. Logo depois, a tela disse "O cofre está vazio".

Ver [`PLAYER_EXPERIENCE.md`](systems/PLAYER_EXPERIENCE.md).

## 10. Benchmark de mercado

- **"Meu perfil virou carta" já tem dono:** o GitFut marca 1,38 milhão de cartas avaliadas. Não é jogo e não dá motivo para voltar.
- **O caso de crescimento mais próximo é brasileiro:** o Git City.
- **O parente direto, GitPacks,** tem compartilhamento, indicação e missões, e 28 nomes no ranking. Ter o botão não basta.
- **Espaço aberto:** jogar com devs dos outros, e não só ver a si mesmo.
- **Tendência:** jogos de coleção estão criando modos que não usam a coleção.

Ver [`MARKET.md`](product/MARKET.md).

## 11. Mecânicas originais

Quarenta avaliadas em [`INNOVATION_LAB.md`](experimental/INNOVATION_LAB.md).

**O que a simulação derrubou:** a dívida técnica como postura antes da luta, uma das ideias do pedido original. Nas versões testadas, ou uma opção dominava ou a escolha quase não mudava o resultado. A ideia continua viva **entre** as fases do Hackathon.

**O que a simulação sustentou:** famílias de linguagens (a base do Build Your Stack) e rival à vista.

## 12. Identidade definitiva

**O repositório é o desafio.** O [Repo do Dia](experimental/MODES.md) só faz sentido neste universo, cumpre a promessa da página inicial e ensina algo todo dia.

Em 704 desafios simulados, 29% já nascem bons, ou seja, de 3 a 25% das escalações vencem. Neles, escolher ao acaso vence 12%, pegar os maiores números 65%, e casar com o rival 96%. Isso prova que existe decisão. **Não prova que é divertido.**

## 13. Arquitetura recomendada

Monólito modular, no mesmo Next.js e Postgres. Quatro adições pequenas: id numérico, retratos, eventos e chaves de emergência. Nada de microsserviços.

## 14. Estratégia de viralização

A própria carta em um passo, sem login, leva ao Repo do Dia, que gera uma grade para compartilhar. Começar no Brasil. Antes, corrigir a primeira sessão. Ver [`GROWTH.md`](product/GROWTH.md).

## 15. Estratégia de retenção

| Prazo | Motivo para voltar, no plano |
|---|---|
| Amanhã | Novo repositório e a sequência |
| Semana | Selo da semana e Torre do mesmo tema |
| Mês | Stack melhor e outro tema, que pede outro time |
| Meses | Coleção com história e, se o portão passar, Hackathon |

Ver [`RETENTION_AND_SOCIAL.md`](systems/RETENTION_AND_SOCIAL.md).

## 16. Estratégia financeira

| Jogadores por dia | Custo estimado por mês |
|---:|---:|
| 10 | Cabe nos planos grátis |
| 1.000 | cerca de R$ 240 |
| 10.000 | R$ 610 a R$ 1.000 |
| 100.000 | R$ 5.600 a R$ 11.100 |

Estimativa com preços oficiais de 23/12/2026 e consumo medido no código. O painel dos provedores não foi conferido. **Dinheiro não é o gargalo; a cota do GitHub é.** Ver [`COSTS.md`](product/COSTS.md).

## 17. Estratégia comercial

Nada antes do portão e de um parecer jurídico. Depois, apoio voluntário e apoiador cosmético ligado **ao jogador**, nunca ao dev retratado. **Nunca vender packs, BITS, sorte ou itens com pessoas.** Ver [`MONETIZATION.md`](product/MONETIZATION.md).

## 18. Escopo da versão 1.0

1. Da conta criada ao fim da primeira batalha em até 10 toques, no celular.
2. Própria carta sem login e cartas com história.
3. Repo do Dia com 60 repositórios curados e 14 dias de estoque pronto.
4. Rival à vista, seis famílias, resultado explicado e replay curto.
5. Retratos e a primeira edição.
6. Coleção em álbuns que terminam.
7. Conta com recuperação, exclusão e privacidade.
8. Medição, alertas, restauração testada e testes de ponta a ponta.
9. Identidade visual única, som e acessibilidade nos fluxos principais.

## 19. Funcionalidades descartadas ou adiadas

| Item | Decisão |
|---|---|
| Startup offline, Ship It, mercado, guildas, aplicativo em loja | Gaveta |
| Postura com dívida técnica antes da luta | Descartada nas versões testadas |
| Proteção contra duplicatas, novas raridades, moeda premium, blockchain | Não fazer |
| Profissão atribuída a pessoas reais | Não fazer |
| Forja, Ranked e Torre | Mostrar por progresso |
| Liga Dev, ligas privadas, trocas, presentes, Sprints | Fora do menu até haver população. Quem já usa mantém o acesso |
| Missões por atividade no GitHub | Trocar |

## 20. Master Roadmap

[`GIT_GACHA_MASTER_ROADMAP.md`](GIT_GACHA_MASTER_ROADMAP.md), gerado de [`planning/roadmap.json`](planning/roadmap.json): 63 tarefas em 12 fases, com dependências e critérios.

## 21. Próximas 30 tarefas

Na mesma página, em ordem, com tamanho, dependências e responsável. O bloco dos próximos 7 dias tem 13 tarefas, quase todas de uma rodada.

## 22. Central de Desenvolvimento

Especificada em [`DEV_CENTER.md`](architecture/DEV_CENTER.md). A fonte de dados, o validador e o gerador já existem (`npm run roadmap`). A tela fica para depois do portão.

## 23. Documentação produzida

Índice em [`README.md`](README.md). Dois documentos ficaram fora do git, em `docs/private/`, porque o repositório é público: a revisão de segurança e os riscos jurídicos.

## 24. Próxima missão

Prompt pronto em [`planning/NEXT_MISSION.md`](planning/NEXT_MISSION.md).

## 25. Avaliação pessoal do diretor criativo

**Você jogaria?** Hoje, uma sessão. Com o Repo do Dia, abriria todo dia por algumas semanas.

**O que faria abandonar?** Assistir quase três minutos a uma luta que não decidi contra um rival que não vi.

**O que faria voltar amanhã?** Hoje, nada. No plano, curiosidade sobre o próximo repositório.

**O que faria compartilhar?** Minha carta, uma vez. A grade do dia, sempre que eu fosse bem.

**O que justificaria gastar?** Apoiar um projeto que me apresenta gente interessante. Nunca um sorteio.

**Maior potencial desperdiçado?** A história das pessoas nas cartas. Em segundo lugar, a Torre.

**O que deveria sair?** O Sprint diário como renda automática e as missões ligadas ao GitHub.

**Maior risco de fracasso?** Continuar construindo sem ninguém jogando. É confortável, produtivo e não responde nada.

**Maior diferencial?** Pessoas e projetos reais, com sorteio justo.

**Maior risco técnico?** A cota de busca do GitHub e a dependência de uma plataforma só.

**Maior risco financeiro?** Baixo. O caro seria vender algo que não deveria ser vendido.

**E se viralizasse amanhã?** O pack grátis pararia no visitante 121 de cada hora, e os seguintes veriam uma mensagem que põe a culpa neles. Sem cache, 100 mil visitas passariam do limite de CPU do plano grátis, e o site poderia ser pausado.

**Com sete dias?** As 13 primeiras tarefas do roadmap.

**Com trinta?** A própria carta e o protótipo do Repo do Dia, testado com cinco a oito pessoas.

**Com um ano?** Repo do Dia, Hackathon e edições. Nada mais.

**Se cortasse metade?** Ficariam pack, carta, coleção, batalha, Torre, compartilhamento e Repo do Dia.

**Uma só mecânica grande?** Repo do Dia.

**A hipótese a validar antes de investir mais?** Que um desconhecido termina um desafio e volta no dia seguinte sem ninguém pedir.
