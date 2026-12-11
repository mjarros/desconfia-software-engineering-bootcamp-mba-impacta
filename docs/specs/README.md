# Histórias de usuário · Desconfia

Formato: **Como [persona], quero [ação], para [benefício].** Cada história segue o INVEST e tem critérios de aceite Dado/Quando/Então, que viram testes automatizados.

Rastreabilidade: história → critério de aceite → PR → teste. Cada teste cita o ID do critério (ex.: `HU-01.CA2`).

| ID | História | MoSCoW | Requisitos |
|---|---|---|---|
| [HU-01](HU-01-analisar-texto.md) | Analisar uma mensagem colando o texto | Must | RF01, RF03 |
| [HU-02](HU-02-explicacao-simples.md) | Entender o porquê e o que fazer agora | Must | RF04 |
| [HU-03](HU-03-cadastrar-contato.md) | Cadastrar um contato de confiança | Must | RF05 |
| [HU-04](HU-04-avisar-contato.md) | Avisar o contato de confiança com um toque | Must | RF06 |
| [HU-05](HU-05-intencao-de-pagar.md) | Contar se eu ia pagar ou clicar | Must | RF07 |
| [HU-06](HU-06-resistir-a-manipulacao.md) | Não ser enganado por instruções escondidas na mensagem | Must | RNF Robustez da IA |
| [HU-07](HU-07-analisar-print.md) | Analisar uma mensagem enviando o print | Should | RF02 |

O MoSCoW completo, com o que fica fora do MVP, está em [`docs/produto/moscow.md`](../produto/moscow.md).
