# Próxima missão

> Cole o bloco abaixo numa sessão nova. Vale para qualquer agente. Reescreva este arquivo ao terminar a missão.

```text
Você vai seguir a fase F1 no Git Gacha com GG-ADMIN-001 e depois GG-ANALYTICS-001.
A GG-INFRA-001 está em teste.

ANTES DE COMEÇAR
Leia AGENTS.md, docs/PROJECT_STATUS.md e as duas tarefas em docs/planning/roadmap.json. Confira a branch
e se há trabalho de outra sessão na pasta. Se houver, use uma cópia isolada (git worktree).
Pergunte ao dono se ele já rodou scripts/restore-test.mjs com a chave dele e se ligou o webhook (docs/backup.md).
Com a linha da restauração na tabela e um aviso recebido, a GG-INFRA-001 vira DONE.

OBJETIVO
O dono saber em horas quando algo quebra, e saber quem joga por vontade própria.

O QUE ENTREGAR (uma branch e uma PR em português por tarefa, merge só com OK do dono)
- GG-ADMIN-001: aviso no webhook para falha de qualquer etapa do cron e para erro 500 ao abrir pack, com
  limite de repetição e sem dado de jogador. O envio já existe em src/lib/alertService.ts.
- GG-ANALYTICS-001: contar pessoas por ação voluntária, nunca por linha de BITS.

LIMITES
- Produção só com OK do dono, a cada vez, para escrever ou ler.
- Nunca passar uma URL de banco real em --shadow-database-url.
- BITS só por addBits e spendBits. Nenhuma recompensa por atividade no GitHub.

PRONTO QUANDO
- Os critérios de aceitação das duas tarefas foram cumpridos e conferidos.
- tsc, lint e testes passam. test:concurrency também, se BITS foi tocado.

AO TERMINAR
Atualize roadmap.json, rode npm run roadmap, atualize docs/PROJECT_STATUS.md e reescreva este arquivo
para GG-ECON-001 e GG-UI-001. Diga o que não foi testado.
```
