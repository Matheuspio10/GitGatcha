# Próxima missão

> Cole o bloco abaixo numa sessão nova. Vale para qualquer agente. Reescreva este arquivo ao terminar a missão.

```text
Você vai construir o protótipo jogável do Repo do Dia no Git Gacha: tarefa GG-PVE-001.

ANTES DE COMEÇAR
Leia AGENTS.md, docs/PROJECT_STATUS.md, a tarefa GG-PVE-001 em docs/planning/roadmap.json,
docs/experimental/MODES.md (seção 1) e docs/testing/QA_AND_PLAYTESTS.md. Confira a branch e se há
trabalho de outra sessão na pasta. Se houver, use uma cópia isolada (git worktree).

OBJETIVO
Responder uma pergunta: isso é divertido? O jogo continua sendo um gacha; o desafio é um modo a mais,
que virá depois do pack (D-12).

O QUE ENTREGAR (uma branch, uma PR em português, merge só com meu OK)
- Uma página fora do menu, com 5 desafios fixos de repositórios reais.
- Rival de 3 fases à vista e 8 devs emprestados. Escolher 3, em ordem. 3 tentativas valendo e treino livre depois.
- Resultado com uma frase de causa verificável, apresentação do projeto e grade para copiar (verde e preto).
- Mesma escalação dá sempre o mesmo resultado para todo mundo.
- Um script que gera e filtra desafios: de 3 a 25% das 336 escalações vencem e escolher só os
  maiores números perde.

LIMITES
- Usar o motor de src/lib/battleResolver.ts sem mudar regra. Sem banco, sem prêmio, sem conta.
- Os devs emprestados não podem incluir quem pediu para sair. Os packs não são tocados.
- Nenhum logotipo de projeto. Textos nos dois idiomas.

PRONTO QUANDO
- Os 5 desafios são jogáveis em 375 px, cada um em até 3 minutos.
- Há teste para determinismo e para o filtro. tsc, lint e testes passam.
- Eu joguei e disse se tem graça.

AO TERMINAR
Atualize roadmap.json, rode npm run roadmap, atualize docs/PROJECT_STATUS.md e reescreva este arquivo
para o resto da F1, começando por GG-INFRA-001 e GG-GITHUB-001. Diga o que não foi testado.
```
