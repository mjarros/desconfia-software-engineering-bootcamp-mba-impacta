# Desconfia

**Copiloto anti-golpe para todos.** Você recebeu uma mensagem estranha? Encaminhe para o Desconfia. A IA diz em segundos se aquilo tem cara de golpe, explica o porquê em linguagem simples e, se o risco for alto, avisa alguém de confiança antes de você pagar.

> Projeto do bootcamp **Software Engineering Project** · MBA em Engenharia de Software · Faculdade Impacta.
> Desenvolvido com o método **AI-DLC**: o agente constrói, o POD especifica, revisa e responde pelo resultado.

## MVP

- **URL pública:** _a definir (checkpoint 04/05)_
- **Fluxo principal:** colar o texto ou enviar o print de uma mensagem → receber nota de risco e explicação → avisar um contato de confiança.

## POD

| Papel | Pessoa | Responde por |
|---|---|---|
| Product Owner | _nome_ | PRD, histórias e validação com usuários |
| Tech Lead | _nome_ | Harness do agente (`AGENTS.md`) e arquitetura C1/C2 |
| Quality & Ops | _nome_ | CI, testes, eval, deploy e métricas |

Todos operam agentes e revisam PRs. O papel define quem responde pelo artefato.

## Onde está cada coisa

| Caminho | O que vai lá |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Harness do agente: regras, stack e limites |
| [`docs/produto/`](docs/produto/) | Lean Canvas, hipótese, PRD, AI Canvas e evidências de discovery |
| [`docs/specs/`](docs/specs/) | Histórias de usuário e critérios de aceite |
| [`docs/adr/`](docs/adr/) | Decisões de arquitetura (ADRs) |
| [`docs/diario/`](docs/diario/) | Diário agêntico, um arquivo por checkpoint |
| [`docs/pitch/`](docs/pitch/) | `pitch.md` (fonte), `pitch.pdf` e roteiro da demo |
| [`architecture/`](architecture/) | Modelo LikeC4 (C1 e C2) |
| [`prototype/`](prototype/) | Telas HTML do protótipo |
| [`evals/`](evals/) | Casos de avaliação da IA e script com a taxa de acerto |
| `src/` e `.github/` | Código do MVP e CI com testes e eval |

## Regras do repositório

1. `main` protegida: merge só via PR, com revisão de outro membro do POD e CI verde.
2. No máximo 2 PRs abertos ao mesmo tempo.
3. Uma tag por checkpoint (`checkpoint-01` a `checkpoint-06`), criada até 22h40 de cada encontro.
4. Nenhum segredo no repositório. Chaves ficam em variáveis de ambiente (veja `.gitignore`).

## Checkpoints

| # | Entrega | Status |
|---|---|---|
| 01 | POD e papéis, Lean Canvas, hipótese, esqueleto do PRD, AGENTS.md v0 | artefatos prontos; faltam nomes do POD |
| 02 | Discovery, AI Canvas, MoSCoW, histórias com critérios de aceite, PRD v1 | artefatos prontos; faltam entrevistas |
| 03 | Protótipo HTML testado com 2+ usuários, ADR do design system, diário #1 | telas prontas; falta teste com usuários |
| 04 | C1 e C2 em LikeC4, ADRs, walking skeleton no ar com CI | — |
| 05 | URL pública, fluxo ponta a ponta, testes e eval no CI, diário #2 | — |
| 06 | Pitch com demo ao vivo | — |
