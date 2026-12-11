# Diário agêntico · Checkpoint 02

## O que o agente fez

- Escreveu 7 histórias de usuário (HU-01 a HU-07) no formato "Como/quero/para", com critérios de aceite Dado/Quando/Então e IDs rastreáveis (`HU-NN.CAn`).
- Montou o MoSCoW do MVP, o AI Canvas e o PRD v1.
- Fez a pesquisa secundária do discovery (dados de golpes e concorrentes como as proteções do Android e o Bitdefender Scamio) e preparou o roteiro de entrevistas.
- Atualizou o C1 em LikeC4 para refletir o alerta via WhatsApp e validou o modelo com a CLI do LikeC4.

## Decisões de produto propostas pelo agente (para o POD confirmar)

- **Contato de confiança só no aparelho** (armazenamento local do navegador), sem conta e sem servidor. Motivo: reduz escopo e risco de LGPD.
- **Alerta pelo WhatsApp do próprio usuário** (link wa.me com texto pronto), em vez de e-mail automático. Motivo: a IA vai onde o usuário já está, sem backend de notificação. O alerta automático foi para Won't.
- Consequência: a tabela de stack do `AGENTS.md` ainda cita "e-mail no MVP" e "banco para contatos". O agente não alterou o `AGENTS.md`, porque a regra do próprio harness exige pedido explícito do POD. Fica para o POD atualizar ou pedir a mudança.

## Onde o agente errou ou precisou de correção

- No PRD v0 o agente tinha previsto e-mail como canal de alerta; revisou ao escrever a HU-04, ao perceber que isso exigiria guardar o contato no servidor.
- _Preencher pelo POD: ajustes feitos na revisão._

## Onde o POD interveio

- _Preencher: entrevistas de discovery (o agente não entrevista pessoas reais) e revisão das histórias._
