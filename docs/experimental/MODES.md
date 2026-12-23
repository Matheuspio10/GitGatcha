# Modos de jogo: Repo do Dia, Hackathon, Ship It e Startup

> Especificação dos modos novos, do mais próximo ao mais distante. 23/12/2026.
> Tarefas: GG-PVE-001, GG-PVE-002, GG-RUN-001, GG-LAB-001, GG-LAB-002 em [`roadmap.json`](../planning/roadmap.json).

## Decisão em uma tabela

| Modo | Veredito | Motivo |
|---|---|---|
| **Repo do Dia** | Fazer primeiro | Usa o motor atual, funciona com um jogador, dá motivo para voltar amanhã e cumpre a promessa de "batalhas de repositório" |
| **Hackathon** | Fazer se o portão passar | É o Repo do Dia encadeado, com escolhas entre fases |
| **Ship It** | Não fazer como jogo próprio | Outro motor e outro balanceamento. Prazo, escopo e dívida entram no Hackathon |
| **Startup** | Gaveta | Espera sem decisão. Tornaria o resto do jogo um gerador de recursos |

---

## 1. Repo do Dia

### A ideia
Todo dia, um repositório open source real vira um desafio. É o mesmo para todo mundo. Você recebe seis devs emprestados, vê as três fases do repositório e escolhe três devs, em ordem, para vencê-lo. São três tentativas. No fim, o jogo explica o resultado, apresenta o projeto e gera uma grade para compartilhar.

### Por que esta é a mecânica central
- **Só existe aqui.** Troque o GitHub por outro tema e o modo perde o sentido: o desafio é um projeto de verdade, com as linguagens de verdade.
- **Justo no primeiro dia.** Ninguém precisa de coleção, conta ou sorte.
- **Não depende de população.** Funciona com um jogador e com cem mil.
- **Ensina.** Cada dia apresenta um projeto que a pessoa talvez não conheça.
- **Tem precedente.** O Super Auto Pets lançou em abril de 2026 um modo diário com os mesmos times para todos (fonte em [`MARKET.md`](../product/MARKET.md)).

### Regras da versão 1

| Item | Regra |
|---|---|
| Frequência | 1 por dia. Vira à meia-noite de Brasília |
| Oferta | 6 devs emprestados, de linguagens diferentes. Nenhum é o melhor em tudo |
| Rival | 3 fases visíveis, com linguagem, atributos e ordem |
| Informação | Quanto da vida cada dev gasta para vencer cada fase |
| Escolha | 3 devs em ordem: 120 times possíveis |
| Tentativas | 3 valendo. Depois, treino livre |
| Sorte | A mesma semente para todos: a mesma escalação dá sempre o mesmo resultado |
| Prêmio | Pequeno e fixo por concluir. Vencer na primeira vale um selo, não mais BITS |
| Conta | Não precisa. Com conta, guarda sequência e álbum |
| Minha carta | No treino livre, a pessoa pode trocar um dos oito pela própria carta |

### Do repositório para o desafio

```mermaid
flowchart LR
  A["Lista curada de repositórios"] --> B["Dados públicos: linguagens, idade, issues, contribuidores"]
  B --> C["3 fases do rival"]
  D["Cartas existentes, sem devs removidos"] --> E["Oferta de 6 devs"]
  C --> F["Testa os 120 times no motor"]
  E --> F
  F --> G{"A ideia do dia é verdade e os times óbvios perdem?"}
  G -- não --> E
  G -- sim --> H["Estoque de 14 dias"]
  H --> I["Desafio do dia"]
```

| Fase | Nome | Linguagem | Atributo que cresce | Inspirado em |
|---|---|---|---|---|
| 1 | Issues abertas | A principal do repositório | ATK | Quantidade de issues abertas |
| 2 | Dívida técnica | A segunda | HP | Idade e tamanho |
| 3 | Lançamento | A terceira | DEF | Número de contribuidores |

Os números são fictícios e ficam dentro da faixa Rare. O jogo diz isso na tela. Repositório com menos de três linguagens de combate repete a principal ou usa Shell.

### O protótipo
Na página `/lab/daily-repo`, fora do menu e dos buscadores. Está na **segunda versão**, refeita em 23/12/2026 depois que o dono jogou a primeira.

