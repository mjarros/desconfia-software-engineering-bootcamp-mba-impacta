# MoSCoW do MVP · Desconfia

> "Simplicidade: a arte de maximizar a quantidade de trabalho não realizado." O que fica fora do MVP é tão importante quanto o que entra.

O MVP é o **skate**: já leva de A a B. Uma pessoa cola uma mensagem, entende o risco e avisa alguém de confiança.

## Must (o MVP não existe sem)

- [HU-01](../specs/HU-01-analisar-texto.md) Analisar mensagem colando o texto
- [HU-02](../specs/HU-02-explicacao-simples.md) Explicação simples e o que fazer agora
- [HU-03](../specs/HU-03-cadastrar-contato.md) Cadastrar contato de confiança (só no aparelho)
- [HU-04](../specs/HU-04-avisar-contato.md) Avisar o contato com um toque, via WhatsApp
- [HU-05](../specs/HU-05-intencao-de-pagar.md) Pergunta "você ia pagar?" para a métrica principal
- [HU-06](../specs/HU-06-resistir-a-manipulacao.md) Resistência a prompt injection, medida no eval

## Should (entra se o tempo permitir)

- [HU-07](../specs/HU-07-analisar-print.md) Analisar print da conversa
- Página curta "Golpes mais comuns agora", com exemplos reais

## Could (bom ter, depois do MVP)

- Botão "A análise está errada?" para alimentar o eval
- Compartilhar o resultado como link
- Leitura de áudio (golpe por mensagem de voz)

## Won't (fora do MVP, de propósito)

- Número próprio no WhatsApp (bot): exige aprovação do WhatsApp Business e custo por conversa
- Contas de usuário e login: o MVP funciona sem cadastro
- Alerta automático ao contato sem ação do usuário: exige backend de notificação e guardar o contato no servidor
- Painel família com histórico de análises
- App nativo e integração com bancos
