# HU-03 · Cadastrar um contato de confiança

**Como** Dona Lúcia,
**quero** cadastrar meu filho Rafael como contato de confiança,
**para** poder avisá-lo rápido quando uma mensagem tiver cara de golpe.

- **MoSCoW:** Must
- **Requisitos:** RF05
- **Unidade de trabalho (AI-DLC):** Rede de confiança

## Critérios de aceite

**HU-03.CA1 · Cadastro simples**
- **Dado** que estou na tela de contato de confiança
- **Quando** informo nome e número de WhatsApp e toco em Salvar
- **Então** vejo "Rafael é seu contato de confiança" e o contato aparece na tela inicial

**HU-03.CA2 · Sem conta, sem servidor**
- **Dado** que salvei um contato
- **Quando** o cadastro termina
- **Então** o contato fica guardado só no meu aparelho (armazenamento local do navegador), sem criar conta e sem enviar os dados ao servidor

**HU-03.CA3 · Consentimento**
- **Dado** que vou salvar um contato
- **Quando** toco em Salvar
- **Então** antes preciso marcar que o contato concorda em receber alertas

**HU-03.CA4 · Número inválido**
- **Dado** que digitei um número com menos de 10 dígitos
- **Quando** toco em Salvar
- **Então** vejo um aviso para corrigir e nada é salvo

**HU-03.CA5 · Trocar ou apagar**
- **Dado** que tenho um contato salvo
- **Quando** toco em Apagar contato
- **Então** o contato some do aparelho
