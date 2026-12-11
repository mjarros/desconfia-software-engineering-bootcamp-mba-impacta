# HU-04 · Avisar o contato de confiança com um toque

**Como** Dona Lúcia, diante de uma mensagem de risco alto,
**quero** avisar meu filho com um toque,
**para** que ele me ajude antes de eu fazer qualquer pagamento.

- **MoSCoW:** Must
- **Requisitos:** RF06
- **Unidade de trabalho (AI-DLC):** Rede de confiança

## Critérios de aceite

**HU-04.CA1 · Botão em destaque no risco alto**
- **Dado** que tenho um contato de confiança e a análise deu risco Alto
- **Quando** vejo o resultado
- **Então** o botão "Avisar Rafael" aparece logo abaixo do nível de risco

**HU-04.CA2 · Mensagem pronta no WhatsApp**
- **Dado** que toquei em "Avisar Rafael"
- **Quando** o WhatsApp abre
- **Então** a conversa com Rafael já vem com um texto pronto: o nível de risco, os sinais encontrados e o pedido "Me liga antes de eu fazer qualquer coisa?"

**HU-04.CA3 · Sem o conteúdo original**
- **Dado** que o alerta foi montado
- **Quando** leio o texto pronto
- **Então** ele não inclui o texto completo da mensagem suspeita, só o resumo da análise

**HU-04.CA4 · Sem contato cadastrado**
- **Dado** que não tenho contato de confiança e a análise deu risco Alto
- **Quando** vejo o resultado
- **Então** vejo o convite "Cadastre alguém de confiança para avisar" levando à HU-03