**O que o dono disse da primeira:** "parece que é só escolher 3 devs aleatórios e torcer". Não dava para saber o que cada dev fazia nem qual era o desafio. Os dois problemas eram reais:
- A tela mostrava ingredientes (ataque, defesa, vida, setas, poderes) e não a consequência.
- Nas ofertas, quase sempre um dev era melhor em tudo. Não havia escolha.

**O que a segunda versão faz:**
- **Um número só.** Quanto da vida cada dev gasta para vencer cada fase. Quem gasta 40% segue com 60%. Acima de 100%, cai antes do fim e o próximo continua dali. O número vem do motor do jogo, sem mudar regra.
- **O número não mente.** Para a próxima luta ele é a própria luta, calculada antes. Um teste confere isso em todos os times.
- **Uma ideia por desafio.** Cada um tem uma frase, que é um fato conferido pelo gerador. A dica só aparece depois de perder.
- **Ajuda que diminui.** Nos dois primeiros desafios a tela mostra quase todo o plano. Do terceiro em diante, só o primeiro dev.
- **Menos gente.** Quatro devs no primeiro desafio e seis nos outros, em vez de oito. Nenhum é o melhor em tudo e nenhum é inútil.
- **Um motivo para tentar de novo.** O resultado diz quanta vida sobrou e quanto sobra no melhor time possível.

| # | Projeto | Ideia | Times que vencem | Melhor resultado |
|---:|---|---|---:|---:|
| 1 | Jekyll | Cada fase tem um especialista | 6 de 24 | 66% |
| 2 | curl | Ninguém vence a fase 2 sozinho | 10 de 120 | 41% |
| 3 | Moby | O mais barato para abrir é uma isca | 10 de 120 | 51% |
| 4 | Rust | Ninguém vence a última fase sozinho | 6 de 120 | 21% |
| 5 | BrasilAPI | Um craque para duas fases, que nunca abre | 3 de 120 | 13% |

Continua valendo: o arquivo público só tem o código interno das cartas, e quem saiu do jogo não aparece. Os devs são escolhidos para formar o quebra-cabeça, não por sorteio. Os packs não mudam.

**Teste às cegas com agentes de IA.** Em duas rodadas, três "jogadores" receberam só o texto da tela. É um jeito barato de achar erro de clareza. **Não mede diversão e não substitui o playtest com gente.**

Para conferir ou gerar de novo: `node --import tsx scripts/daily-repo.ts`. O `--write` só lê o banco de desenvolvimento e troca os desafios salvos.

### A simulação que sustenta a proposta
Estes números são da primeira ideia, com oito devs e sem o custo por fase. Ficam como registro.

Foram 704 desafios gerados ao acaso, com o motor atual e devs sintéticos.

| Medida | Resultado |
|---|---:|
| Desafios bons (de 3 a 25% das escalações vencem) | 205 (29%) |
| Nos bons: vitória escolhendo ao acaso | 12% |
| Nos bons: vitória pegando os três maiores números | 65% |
| Nos bons: vitória casando linguagem e força com o rival | 96% |
| Bons em que os maiores números perdem | 34% |
| Desses, vencidos por quem casa com o rival | 93% |

**O que isso prova:** existe decisão, e gerar desafios justos é barato. **O que não prova:** que é divertido. Só o playtest [GG-QA-001](../testing/QA_AND_PLAYTESTS.md) responde.

A regra "casar com o rival" usou uma conta de força que a pessoa não vê. Se o playtest mostrar que quase todo mundo acerta de primeira, o filtro fica mais duro. Se quase ninguém acerta, a tela precisa mostrar melhor quem vence quem.

### Resultado compartilhável

```text
Repo do Dia #12 · curl
⬛🟩⬛
🟩🟩🟩  2/3
Sequência: 5
```

Cada linha é uma tentativa e cada quadrado é uma fase. Não revela a escalação. Verde e preto se distinguem pelo brilho, sem depender de enxergar vermelho.

### Dados mínimos

| Tabela | Campos |
|---|---|
| `DailyRepo` | `date` (única), `repo`, `story`, `rival` (JSON), `offer` (JSON), `seed`, `engineVersion` |
| `DailyRepoResult` | `date`, `userId` ou `anonId`, `attempts` (JSON), `solved`, `createdAt` |

Se o motor mudar, o estoque é gerado de novo. Os devs entram como cópia dos atributos, para uma atualização de carta não mudar o desafio do dia. Quem pede remoção sai do estoque na hora, e o desafio é refeito.

