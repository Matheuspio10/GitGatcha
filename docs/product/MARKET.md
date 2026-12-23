# Mercado: o que já tem dono e o que está aberto

> Para que serve: decidir onde o Git Gacha disputa atenção e o que aprender com quem já tentou. Data: 23/12/2026.
> Como divulgar está em [`GROWTH.md`](GROWTH.md). As regras do modo principal estão em [`MODES.md`](../experimental/MODES.md).

## O que importa

1. **"Meu perfil do GitHub virou uma carta" já tem dono.** O contador do GitFut marca 1.382.901 cartas avaliadas [C2]. Há mais de uma dezena de geradores parecidos. Para nós, a carta própria é **porta de entrada**, não produto.
2. **"O GitHub como mundo" também tem dono, e é brasileiro.** O Git City tem 6.027 estrelas [C1].
3. **Na pesquisa não apareceu nenhum desafio diário em que um repositório real é o adversário e devs reais são as cartas.** É o espaço que o Repo do Dia quer ocupar. Não buscamos esse recorte de propósito, então vale repetir a busca antes do lançamento.
4. **Espaço vazio não prova demanda.** O GitPacks coleciona devs, tem compartilhamento e indicação, e o ranking mostra 28 entradas [C4]. Colecionar devs, sozinho, não trouxe gente.
5. **Quem cresceu mostrava a pessoa em um passo, sem login.** São poucos casos. É correlação, não prova.

**Consequência:** entrar pela carta própria, prender pelo desafio diário e só depois mostrar a coleção. Isso ainda é hipótese. O teste é o portão da tarefa GG-GROWTH-004.

### Como ler

| Marca | Significado |
|---|---|
| Código entre colchetes, como [C1] | Fonte externa. A lista está no fim, com acesso em 23/12/2026 |
| *Leitura nossa* | Conclusão deste projeto, sem fonte que a afirme |
| "Não encontrado" | Procuramos e nenhuma fonte pública traz o dado |

Não jogamos os concorrentes. As descrições vêm de páginas, READMEs e código públicos.

---

## 1. Mapa de espaços

| Espaço | Situação | Quem ocupa | Nossa decisão |
|---|---|---|---|
| Perfil vira carta em imagem | Tomado e saturado | GitFut e mais de uma dezena de clones | Só como porta de entrada (GG-GROWTH-002) |
| Cidade ou mundo 3D | Tomado | Git City | Não disputar |
| Gráfico jogável no README | Tomado | snk | Usar o README só como canal |
| Comparar dois perfis | Saturado | Duelo do GitFut e dezenas de "GitHub Battle" | Não disputar |
| Bicho que come commits | Disputado, sem líder claro | GitMon e vários pequenos | Não disputar |
| Repositório como carta | Ocupado, com pouco público visível | RepoCards e Stard | Não é o nosso tema |
| Contribuidores de um repositório como cartas | Ocupado, com pouco público visível | GitPacks | Só como tema de álbum (GG-COLLECTION-001) |
| **Repositório do dia como desafio, com devs como cartas** | **Aberto, a confirmar** | Ninguém encontrado | **Aposta central** (GG-PVE-001 e GG-PVE-002) |
| **Coletar qualquer dev do GitHub em packs** | **Aberto** | Ninguém encontrado | Já existe no jogo. Vira o segundo motivo para ficar |
| **Batalha em time com devs de outras pessoas** | **Aberto** | O GitFC Arena é vizinho | Já existe. Melhorar depois do portão (GG-BATTLE-005) |
| Liga de fantasia por atividade real | Vazio | Nenhum projeto ativo encontrado | Guardar. Só reabrir com pelo menos 50 ativos por semana (GG-SOCIAL-001) |
| Trocas de cartas de devs | Aberto | O TechDex TCG anuncia trocas, mas de cartas de tecnologias [C18] | Escondido até haver população (D-05) |

**Por que a Liga Dev não é o carro-chefe, se é o espaço mais vazio:** ela demora dias para dar retorno, precisa de gente e teve zero escalações pagas aqui. O raciocínio completo está na [ADR-0001](../decisions/ADR-0001-development-strategy.md).

---

## 2. Posicionamento

