# ADR-0002 · Central local independente

Em 23/12/2026, o dono solicitou antecipar a ferramenta administrativa GG-ADMIN-002. A fase do jogo e as condições de F5 permanecem iguais.

O servidor Node entrega HTML, CSS e módulos de navegador no loopback. Usa as dependências existentes e executa o motor em processo filho cancelável. Uma segunda aplicação Next ou Vite manteria outro build para distribuir os mesmos arquivos. SQLite dificultaria comparar o plano no Git. O JSON público permanece canônico. Os registros e backups privados são locais, sem leitura de produção.

Cada escrita da central compara a revisão e valida a proposta com o gerador oficial em área temporária. O diário permite recuperar trocas parciais. Um editor externo não participa da trava. Evite editar manualmente durante uma gravação. A implantação remota exigiria outro modelo de autenticação e autorização.
