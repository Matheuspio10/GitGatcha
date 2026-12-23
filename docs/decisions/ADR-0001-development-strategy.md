# ADR-0001: Provar retorno antes de construir mais

- **Data:** 23/12/2026
- **Estado:** ACEITA EM PARTE. O dono aprovou a mecânica central (D-04) em 23/12/2026. Faltam D-05 (sistemas escondidos) e D-06 (portão), em [`roadmap.json`](../planning/roadmap.json)
- **Decide:** o dono do projeto

## Contexto

- 78 PRs fundidas. Packs, forja, torre, temporadas, trocas, presentes, liga, sprints, cartas vivas, dois idiomas.
- 20 contas, todas de março de 2026. Nenhum cadastro novo. Uma conta com ação voluntária desde outubro.
- O indicador que sustentava "11 a 13 ativos por semana" media prêmios pagos a contas paradas.
- Na leva de março, 12 pessoas ganharam cartas na primeira semana, 7 na segunda e 1 na terceira.
- Na simulação, ver o rival vale de +13 a +27 pontos de vitória para quem decide bem. Hoje o rival é secreto em quase todos os modos.

## Decisão

1. **Congelar recursos novos** até existir medição e a primeira sessão funcionar no celular (fases F1 e F2).
2. **Apostar em uma mecânica central, o Repo do Dia**, e testá-la com 5 a 8 pessoas antes de colocar no banco de dados.
3. **Usar a carta própria como entrada**, sem competir com geradores de carta.
4. **Passar por um portão** depois de um lançamento pequeno: seguir, iterar uma vez ou parar.
5. **Esconder sem apagar dados** (D-05). Forja, Ranked e Torre aparecem por progresso. Liga Dev, ligas privadas, trocas, presentes e Sprints ficam fora do menu até haver população.
6. **Manter a arquitetura.** Nenhuma reescrita.

## Alternativas consideradas

| Alternativa | Por que não agora |
|---|---|
| Continuar a lista do ROADMAP (acabamentos da Liga, melhor de 3, monetização) | Melhora o que ninguém está usando |
| Divulgar já | No celular, o primeiro pack está encoberto e o replay não pode ser pulado. O visitante 121 da hora é barrado |
| Liga Dev como carro-chefe | É o espaço mais vazio do mercado, mas o retorno demora dias e teve zero escalações pagas |
| Hackathon primeiro | Mais conteúdo e mais equilíbrio antes de saber se a peça básica diverte |
| Startup com progresso offline | Paga ausência e não cria decisão |
| Recomeçar do zero | O motor, o sorteio, o livro-razão e a carta são bons |

## Consequências

- **Boas:** menos código novo, resposta em um ciclo curto, mensagem simples de divulgar.
- **Ruins:** recursos prontos ficam menos visíveis, e a aposta central pode falhar no playtest.
- **Se falhar:** o portão existe para isso. A saída honesta é manter o jogo no ar como projeto pessoal, sem novos investimentos, ou tentar o Hackathon como segunda e última hipótese.

## Como saber que esta decisão foi errada

- No playtest, ninguém pede um segundo desafio.
- As pessoas pedem mais packs e ignoram o desafio.
- D1 abaixo de 10% com 100 ou mais pessoas que terminaram um desafio.
