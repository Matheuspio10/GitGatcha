# Próxima missão

> Cole o bloco abaixo numa sessão nova. Vale para qualquer agente. Reescreva este arquivo ao terminar a missão.

```text
Você vai seguir a fase F1 no Git Gacha com GG-GITHUB-001. A GG-INFRA-001 está em teste.

ANTES DE COMEÇAR
Leia AGENTS.md, docs/PROJECT_STATUS.md e a tarefa em docs/planning/roadmap.json. Confira a branch
e se há trabalho de outra sessão na pasta. Se houver, use uma cópia isolada (git worktree).
Pergunte ao dono se ele já rodou scripts/restore-test.mjs com a chave dele e se ligou o webhook (docs/backup.md).
Com a linha da restauração na tabela e um aviso recebido, a GG-INFRA-001 vira DONE.

OBJETIVO
O jogo não premiar atividade no GitHub.

O QUE ENTREGAR (uma branch e uma PR em português por tarefa, merge só com OK do dono)
- GG-GITHUB-001: trocar as missões que pagam por commit, PR, issue ou estrela por missões do próprio jogo,
  sem tirar nada que alguém já ganhou.

LIMITES
- Produção só com OK do dono, a cada vez, para escrever ou ler.
- Nunca passar uma URL de banco real em --shadow-database-url.
- BITS só por addBits e spendBits.

PRONTO QUANDO
- Os critérios de aceitação foram cumpridos e conferidos.
- tsc, lint e testes passam. test:concurrency também, se BITS foi tocado.

AO TERMINAR
Atualize roadmap.json, rode npm run roadmap, atualize docs/PROJECT_STATUS.md e reescreva este arquivo
para GG-ADMIN-001 e GG-ANALYTICS-001. Diga o que não foi testado.
```
