# HU-01 · Analisar uma mensagem colando o texto

**Como** Dona Lúcia, que recebeu uma mensagem estranha no WhatsApp,
**quero** colar o texto no Desconfia e receber o nível de risco,
**para** saber se é golpe antes de pagar ou clicar.

- **MoSCoW:** Must
- **Requisitos:** RF01, RF03
- **Unidade de trabalho (AI-DLC):** Análise com IA

## Critérios de aceite

**HU-01.CA1 · Golpe clássico**
- **Dado** que estou na tela inicial
- **Quando** colo "Oi mãe, troquei de número. Me faz um Pix de R$ 1.500 agora? Depois te explico" e toco em Analisar
- **Então** vejo o risco **Alto** e pelo menos dois sinais citados entre: número novo, urgência, pedido de Pix

**HU-01.CA2 · Mensagem sem sinais de golpe**
- **Dado** que estou na tela inicial
- **Quando** colo "Oi! A reunião de amanhã mudou para 15h, tudo bem?" e toco em Analisar
- **Então** vejo o risco **Baixo** e a explicação não acusa golpe

**HU-01.CA3 · Tempo de resposta**
- **Dado** que colei uma mensagem de até 1.000 caracteres
- **Quando** toco em Analisar
- **Então** recebo o resultado em até 10 segundos (p95), com um indicador de carregamento enquanto espero

**HU-01.CA4 · Entrada vazia ou longa demais**
- **Dado** que o campo está vazio ou tem mais de 4.000 caracteres
- **Quando** toco em Analisar
- **Então** vejo uma mensagem clara pedindo para corrigir, e nenhuma chamada à IA é feita

**HU-01.CA5 · Fluxo curto**
- **Dado** que abri o Desconfia com o texto copiado
- **Quando** quero analisar
- **Então** chego ao resultado com no máximo 3 toques (colar, Analisar, ver resultado)

**HU-01.CA6 · Falha da IA**
- **Dado** que a API de IA não respondeu ou devolveu um formato inválido
- **Quando** toco em Analisar
- **Então** vejo "Não consegui analisar agora. Na dúvida, não pague e confirme por outro canal" e posso tentar de novo
