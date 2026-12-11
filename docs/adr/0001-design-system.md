# ADR 0001: Design system shadcn/ui

- **Status:** proposto (aguardando aprovação do POD)
- **Data:** 2026-12-11
- **Responsável:** Tech Lead

## Contexto

O protótipo HTML puro (checkpoint 03) valida o fluxo. Antes do walking skeleton (checkpoint 04), o POD precisa escolher um design system para o agente aplicar, em vez de inventar estilos. Restrições:

- Público principal com 60 anos ou mais: fonte grande, alto contraste, áreas de toque generosas, risco comunicado por texto e não só por cor (WCAG 2.1 AA).
- Prazo de 24h no total do bootcamp: o agente precisa conhecer bem o sistema.
- Stack proposta no `AGENTS.md`: Next.js + TypeScript + Tailwind.

## Opções consideradas

1. **shadcn/ui** (sugestão principal da Aula 01): componentes React + Tailwind copiados para o projeto e construídos sobre Radix, com boa base de acessibilidade (foco, teclado, ARIA). Os agentes de código conhecem muito bem. Por ser código nosso, é fácil aumentar fonte e contraste. Contra: menos guias de UX prontos que o Material.
2. **Material Design 3 (MUI)**: guias completos e componentes maduros. Contra: visual muito associado ao Android; customizar tamanhos e contraste dá mais trabalho; pacote mais pesado, o que pesa no requisito de carregar em menos de 2 s.
3. **Carbon (IBM)**: forte em acessibilidade. Contra: estética corporativa, distante de um app de consumo para idosos; menor familiaridade dos agentes.

## Decisão

Adotar **shadcn/ui** com Tailwind, com estes ajustes de tema para o público do Desconfia:

- Fonte base de 18 px e títulos a partir de 28 px.
- Contraste mínimo de 4,5:1 para texto (AA).
- Botões com altura mínima de 48 px.
- Cores de risco (alto, médio, baixo) sempre acompanhadas de texto e ícone.

Componentes previstos para o MVP: `Button`, `Textarea`, `Input`, `Checkbox`, `Label`, `Card`, `Alert`, `Badge`, `Form`.

## Consequências

- Nova regra no `AGENTS.md`: "use apenas componentes de `src/components/ui` (shadcn/ui) e os tokens do tema; não crie estilos avulsos". O agente não alterou o `AGENTS.md` nesta etapa; a regra entra quando o POD aprovar este ADR.
- Componentes ficam no repositório, então atualizações do shadcn/ui são manuais (aceitável no prazo do bootcamp).
- O C2 do checkpoint 04 deve registrar o front como Next.js + shadcn/ui.
