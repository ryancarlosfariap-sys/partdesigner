# Project memory

## Product intent & audience

- **Part Designer**: editor 3D de peças montadas por blocos, com motor 3D próprio em TypeScript + WebGL (arquitetura a preservar integralmente).
- Usuários criam/editam peças compostas por blocos (posicionar, remover, mudar tipo/orientação, dimensões), exportam STL e visualizam em modo "Studio"; compartilhamento de peças via URL (`?part=...`).
- Roadmap por fases; Fase 1 em planejamento: robustez (undo/redo, autosave, validação de serialização).

## Brand personality & voice

- Ferramenta técnica/profissional, comunicação direta e prática; mensagens de erro devem ser claras e amigáveis (ex.: "link desta peça está corrompido").

## Visual design & UX direction

- UI lateral existente com botões de ação no topo ("Clear", "Share", "Save STL"); novos controles ("Undo"/"Redo", "Save", "New") devem se integrar a essa barra.
- Botões Undo/Redo devem indicar estado desabilitado quando não há ação correspondente.
- feedback visual discreto ao salvar manualmente; preferência por não interromper o fluxo de edição.
- Viewport 3D central é a área principal; atalhos de teclado devem funcionar mesmo fora do foco do canvas.

## Decisions, constraints & rationale

- **Preservar motor 3D próprio** (TS/WebGL) — nenhuma mudança arquitetural nele.
- **Undo/redo**: histórico de ações reversíveis (add/remove bloco, tipo, orientação, mover, dimensões) guardando estado antes/depois; limite de ~100 passos; atalhos Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z.
- **Autosave**: localStorage (sem servidor), gravação com debounce durante arrastos; URL de compartilhamento tem prioridade sobre autosave ao carregar; "Save" manual, "New" para projeto em branco, confirmação antes de descartar alterações não salvas + aviso `beforeunload`.
- **Serialização**: formato de compartilhamento existente **não muda** (links antigos continuam válidos); apenas adicionar validação da string `part` (caracteres, estrutura, fim inesperado), erros tratados sem quebrar a página, recuperação segura; corrigir caso de peça vazia no cálculo do centro; campos de medidas devem reter último valor válido ante input inválido.
- Plano aprovado pelo usuário para execução em modo de construção (pendente troca de modo).

## Open questions & assumptions

- Confirmar: aviso de descarte via janela nativa do navegador ou mensagem customizada na UI?
- Confirmar: ao abrir link inválido, carregar peça vazia ou recuperar último projeto salvo?
- Confirmar: posição dos botões Undo/Redo na barra lateral existente.
- Suposição: limite de ~100 passos no histórico é aceitável.
- Formato exato de `Part.fromString` a ser inspecionado durante implementação (validação deve rejeitar exatamente o que hoje causa erro).