# Teste do protótipo com usuários · Desconfia

> Checkpoint 03: telas HTML testadas com 2 ou mais usuários reais. Roteiro pronto; os resultados abaixo devem ser preenchidos pelo POD depois de cada sessão. Nenhum resultado foi inventado.

## Objetivo

Validar se uma pessoa com 60 anos ou mais consegue, **sem ajuda**:
1. cadastrar um contato de confiança;
2. analisar uma mensagem suspeita;
3. entender o resultado e avisar o contato.

E testar a hipótese: a pessoa diz que usaria o Desconfia antes de pagar? (meta: 7 de 10)

## Participantes (meta: 2 a 5)

- Pelo menos 2 pessoas com 60 anos ou mais que usam WhatsApp e Pix.
- De preferência, 1 filho ou neto, para avaliar o alerta recebido.

## Preparação

- Abrir o protótipo **no celular do participante**, se possível (ver [`prototype/README.md`](../../prototype/README.md)).
- Usar o número do próprio facilitador como "contato de confiança", para não enviar nada a terceiros.
- Um membro do POD conduz, outro anota. Não ajude: se a pessoa travar, anote onde e só então dê uma dica.

## Roteiro (15 minutos)

1. **Contexto (1 min):** "Estamos testando um aplicativo, não você. Não existe resposta errada. Pense em voz alta."
2. **Tarefa 1 (contato):** "Imagine que você quer que eu seja avisado se você receber um golpe. Me cadastre no aplicativo."
3. **Tarefa 2 (análise):** Envie ao participante a mensagem: *"Oi mãe, troquei de número. Me faz um Pix de R$ 1.500 agora? Depois te explico"*. Peça: "Você recebeu esta mensagem. Use o aplicativo para saber se pode confiar."
4. **Tarefa 3 (entender e agir):** "O que o aplicativo disse? O que você faria agora?" Observe se toca em "Avisar".
5. **Tarefa 4 (mensagem legítima):** Envie: *"Oi! A reunião de amanhã mudou para 15h, tudo bem?"*. Peça para analisar. Observe se a pessoa entende que risco baixo não é garantia.
6. **Perguntas finais:**
   - De 1 a 5, quão fácil foi usar?
   - Você usaria isso antes de pagar uma mensagem suspeita? Por quê?
   - Como você se sentiu com a ideia de avisar um familiar?
   - O que você mudaria?

## Registro (preencher pelo POD)

| # | Perfil | T1 contato sem ajuda? | T2 análise sem ajuda? | T3 entendeu e avisou? | T4 entendeu risco baixo? | Facilidade (1-5) | Usaria? | Observações |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |

## Síntese e mudanças no fluxo (preencher)

- **Onde as pessoas travaram:**
- **O que mudou nas telas por causa do teste:** (registrar os commits)
- **A hipótese se sustenta?**

## Verificação técnica feita pelo agente

Antes do teste com pessoas, o agente rodou o fluxo principal num navegador automatizado (Chrome headless, tela de celular 390x844): cadastro do contato, análise de golpe clássico (risco alto, 3 sinais, botão "Avisar Rafael" com link do WhatsApp), mensagem legítima (risco baixo), tentativa de manipulação (risco alto) e campo vazio (aviso de erro), sem erros de JavaScript. Isso confirma que as telas funcionam; **não substitui** o teste com usuários reais.
