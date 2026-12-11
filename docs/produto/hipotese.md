# Hipótese de valor · Desconfia

> Acreditamos que **um copiloto que analisa mensagens suspeitas com IA, explica o risco em linguagem simples e avisa um contato de confiança** para **pessoas que usam Pix e WhatsApp, começando por idosos e suas famílias**, vai gerar **menos pagamentos feitos a golpistas e mais confiança para checar antes de agir**.
>
> Saberemos que é verdade quando **pelo menos 7 de cada 10 pessoas que testarem o protótipo disserem que usariam o Desconfia antes de pagar uma mensagem suspeita**, e, no MVP, quando **a % de mensagens de risco alto checadas antes de um pagamento** passar a ser medida e crescer semana a semana.

## Como vamos testar

| Etapa | O que testa | Evidência esperada |
|---|---|---|
| Discovery (checkpoint 02) | A dor existe e acontece com frequência | Entrevistas com 5+ pessoas: quantas já receberam tentativa de golpe e como decidiram |
| Protótipo (checkpoint 03) | O fluxo é entendido sem ajuda | 2+ usuários reais completam o fluxo principal nas telas HTML |
| MVP (checkpoint 05) | A IA acerta e o fluxo é usado | Taxa de acerto do eval no CI e a métrica principal instrumentada |

## Premissas de maior risco

1. As pessoas lembram de checar **antes** de pagar, no momento de pressão.
2. A IA consegue diferenciar golpe de mensagem legítima do banco com taxa de acerto alta (o eval vai medir).
3. Idosos aceitam ter um familiar avisado quando o risco é alto.
