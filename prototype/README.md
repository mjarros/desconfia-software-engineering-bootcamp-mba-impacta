# Protótipo · Desconfia

Telas em **HTML puro, sem estilo**, geradas a partir das histórias em [`docs/specs/`](../docs/specs/). O objetivo é validar o **fluxo**, não as cores: o design system entra depois (ver [ADR 0001](../docs/adr/0001-design-system.md)).

> A análise aqui é **simulada** por palavras-chave em `mock.js`. Não há IA nem servidor: nada sai do navegador.

## Como abrir

- **No celular (melhor para o teste):** https://mjarros.github.io/desconfia-software-engineering-bootcamp-mba-impacta/
- No computador: abra `index.html` no navegador.

O GitHub Pages serve a branch `gh-pages`, que é uma cópia desta pasta. Ao mudar uma tela, copie os arquivos de `prototype/` para a raiz da `gh-pages` e faça push.

## Telas e histórias

| Tela | Arquivo | Histórias |
|---|---|---|
| 1 · Início | `index.html` | HU-01, HU-03, HU-07 |
| 2 · Analisando | `carregando.html` | HU-01.CA3 |
| 3a · Risco alto | `resultado-alto.html` | HU-01, HU-02, HU-04, HU-05, HU-06 |
| 3b · Risco médio | `resultado-medio.html` | HU-01, HU-02, HU-05 |
| 3c · Risco baixo | `resultado-baixo.html` | HU-01.CA2, HU-02.CA3, HU-05 |
| 4 · Contato de confiança | `contato.html` | HU-03 |
| 5 · Enviar print | `print.html` | HU-07 |
| 6 · Privacidade | `privacidade.html` | RNF LGPD |
| 7 · Falha | `erro.html` | HU-01.CA6, HU-07.CA2 |

## Fluxo principal para o teste

1. Início → Cadastrar alguém de confiança → salvar (tela 4).
2. Voltar ao início → colar a mensagem de golpe do roteiro → Analisar.
3. Ver o risco alto → tocar em "Avisar [nome]" → conferir o texto pronto no WhatsApp.

O roteiro completo do teste com usuários está em [`docs/produto/teste-prototipo.md`](../docs/produto/teste-prototipo.md).
