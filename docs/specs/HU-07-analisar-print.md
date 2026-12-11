# HU-07 · Analisar uma mensagem enviando o print

**Como** Dona Lúcia, que tem dificuldade para copiar texto no celular,
**quero** enviar o print da conversa,
**para** checar a mensagem sem precisar copiar e colar.

- **MoSCoW:** Should
- **Requisitos:** RF02
- **Unidade de trabalho (AI-DLC):** Análise com IA

## Critérios de aceite

**HU-07.CA1 · Print legível**
- **Dado** que estou na tela inicial
- **Quando** envio um print PNG ou JPG de até 5 MB com uma mensagem de falso parente
- **Então** recebo o mesmo tipo de resultado da HU-01, com risco Alto

**HU-07.CA2 · Print ilegível**
- **Dado** que o print está borrado ou cortado
- **Quando** toco em Analisar
- **Então** vejo "Não consegui ler bem a imagem. Tente colar o texto" em vez de um veredito inventado

**HU-07.CA3 · Imagem não guardada**
- **Dado** que enviei um print
- **Quando** a análise termina
- **Então** a imagem não fica armazenada no servidor