> **Os outros transformam você em carta e param aí. Aqui, todo dia um repositório real vira um desafio, e devs de verdade são as cartas para vencê-lo.**

| Uso | Frase |
|---|---|
| Uma linha | Um desafio por dia com um repositório real e devs de verdade como cartas. |
| Para quem pergunta "e o GitFut?" | O GitFut mostra a sua carta. Aqui você joga. |
| Para quem não programa | Um quebra-cabeça de cartas de dois minutos, e cada carta é uma pessoa que existe. |

As frases só podem ir ao ar com o Repo do Dia publicado (GG-PVE-002). Hoje a página inicial já promete "batalhas de repositório", que não existem. A correção está em GG-UI-004.

**O que não prometer:** avaliação profissional, "melhor dev", dinheiro ou vantagem paga.

---

## 3. Concorrentes diretos

Estrelas vêm da API pública do GitHub em 23/12/2026 [C1]. Estrela mede interesse no repositório, não uso.

| Projeto | O que é | Estrelas | Situação em 23/12/2026 | Uso público conhecido | O que falta em relação a nós |
|---|---|---:|---|---|---|
| **GitFut** | Perfil vira carta no estilo de futebol, com nota até 99 | 2.697 | No ar. Último envio de código em 05/08 | 1.382.901 cartas avaliadas [C2]. São consultas, não pessoas | Coleção, progresso e motivo para voltar amanhã |
| **Git City** | Cada dev é um prédio numa cidade 3D | 6.027 | No ar e ativo, com retrospectiva de 2026 | Mais de 80 mil prédios e cerca de 180 mil visitantes em dois meses [C7] | O centro é a cidade, não um jogo de cartas |
| **GitPacks** | Packs com contribuidores de um repositório | 3 | No ar. Último envio em 16/12 | 28 entradas no ranking [C4] | Batalha em time. Análise em [`analise-gitpacks.md`](../analise-gitpacks.md) |
| **GitFC Arena** | Seu perfil, seus repositórios e suas linguagens viram um time de 5 [C12] | 1 | No ar. Último envio em 10/11 | Não encontrado | Devs de outras pessoas como cartas |
| **Stard** | Repositórios que você marcou com estrela viram um autobattler por rodadas [C14] | 85 | No ar e ativo. Criado em 26/09 | Não encontrado | Pessoas como cartas |
| **RepoCards** | Gacha em que a carta é um repositório [C16] | Não encontrado | No ar. Lançado em 30/03 | Não encontrado | Batalha, e a pessoa se ver no jogo |
| **TechDex TCG** | Cartas de tecnologias dentro do VS Code, em português | Não encontrado | Atualizado em 09/07 | 47 instalações [C19] | Pessoas como cartas |
| **Creator / Gacha** | Criadores do YouTube viram cartas, com batalha 5 contra 5 | 0 | Último envio em 22/10 [C20] | Não encontrado | Outra fonte de dados |
| **Epic Dev Battles** | Luta retrô entre dois perfis | Não encontrado | Página responde | 123 votos no Product Hunt [C13] | Coleção e retorno |
| **OctoCanvas** | Coleção da organização `github`, com cartas "Devémon" | 60 | No ar e ativo [C15] | Não encontrado | É gerador, não jogo |
| **snk** | Cobrinha que come o gráfico de contribuições | 6.243 | Ativo desde 2020 | 2.309 forks | É um enfeite para o README |
| **Wikigacha** | Gacha com artigos da Wikipédia. Não usa o GitHub | Não se aplica | Lançado em 24/02 | Total de jogadores não encontrado [C17] | Referência de formato, não concorrente direto |

**Quatro para olhar todo mês:** GitFC Arena (batalha), Stard (autobattler), GitFut (o autor cogitou elencos [C3]) e GitPacks.

### Como cada um cresceu

