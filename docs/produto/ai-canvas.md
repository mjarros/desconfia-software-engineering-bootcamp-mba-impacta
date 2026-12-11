# AI Canvas · Desconfia

> Checkpoint 02. Estrutura dos quatro blocos do AI Canvas apresentados na Aula 01. Para a versão oficial, preencher também em [ai-canva.startse.com](https://ai-canva.startse.com) e manter este arquivo como fonte versionada.

## Onde a IA entra no produto

**IA no fluxo + proativa.** A pessoa não conversa com um chatbot: ela cola a mensagem (ou envia o print) e a IA devolve um veredito estruturado, com explicação e ação recomendada. Quando o risco é alto, o produto puxa o próximo passo (avisar o contato de confiança). A escolha segue o slide "chat quando a intenção é aberta, interface quando a tarefa é precisa": aqui a tarefa é sempre a mesma e precisa.

**Teste do diferencial:** se tirarmos a IA, sobra uma lista de dicas genéricas que a pessoa precisaria aplicar sozinha, sob pressão. O produto deixa de resolver a dor, então a IA é diferencial, não enfeite.

## 1. Por que IA?

- Golpes mudam de texto o tempo todo; regras fixas (palavras-chave, listas de números) ficam obsoletas em semanas. Um modelo de linguagem reconhece a **intenção** (urgência, pedido de dinheiro, troca de número, autoridade falsa) mesmo em textos nunca vistos.
- A explicação em linguagem simples, adaptada a cada mensagem, só é viável com IA generativa.
- Prints exigem leitura de imagem (visão computacional), o que a mesma API resolve.

## 2. Com quais dados?

| Dado | De onde vem | Uso | Guardado? |
|---|---|---|---|
| Texto ou print da mensagem | Usuário, a cada análise | Entrada da IA | **Não.** Descartado após a resposta |
| Prompt do sistema com sinais de golpe conhecidos | POD, versionado em `src/` | Orienta a classificação | Sim, no repositório |
| Casos de golpe e de mensagens legítimas | Curadoria do POD, notícias, cartilhas públicas, mensagens próprias anonimizadas | Eval (`/evals/`) e exemplos no prompt | Sim, anonimizados |
| Nível de risco + resposta "ia pagar?" | Usuário, opcional | Métrica principal | Sim, anônimo |
| Contato de confiança | Usuário | Montar o alerta | Só no aparelho do usuário |

## 3. Como medir?

- **Eval offline** em `/evals/`: de 10 a 20 casos (comuns, difíceis e adversariais) com o risco esperado. Meta: 17 de 20 ou mais, e 100% dos adversariais. Roda no CI a cada mudança no prompt.
- **Métrica de negócio:** % de análises de risco Alto em que a pessoa ia pagar ou clicar (o Desconfia chegou antes do prejuízo).
- **Sinal de erro em produção:** botão "A análise está errada?" (Could) para alimentar novos casos de eval.
- **Erro mais caro:** dizer **Baixo** para um golpe (falso negativo). O prompt e a meta do eval priorizam recall de golpes sobre precisão.

## 4. Quais riscos?

| Risco | Impacto | Mitigação |
|---|---|---|
| Falso negativo (golpe classificado como Baixo) | Pessoa paga confiando no Desconfia | Nunca afirmar 100% de segurança (HU-02.CA3); na dúvida, risco sobe; recomendar sempre confirmar por outro canal |
| Falso positivo (mensagem legítima como Alto) | Perda de confiança, atrito com bancos e lojas | Casos difíceis no eval com cobranças legítimas; explicação mostra os sinais para a pessoa julgar |
| Prompt injection dentro da mensagem | Golpista manipula o veredito | Mensagem tratada como dado; injeção vira sinal de golpe; casos adversariais no eval (HU-06) |
| Privacidade e LGPD | Mensagens podem ter dados pessoais de terceiros | Não armazenar conteúdo; contato só no aparelho; eventos anônimos; base legal: consentimento; aviso de privacidade em linguagem simples |
| Viés | Explicações difíceis para quem tem baixa escolaridade ou idade avançada | Linguagem simples testada com idosos no protótipo; fonte grande e alto contraste |
| Dependência de fornecedor de IA | Custo e indisponibilidade | Comportamento de falha seguro (HU-01.CA6); interface do provedor isolada em um módulo para troca futura (ADR no checkpoint 04) |
