# Diário agêntico #1 · Checkpoint 03

## O que o agente fez

- Gerou 9 telas em HTML puro, sem estilo, a partir das histórias HU-01 a HU-07, em `/prototype/`. Cada tela cita no topo as histórias que atende.
- Criou uma simulação da análise por palavras-chave (`prototype/mock.js`), deixando explícito que não há IA no protótipo, para o teste focar no fluxo.
- Testou o fluxo principal com navegador automatizado antes de entregar ao POD.
- Escreveu o ADR 0001 (design system shadcn/ui, com ajustes de acessibilidade para idosos) e o roteiro do teste com usuários.

## Onde o agente errou ou precisou de correção

- A simulação por palavras-chave classifica como risco médio mensagens legítimas que contenham palavras como "agora" ou "hoje". Aceito no protótipo, porque o roteiro usa mensagens controladas. **No MVP isso é papel da IA, e esse tipo de caso vira caso "difícil" no eval.**
- _Preencher pelo POD: ajustes nas telas depois do teste._

## Onde o POD interveio

- _Preencher: condução das sessões de teste com usuários reais (2 ou mais) e decisão final sobre o ADR 0001._

## Aprendizados para o harness (AGENTS.md)

- Proposta: incluir a regra do design system quando o ADR 0001 for aceito.
- Proposta: atualizar a tabela de stack (alerta via WhatsApp do usuário, sem banco para contatos), conforme decisões do checkpoint 02.