| Projeto | O que aconteceu | Lição para nós (*leitura nossa*) |
|---|---|---|
| GitFut | Feito em cerca de uma semana. O autor declara mais de 100 mil visitantes e 450 mil cartas na primeira semana, puxados pelo Reddit [C3]. No Product Hunt teve 21 votos | O resultado pessoal em um passo faz a pessoa publicar sozinha |
| Git City | O autor relata 11.800 devs em 12 dias [C8] e o salto de 12 mil para 30 mil mais tarde, em março [C9] | Imagem forte, e cada recurso novo vira um post |
| snk | Vive dentro dos READMEs há seis anos | Canal lento e duradouro |
| Wikigacha | Espalhou-se quando as pessoas mostraram combinações absurdas de cartas [C17] | Dá para crescer sem ser "sobre você", se cada resultado render uma história |
| GitPacks | Tem README, compartilhamento, indicação e missões, com 28 entradas no ranking [C4] | Ter o botão de compartilhar não basta |
| TechDex TCG | Booster diário, trocas e batalha para devs brasileiros, com 47 instalações [C19] | O conjunto de sistemas não traz gente sozinho |

**Divergência entre fontes.** Um artigo de colaborador atribui o salto do Git City à primeira semana [C7]. Os posts do autor mostram um ritmo mais lento. Usamos o autor para o ritmo e o artigo só para os totais. Outro texto fala em 150 mil visitantes, não 180 mil [C10].

### Quantos passos até a pessoa se ver

| Projeto | Passos | Login |
|---|---|---|
| GitFut, Git City, Stard | 1, digitar o usuário | Não |
| GitPacks | Achar um repositório em que contribuiu | Não |
| GitFC Arena | Conectar o GitHub | Sim |
| **Git Gacha hoje** | **10 passos. `/card/<login>` dá 404 se a carta não existir** | **Na prática, sim** |

A correção é a tarefa GG-GROWTH-002.

### Críticas que eles receberam e que também virão para nós

- Número de commits premia volume, não qualidade [C11].
- Nota fácil de manipular e gamificação pouco saudável [C5], [C6].
- Quem trabalha em repositório privado ou em organização aparece menor do que é [C5], [C6].
- Visual com cara de site feito por IA [C5], [C6].

