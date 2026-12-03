# Project memory

## Product intent & audience

- **Part Designer**: editor 3D de peças montadas por blocos, com motor 3D próprio em TypeScript + WebGL (arquitetura a preservar integralmente).
- Usuários criam/editam peças compostas por blocos (posicionar, remover, mudar tipo/orientação, dimensões), exportam STL e visualizam em modo "Studio"; compartilhamento de peças via URL (`?part=...`).
- Roadmap por fases; Fase 1 (robustez: undo/redo, autosave, validação de serialização) **aprovada**, aguardando troca para modo de construção; ao concluir, entregar relatório com arquivos modificados, testes realizados e problemas encontrados.

## Brand personality & voice

- Ferramenta técnica/profissional, comunicação direta e prática; mensagens de erro claras e amigáveis (ex.: "O link desta peça está corrompido").

## Visual design & UX direction

- Barra de ações no topo da UI lateral ("Clear", "Share", "Save STL"); novos botões "Undo"/"Redo" ficam **junto a esses botões**; "Save" e "New" também se integram à barra.
- Botões Undo/Redo indicam estado desabilitado quando não há ação correspondente.
- Confirmação visual discreta no save manual; não interromper o fluxo de edição.
- Viewport 3D central é a área principal; atalhos de teclado funcionam mesmo fora do foco do canvas.

## Decisions, constraints & rationale

- **Preservar motor 3D próprio** (TS/WebGL) — nenhuma mudança arquitetural nele; manter todas as funcionalidades existentes.
- **Undo/redo**: histórico de ações reversíveis (add/remove bloco, tipo, orientação, mover, medidas), estado antes/depois; limite de ~100 passos; atalhos Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z; viewport atualiza a cada desfazer/refazer.
- **Autosave**: localStorage (sem servidor), gravação com debounce durante arrastos; URL de compartilhamento tem prioridade sobre autosave ao carregar.
- **Save manual** força gravação imediata + confirmação visual; **New** cria projeto em branco.
- **Aviso de saída** (`beforeunload`/confirmação nativa) aparece **somente** quando há alterações não gravadas ou autosave pendente.
- **Decisões do usuário (aprovadas)**: usar janela padrão de confirmação do navegador (não mensagem customizada); link corrompido → mensagem amigável + tentar recuperar último projeto salvo, ou peça vazia se não houver; Undo/Redo ao lado de Clear/Share/Save STL.
- **Serialização**: formato de compartilhamento existente **não muda** (links antigos válidos); adicionar validação da string `part` (caracteres, estrutura, fim inesperado) com recuperação segura; corrigir peça vazia no cálculo do centro; campos de medidas retêm último valor válido ante input inválido.

## Open questions & assumptions

- Suposição: limite de ~100 passos no histórico é aceitável.
- Formato exato de `Part.fromString` a ser inspecionado durante implementação (validação deve rejeitar exatamente o que hoje causa erro).