# Lean Canvas · Desconfia

> Preenchido na ordem recomendada: problema, segmentos e proposta de valor primeiro. Só depois a solução.
> Versão 0 (checkpoint 01). Os números de mercado têm fonte no fim do arquivo e serão revistos no discovery (checkpoint 02).

## 1. Problema

As 3 principais dores:

1. **Não dá para saber, na hora, se uma mensagem é golpe.** Falso parente ("mãe, troquei de número"), falsa central do banco, boleto adulterado, link de entrega falso. Com IA e deepfake, os golpes ficam cada vez mais convincentes.
2. **A decisão acontece sob pressão e sozinha.** O golpista cria urgência ("é agora ou perde"), e a vítima paga o Pix antes de conseguir perguntar a alguém.
3. **Quem quer proteger não fica sabendo a tempo.** O filho ou a neta só descobre depois que o dinheiro saiu.

**Alternativas que existem hoje:** ligar para um parente e perguntar; listas de dicas de bancos e da Febraban; pesquisar o número no Google; os alertas antifraude dos próprios bancos, que só agem dentro do app do banco e depois que a transação começou.

## 2. Segmentos de clientes

- **Todos que usam Pix e WhatsApp** (o produto é para qualquer pessoa).
- **Primeiros adeptos:** filhos e netos de 30 a 50 anos preocupados com pais e avós acima de 60, e os próprios idosos que já receberam tentativas de golpe. Pessoas com mais de 50 anos são cerca de 53% das vítimas.

## 3. Proposta única de valor

**Antes de pagar, pergunte ao Desconfia.** Uma segunda opinião em segundos, explicada em português simples, e alguém de confiança avisado quando o risco é alto.

## 4. Solução

- Analisar texto, print ou áudio de uma mensagem e devolver uma nota de risco (baixo, médio, alto) com os sinais encontrados.
- Explicar em linguagem simples por que aquilo parece (ou não) golpe e o que fazer agora.
- Avisar um contato de confiança cadastrado quando o risco for alto.

## 5. Canais

- Web responsiva no MVP; depois, número no WhatsApp (a IA vai onde o usuário já está).
- Indicação de filhos para pais (o filho instala e cadastra a si mesmo como contato de confiança).
- Parcerias B2B2C com bancos, cooperativas e operadoras de telefonia que ofereçam o Desconfia como serviço.

## 6. Receitas

- Gratuito para o usuário final, com limite de análises por mês.
- Plano família (vários idosos protegidos, painel para o contato de confiança).
- Licença B2B2C para bancos e operadoras, como serviço de valor agregado.

## 7. Custos

- Chamadas à API do modelo de IA (por análise).
- Hospedagem, banco de dados e envio de notificações (WhatsApp Business, e-mail ou SMS).
- Curadoria contínua da base de casos de golpe usada no eval.

## 8. Métricas-chave

- **Métrica principal:** % de mensagens de risco alto checadas **antes** de um pagamento (autodeclarado no fluxo).
- Taxa de acerto do eval da IA (casos comuns, difíceis e adversariais).
- Análises por usuário ativo por semana e retenção em 30 dias.
- Alertas enviados ao contato de confiança e quantos foram abertos.

## 9. Vantagem injusta

- Base própria e crescente de golpes reais encaminhados pelos usuários (com consentimento e anonimizada), que melhora o eval e as respostas.
- Rede de confiança familiar: cada usuário traz o contato que quer proteger.

## Fontes

- [Golpes via Pix: 28 milhões de casos em 2025 (ADDP), Contábeis](https://www.contabeis.com.br/noticias/74404/golpes-via-pix-28-milhoes-de-casos-em-2025-e-como-combate-los/): 28 milhões de golpes envolvendo Pix em 2025; pessoas com mais de 50 anos são cerca de 53% das vítimas.
- [Golpes digitais crescem 20% e atingem média de quatro casos por minuto, Band (jul/2026)](https://www.band.com.br/economia/noticias/golpes-digitais-crescem-20-e-atingem-media-de-quatro-casos-por-minuto-202607271446): coação para Pix, deepfakes e golpes automatizados com IA.