As respostas preparadas estão em [`GROWTH.md`](GROWTH.md#9-respostas-às-críticas-esperadas).

### Dois cuidados

- **Marca:** o GitFut usa a linguagem visual de um jogo de futebol conhecido, e há pelo menos cinco projetos com "mon" no nome. Não seguir nenhum dos dois caminhos. A nossa direção de arte é a "Mesa de Commits" (GG-ART-001).
- **Código:** Git City e Stard usam a licença AGPL-3.0. Não copiar código deles. Mais em [`PRIVACY_AND_LICENSING.md`](PRIVACY_AND_LICENSING.md).

---

## 4. Jogos de referência

As colunas "por que jogam", "profundidade" e "lição" são *leitura nossa*. As demais trazem fonte quando o fato é específico. Traço significa "não pesquisado" ou "não se aplica".

### 4.1 Proposta, motivação e progresso

| Jogo | Proposta | Por que jogam | Progressão | Profundidade |
|---|---|---|---|---|
| Pokémon TCG Pocket | Abrir packs grátis todo dia e colecionar [J3] | Ritual curto e nostalgia | Álbum por expansão, nível, ranqueada | Baixa de propósito |
| Hearthstone | Card game rápido, com decks próprios | Expressão pelo deck | Trilha, ranqueada, coleção | Média a alta |
| HS Battlegrounds | Autobattler sem coleção | Cada partida é um problema novo | Rating por temporada | Alta |
| MTG Arena | Magic completo em qualquer lugar | Profundidade e afeto pelo jogo de mesa | Decks iniciais que evoluem [J13] | Muito alta |
| Marvel Snap | Partidas curtas com 12 cartas e aposta | Blefe em poucos minutos | Melhorar o visual avança a trilha [J8] | Alta para o tempo |
| Yu-Gi-Oh! Master Duel | O card game completo, com acervo enorme | Combos longos | Ranqueada e modo solo | Muito alta |
| Legends of Runeterra | Hoje, sobretudo campanha contra a máquina [J16] | Campeões que crescem | Estrelas por campeão | Média a alta |
| Teamfight Tactics | Montar um time a partir de uma loja comum | Cada temporada renova o problema | Temporadas e ranqueada | Alta |
| Super Auto Pets | Autobattler leve, no seu ritmo, no navegador [J18] | Sem relógio e com regras legíveis | Troféus e fitas por run | Média a alta |
| Backpack Battles | O time é uma mochila que se arruma | Quebra-cabeça de espaço | Ranques por temporada | Alta |
| Mechabellum | Guerra de robôs com quase tudo à vista | Responder ao que o outro fez | Temporadas e contratos [J23] | Muito alta |
| Balatro | Pôquer com coringas que quebram as regras | Montar uma máquina e vê-la disparar [J26] | Baralhos e dificuldades | Alta |
| Slay the Spire 1 e 2 | Construir um deck do zero a cada subida | Decidir com informação aberta | Níveis de dificuldade | Muito alta |
| Cookie Clicker e Melvor Idle | Número que cresce, mesmo com o jogo fechado no Melvor | Ver o acúmulo | Reinício com bônus [J29] ou perícias | Baixa a média |
| Game Dev Tycoon, Software Inc. e Startup Company | Montar uma empresa de software | Fantasia da profissão | Da garagem à empresa | Varia muito |

### 4.2 Retenção, coleção, economia e abertura

| Jogo | Retenção | Coleção | Economia | Abertura |
|---|---|---|---|---|
| Pokémon TCG Pocket | 2 packs grátis por dia [J3] | Decide a partida, com decks alugados anunciados [J2] | Repetida vira material sozinha [J1] | Wonder Pick: escolher às cegas uma carta do pack de outra pessoa [J5] |
| Hearthstone | Expansões e missões | Decide, com cartas de teste emprestadas [J9] | Repetida vira pó [J32] | Proteção contra repetidas [J32] |
| HS Battlegrounds | Temporada com peças novas | Não conta | Passe pago dá +2 opções de herói [J10] | Não se aplica |
| MTG Arena | Missões por jogar, não por vencer [J15] | Decide | Curingas trocáveis por qualquer carta da raridade [J14] | Chances publicadas e barra visível até o próximo curinga [J14] |
| Marvel Snap | Temporada mensal e modos em rodízio | Decide, menos no Draft [J6] | Várias moedas | Cada pack garante uma carta que você não tem [J7] |
| Yu-Gi-Oh! Master Duel | Packs novos quase todo mês [J34] | Decide | Desmontar 3 para criar 1 [J17] | Criar uma carta abre um pack do tema por 24 h [J17] |
| Legends of Runeterra | Campeões e eventos novos | Ajuda contra a máquina | Tão generosa que não pagava a operação [J16] | — |
| Teamfight Tactics | Temporadas | Só visual | Cosméticos | Não se aplica |
| Super Auto Pets | Modo diário com os mesmos 14 times para todos [J20] | Packs são alternativas, não poder | Grátis, com assinatura opcional [J38] | Não se aplica |
| Backpack Battles | Temporadas e classes | Não conta | Compra única | Não se aplica |
| Mechabellum | Recompensa em qualquer modo [J23] | Conta pouco | Pago, com edição grátis desde 22/09/2026 [J23] | Não se aplica |
| Balatro | Variedade de runs, sem obrigação diária | Não conta | Compra única, sem microtransação | O suspense está na pontuação [J26] |
| Slay the Spire 1 e 2 | Variedade e testes frequentes | Não conta | Compra única | Não se aplica |
| Cookie Clicker e Melvor Idle | Acúmulo e reinício | Não se aplica | Compra única | Não se aplica |
| Simuladores de empresa | Descobrir combinações | Não se aplica | Compra única | A nota da crítica faz esse papel |

### 4.3 Social, viralidade, queixas e lição

| Jogo | Social | Viralidade | Queixas | Lição para nós |
|---|---|---|---|---|
| Pokémon TCG Pocket | Trocas, com mensagem na proposta [J37] | Marca forte. Mais de 200 milhões de downloads [J3] | Muitas cartas por ciclo, reconhecido pelo estúdio [J2] | Volume de cartas não segura quem se sente atrasado |
| Hearthstone | Amigos e metas coletivas | Códigos de deck copiáveis | Custo de voltar | Emprestar cartas funciona melhor que dar |
| HS Battlegrounds | Partidas em grupo | Transmissões | Vantagem paga na escolha de herói [J11] | Nunca vender chance de vitória |
| MTG Arena | Amigos do Discord dentro do jogo [J33] | Marca | Economia e pareamento [J41] | Ir aonde as pessoas já conversam |
| Marvel Snap | Alianças | Transmissões | Difícil alcançar os demais [J8] | Poucas moedas. Modo sem coleção foi pedido forte |
| Yu-Gi-Oh! Master Duel | Salas | Marca | Quem começa leva vantagem demais [J41] | Medir quanto a iniciativa decide no 3v3 |
| Legends of Runeterra | Pouco | — | Mudanças de rumo | Jogar contra a máquina é o chão de um jogo pequeno |
| Teamfight Tactics | Modo em dupla | Transmissões | Troca de base técnica no meio do caminho [J35] | Primeiro a luta legível, depois o painel [J31] |
| Super Auto Pets | Salas e desafio com prazo [J39] | Basta um link | Azar na loja e pareamento [J41] | Funciona com pouca gente. É o melhor precedente do modo diário |
| Backpack Battles | Salas com regras próprias | Versão de teste grátis [J40] | Excesso de itens para quem volta [J41] | Explicar a derrota em camadas, ouvindo os jogadores [J21], [J22] |
| Mechabellum | Duplas e placar de amigos | — | Entrada intimidante | Pouca informação escondida ajuda a entender a derrota [J24] |
| Balatro | Nenhum | Boca a boca e versão de teste [J27] | Falta de prévia da pontuação | Suspense antes, explicação depois |
| Slay the Spire 1 e 2 | Cooperativo no 2 | Transmissões | Enfraquecimentos ainda em teste geraram mais de 9 mil avaliações negativas em um dia [J36] | Vitória não precisa ser frequente: 25% das runs no 2 [J28] |
| Cookie Clicker e Melvor Idle | Pouco | Humor | Repetição | O retorno deve render algo finito e mostrado em um resumo |
| Simuladores de empresa | Mods | Piada que é também mecânica [J42] | Metas obrigatórias e poucas escolhas reais no Startup Company [J41] | O tema dev atrai, mas não sustenta sem decisão |

### 4.4 Quatro números que mudam decisões nossas

| Fato | Número | O que muda aqui |
|---|---|---|
| Usuários mensais do Pocket | 39 milhões em abr-jun/2025, 21 milhões em jul-set/2026 [J4]. A causa não está provada | Não apostar em mais packs para trazer gente de volta |
| Avaliações positivas na Steam, em inglês, jogos em que a coleção decide | 58% a 72%, em 3 jogos [J30] | O modo principal não pode depender da coleção |
| Avaliações positivas na Steam, em inglês, jogos de run fechada | 85% a 98%, em 6 jogos [J30] | Reforça o Repo do Dia. É correlação: preço e público também diferem |
| Pessoas ao mesmo tempo na Steam no Super Auto Pets | 310, em uma leitura [J43], com 91% de avaliações positivas [J30] | Jogo assíncrono aguenta população baixa |

---

## 5. Princípios que usamos

| Princípio | Evidência | Como entra no jogo |
|---|---|---|
| Mesmo desafio para todos dá assunto a pouca gente | Super Auto Pets [J20] | Repo do Dia (GG-PVE-002) |
| O modo principal não depende da coleção | Draft do Snap [J6], cartas emprestadas no Hearthstone [J9] | Oito devs emprestados por desafio |
| Explicar a derrota é recurso de produto | Backpack Battles entregou em camadas: registro, gráfico, filtro [J21], [J22] | GG-BATTLE-004 |
| Separar azar de erro interessa ao jogador | O Bob's Buddy simula cerca de 10 mil lutas e mostra a chance de vitória [J12] | Só sugerir uma troca que tenha sido simulada |
| Suspense e clareza vêm em momentos diferentes | Balatro [J26] | GG-UI-006 segura o resultado até o fim |
| Jogar contra a máquina é o chão | Runeterra reduziu o competitivo e focou a campanha [J16] | Repo do Dia primeiro, Ranked depois |
| Rodada final fica vazia com pouca gente | Um autor pequeno relatou adversários vazios nas últimas rodadas [J25] | Times gerados de reserva no Hackathon (GG-RUN-001) |
| Retratos do time permitem PvP sem gente online | Super Auto Pets [J19], Mechabellum [J23] | GG-PVP-001, depois do Hackathon |
| Trocar não pode exigir destruir cartas | O Pocket recuou dessa regra após críticas [J1] | Manter troca simples quando ela voltar |

**Um princípio que não serve aqui.** O Snap garante uma carta que a pessoa não tem. Isso quebraria a nossa regra de ouro: todo dev que passa no filtro do pack tem a mesma chance. A compensação não mexe na chance de nenhum dev: são os fragmentos e a garantia de raridade.

### O que evitar

- Vender opções que aumentam a chance de vitória.
- Criar moedas novas.
- Trocar várias vezes a forma de obter cartas.
- Investir em competitivo sem população.
- Apostar no tema e esquecer a decisão.

---

## 6. O que esta pesquisa não responde

- **Retenção de referência.** Não encontramos D1, D7 ou D30 publicados por nenhum dos jogos ou projetos. O portão de 20% e 6% é escolha nossa (D-06), não média do setor.
- **Tamanho do mercado.** Não encontramos quantas pessoas jogariam algo assim.
- **Diversão.** Nenhuma pessoa de fora foi observada jogando o nosso jogo. Isso é a tarefa GG-QA-001.
- **Outros idiomas.** Buscamos em português e inglês. Projetos em japonês, chinês ou coreano podem ter escapado.
- **Momento único.** Site no ar, estrelas e jogadores simultâneos são uma leitura de 23/12/2026.
- **Números declarados.** GitFut e Git City publicam os próprios dados. Não há verificação independente.

**Quando rever:** todo mês, os quatro concorrentes vigiados. A pesquisa inteira, se o portão passar.

---

## 7. Fontes

Todas acessadas em **23/12/2026**. Clique no código para abrir. O endereço completo está no fim do arquivo-fonte.

### Concorrentes

| Código | Fonte | Data da página |
|---|---|---|
| [C1] | API pública do GitHub, busca de repositórios: estrelas, forks, datas e licenças | Consulta em 23/12/2026 |
| [C2] | GitFut, contador da página inicial | Sem data |
| [C3] | GitFut no Product Hunt, com números declarados pelo autor | "Há 6 meses" |
| [C4] | GitPacks, API pública do ranking | 23/12/2026 |
| [C5] | GitFut no Hacker News, 69 pontos | 03/07/2026 |
| [C6] | Brain Detox, texto secundário sobre o GitFut | 17/07/2026 |
| [C7] | The Next Web, artigo de colaborador sobre o Git City | 04/06/2026 |
| [C8] | TabNews, autor do Git City: 12 primeiros dias | 03/03/2026 |
| [C9] | TabNews, autor do Git City: a queda do banco | 28/03/2026 |
| [C10] | Complete AI Training, fonte secundária sobre o Git City | 14/07/2026 |
| [C11] | TabNews, discussão sobre o Git City | "10 meses atrás" |
| [C12] | GitFC Arena, página pública | Agosto de 2026 |
| [C13] | Epic Dev Battles no Product Hunt | 2025 |
| [C14] | Stard, página pública | Sem data |
| [C15] | OctoCanvas, repositório | Sem data |
| [C16] | RepoCards, post de lançamento | 30/03/2026 |
| [C17] | Wikipedia, Wikigacha | Sem data |
| [C18] | TechDex TCG, post do autor no TabNews | 09/07/2026 |
| [C19] | TechDex TCG no Marketplace do VS Code | 09/07/2026 |
| [C20] | Creator / Gacha, repositório | 22/10/2026 |

### Jogos de referência

| Código | Fonte | Data da página |
|---|---|---|
| [J1] | Fórum oficial do Pokémon, mudança nas trocas | Março de 2025 |
| [J2] | PTCGPocket.gg, site de fãs que reproduz a carta do estúdio | 16/10/2026 |
| [J3] | Bulbapedia, Pokémon TCG Pocket | 01/12/2026 |
| [J4] | Wargamer, resultados de jul-set/2026. Imprensa, não documento original | 13/11/2026 |
| [J5] | Bulbapedia, Wonder Pick | 09/11/2026 |
| [J6] | Marvel Snap, anúncio do Draft | 24/08/2026 |
| [J7] | Marvel Snap, Snap Packs | Abril de 2025 |
| [J8] | Marvel Snap, foco de 2026 | Início de 2026 |
| [J9] | Hearthstone, guia de retorno | 18/03/2026 |
| [J10] | Battlegrounds, temporada 14 | 27/07/2026 |
| [J11] | PC Gamer, passe do Battlegrounds. Lido só no resumo da busca | Sem data |
| [J12] | HSReplay, Bob's Buddy | 24/04/2020 |
| [J13] | MTG Arena, estado do jogo | 08/04/2025 |
| [J14] | MTG Arena, distribuição de recompensas | Sem data |
| [J15] | MTG Arena, economia | 17/03/2022 |
| [J16] | Out of Games, reprodução das respostas da Riot | 01/02/2024 |
| [J17] | YGOPRODeck, guia de criação de cartas | 17/02/2022 |
| [J18] | Super Auto Pets no itch.io | Sem data |
| [J19] | Wiki do Super Auto Pets, regras básicas | Sem data |
| [J20] | Super Auto Pets, modo diário | 08/04/2026 |
| [J21] | Backpack Battles, gráficos de dano | 31/05/2024 |
| [J22] | Backpack Battles, série de atualizações | Janeiro a junho de 2024 |
| [J23] | Mechabellum 2.0 | 21/09/2026 |
| [J24] | PC Gamer, opinião sobre o Mechabellum | 28/03/2026 |
| [J25] | Comentário de um autor independente no itch.io | Sem data |
| [J26] | Game Maker's Toolkit, desenho do Balatro | 02/04/2024 |
| [J27] | Autor do Balatro, linha do tempo | 06/03/2025 |
| [J28] | Slay the Spire 2, boletim com total de runs | 23/05/2026 |
| [J29] | Wikipedia, Cookie Clicker | 14/12/2026 |
| [J30] | Steam, avaliações na página da loja. O link abre o Super Auto Pets; os outros jogos seguem o mesmo endereço | 23/12/2026 |
| [J31] | Teamfight Tactics, notas da versão 12.5 | 01/03/2022 |
| [J32] | Wiki do Hearthstone, proteção contra repetidas | Sem data |
| [J33] | MTG Arena, integração com o Discord | 03/12/2026 |
| [J34] | Master Duel, anúncios na Steam | 2026 |
| [J35] | Teamfight Tactics, notas da versão 18.1 | 25/08/2026 |
| [J36] | PC Gamer, Slay the Spire 2. Lido só no resumo da busca | Março de 2026 |
| [J37] | PTCGPocket.gg, mensagens de troca | 22/01/2026 |
| [J38] | Super Auto Pets, assinatura | 02/10/2023 |
| [J39] | Super Auto Pets, versus com prazo | 04/09/2023 |
| [J40] | Backpack Battles, balanço de 2023 | 31/12/2023 |
| [J41] | Avaliações negativas públicas na Steam. Mostram que a queixa existe, não o tamanho dela. O link abre o Backpack Battles | 23/12/2026 |
| [J42] | Greenheart Games, a versão pirata do Game Dev Tycoon | 29/04/2013 |
| [J43] | API da Steam, jogadores simultâneos. Leitura única | 23/12/2026 |

[C1]: https://api.github.com/search/repositories?q=repo:Younesfdj/gitfut+repo:srizzon/git-city+repo:dparker1005/GitPacks+repo:Platane/snk+repo:armanckeser/stard+repo:github/octocanvas
[C2]: https://gitfut.com
[C3]: https://www.producthunt.com/products/gitfut
[C4]: https://www.gitpacks.com/api/leaderboard?limit=10
[C5]: https://news.ycombinator.com/item?id=48780812
[C6]: https://braindetox.kr/en/posts/gitfut_github_stats_cards_2026.html
[C7]: https://thenextweb.com/news/inside-the-mind-of-a-viral-indie-hacker
[C8]: https://www.tabnews.com.br/shrizzon/12-mil-devs-r1-586-de-receita-0-de-marketing-os-12-primeiros-dias-da-git-city
[C9]: https://www.tabnews.com.br/shrizzon/500-pessoas-online-banco-offline-a-historia-de-como-quase-perdi-a-git-city
[C10]: https://completeaitraining.com/news/ai-accelerates-product-launches-and-shifts-the-competitive/
[C11]: https://www.tabnews.com.br/mateusbarbosa/gitcity-um-projeto-brasileiro-muito-massa
[C12]: https://gitfc.vercel.app
[C13]: https://www.producthunt.com/products/epic-dev-battles-of-history
[C14]: https://stard.armanckeser.com
[C15]: https://github.com/github/octocanvas
[C16]: https://dev.to/davizgarzia/i-built-a-trading-card-game-of-github-repositories-4i75
[C17]: https://en.wikipedia.org/wiki/Wikigacha
[C18]: https://www.tabnews.com.br/gustavow3b/fiz-um-tcg-jogo-de-cartas-que-roda-dentro-do-vs-code-colecionando-tecnologias-de-verdade-vim-contar-os-perrengues-e-chamar-voces-pra-testar
[C19]: https://marketplace.visualstudio.com/items?itemName=gustavoweb.techdex-tcg
[C20]: https://github.com/ashishbarthwal/creator-gacha-card-game
[J1]: https://community.pokemon.com/en-us/discussion/17262/trading-feature-update
[J2]: https://ptcgpocket.gg/developer-plans-and-upcoming-features-for-the-new-series/
[J3]: https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Trading_Card_Game_Pocket
[J4]: https://www.wargamer.com/pokemon-tcg-pocket/q2-2026-results
[J5]: https://bulbapedia.bulbagarden.net/wiki/Wonder_Pick
[J6]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1841579228675796
[J7]: https://marvelsnap.com/?p=91011
[J8]: https://marvelsnap.com/?p=91871
[J9]: https://hearthstone.blizzard.com/en-us/news/24244450
[J10]: https://hearthstone.blizzard.com/en-gb/news/24290433
[J11]: https://pcgamer.com/hearthstone-is-introducing-premium-currency-and-a-battlegrounds-season-pass-players-are-unimpressed
[J12]: https://articles.hsreplay.net/2020/04/24/introducing-bobs-buddy/
[J13]: https://magic.wizards.com/en/news/mtg-arena/state-of-the-game-2025-spring-edition
[J14]: https://magic.wizards.com/en/mtgarena/drop-rates
[J15]: https://magic.wizards.com/en/news/mtg-arena/mtg-arena-economy-2022-03-17
[J16]: https://outof.cards/comments/254012
[J17]: https://ygoprodeck.com/master-duel-generate-dismantle-guide
[J18]: https://teamwood.itch.io/super-auto-pets
[J19]: https://superautopets.wiki.gg/wiki/The_Basics
[J20]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1829528821303654
[J21]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5742731639333073876
[J22]: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=2427700&count=120&maxlength=0&feeds=steam_community_announcements
[J23]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844115010501978
[J24]: https://www.pcgamer.com/games/strategy/mechabellum-is-a-conversation-you-should-be-having
[J25]: https://itch.io/post/12374576
[J26]: https://gmtk.substack.com/p/balatros-cursed-design-problem
[J27]: https://localthunk.com/blog/balatro-timeline-3aarh
[J28]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833334318573126
[J29]: https://en.wikipedia.org/wiki/Cookie_Clicker
[J30]: https://store.steampowered.com/app/1714040/?l=english&cc=br
[J31]: https://teamfighttactics.leagueoflegends.com/en-gb/news/game-updates/teamfight-tactics-patch-12-5-notes/
[J32]: https://hearthstone.wiki.gg/wiki/Duplicate_protection
[J33]: https://magic.wizards.com/en/news/mtg-arena/social-updates-and-discord-integration
[J34]: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1449850&count=40&maxlength=0&feeds=steam_community_announcements
[J35]: https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-18-1/
[J36]: https://pcgamer.com/games/roguelike/slay-the-spire-2-players-leave-over-9-000-negative-steam-reviews-in-one-day-over-a-card-nerf-that-hasnt-even-gone-live-yet-but-chinas-steam-restrictions-might-bear-some-of-the-blame
[J37]: https://ptcgpocket.gg/?p=11032
[J38]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5220291886501455794
[J39]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5141476355671986225
[J40]: https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5410576585166437157
[J41]: https://steamcommunity.com/app/2427700/negativereviews/
[J42]: https://www.greenheartgames.com/2013/04/29/what-happens-when-pirates-play-a-game-development-simulator-and-then-go-bankrupt-because-of-piracy/
[J43]: https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=1714040
