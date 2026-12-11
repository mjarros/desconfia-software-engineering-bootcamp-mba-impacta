# HU-05 · Contar se eu ia pagar ou clicar

**Como** time do Desconfia,
**queremos** saber se a pessoa pretendia pagar ou clicar antes de analisar,
**para** medir a métrica principal: mensagens de risco alto checadas antes de um pagamento.

- **MoSCoW:** Must
- **Requisitos:** RF07, Observabilidade
- **Unidade de trabalho (AI-DLC):** Métricas

## Critérios de aceite

**HU-05.CA1 · Pergunta opcional e rápida**
- **Dado** que a análise terminou
- **Quando** vejo o resultado
- **Então** vejo a pergunta "Você ia pagar ou clicar em algo?" com as opções Sim, Não e Prefiro não dizer, e posso ignorá-la

**HU-05.CA2 · Evento anônimo**
- **Dado** que respondi à pergunta
- **Quando** a resposta é registrada
- **Então** o evento guarda só o nível de risco, a resposta e a data, sem texto da mensagem, sem contato e sem identificador pessoal

**HU-05.CA3 · Métrica consultável**
- **Dado** que existem eventos registrados
- **Quando** o POD consulta a métrica
- **Então** vê a % de análises de risco Alto em que a pessoa respondeu "Sim, ia pagar ou clicar", por semana