### Curadoria
- Começar com 60 repositórios: linguagens, ferramentas clássicas e projetos brasileiros.
- Texto de até 240 caracteres por projeto: o que é e por que importa. Escrito por pessoa ou revisado por uma.
- Usar nome e link. Não usar logotipo sem conferir a regra de cada projeto.
- Projeto que pedir para sair, sai.

### Riscos

| Risco | Sinal | Resposta |
|---|---|---|
| Inteligente, mas sem graça | No playtest, ninguém pede o próximo | Reduzir contas, aumentar surpresa. Se não mudar, abandonar |
| Respostas copiadas na internet | Taxa de acerto na primeira sobe à tarde | Aceitar. O prêmio é simbólico |
| Repertório acaba | Menos de 30 dias de estoque curado | Temas da semana e repetição depois de 6 meses com oferta nova |
| Motor decide por sorte | Resultado muda com a semente | Aceitar só desafios em que a solução vence em várias sementes |

---

## 2. Hackathon

**Uma partida:** cinco repositórios seguidos, de 8 a 12 minutos.

```mermaid
flowchart LR
  A["Escolher 1 de 3 devs, 4 vezes"] --> B["Fase: repositório com rival visível"]
  B -- venceu --> C["Escolher: dev novo, ferramenta ou refatorar"]
  C --> D{"Dívida técnica"}
  D --> B
  B -- "5ª vitória" --> E["Apresentação e resumo da partida"]
  B -- "2ª derrota" --> E
```

**A decisão que segura o modo.** Depois de cada vitória, três caminhos:

| Caminho | Ganha agora | Custa depois |
|---|---|---|
| **Entregar** | Ferramenta forte | +2 de dívida |
| **Contratar** | Um dev novo | +1 de dívida |
| **Refatorar** | Nada | −2 de dívida |

Cada ponto de dívida reduz a DEF do time em 3% na fase final. Assim, a dívida técnica vira escolha **entre** fases. A versão testada dentro da luta foi rejeitada: uma postura dominava ou nada mudava (ver [`BATTLE.md`](../systems/BATTLE.md)).

**Doze ferramentas para começar:** teclado mecânico, segundo monitor, cafeteira, testes automatizados, pipeline, créditos de nuvem, documentação, controle de versão, contêineres, pato de borracha, revisão de código e *cliente que sabe o que quer* (a mais rara).

**Oponentes:** repositórios do Repo do Dia. Quando houver gente, times gravados de outras partidas. Toda fase precisa de times gerados de reserva, porque com pouca gente as fases finais ficam vazias.

**Permanente:** só variedade e registro (ferramentas descobertas, projetos vencidos). Nada que aumente a força da próxima partida.

**Meta de equilíbrio:** quem joga bem vence de 20 a 35% das partidas, com pelo menos três estilos vencedores.

---

## 3. Ship It

A proposta original pede tempo, orçamento, capacidade, estabilidade, qualidade, dívida e satisfação do cliente em 12 turnos. É um bom jogo, mas é **outro** jogo.

| Critério | Batalha com rival visível | Ship It |
|---|---|---|
| Reaproveita o motor | Sim | Não |
| Entendido em 30 segundos | Sim | Não |
| Usa a carta como personagem | Sim | Parcial: vira número de produtividade |
| Partida curta no celular | 2 min | 10 min ou mais |
| Tema próprio | Forte | Muito forte |

**Teste barato, se um dia fizer falta:** papel e oito cartas. Seis turnos, três recursos (tempo, qualidade, dívida), um evento por turno. Se cinco pessoas pedirem outra partida, vale um protótipo digital.

---

## 4. Startup

Equipes trabalhando enquanto a pessoa está fora dão uso a cartas esquecidas, e é por isso que a ideia seduz. O problema é o que ela faz com o resto: a melhor jogada passa a ser esperar.

- Exige economia própria, telas próprias e conteúdo contínuo.
- Paga por ausência. Hoje o jogo já paga quem não joga, e ninguém voltou por isso.
- Uma base que não volta não ganha motivo para voltar com uma barra de progresso.

**Versão mínima, se o portão passar e sobrar coleção parada:** uma única "sprint de fim de semana". A pessoa escolhe cinco cartas fora do time e um projeto. Na volta, recebe uma história curta e um recurso cosmético. Sem árvore, sem moeda nova.

**Quando rever:** 1.000 ativos por semana e pelo menos metade das cartas sem uso em 30 dias.
