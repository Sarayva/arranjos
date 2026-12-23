# Arranjos

Página única para organizar três escalas:

- **Início:** resumo do dia com carrinhos de hoje e amanhã, limpeza da semana, próxima reunião e avisos.
- **Carrinhos:** agenda semanal de carrinhos e display, participantes e resumo de períodos livres.
- **Limpeza:** rodízio semanal de grupos, com eventos que mudam ou cancelam a semana (visita do superintendente, assembleia, congresso) e imagem do aviso da semana.
- **Designações:** escala mensal de funções nas reuniões, montada automaticamente com rodízio equilibrado, exportada como imagem.

## Onde ficam os dados

Os dados ficam **só no navegador** de quem usa (localStorage). Nada é enviado para servidor.
Cada aparelho tem os seus dados. Para passar de um para outro, ou guardar uma cópia, use **Backup › Baixar backup** e depois **Backup › Restaurar backup** no outro aparelho.

Os arquivos de backup têm nomes de pessoas: não coloque no repositório.

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta com qualquer servidor estático, por exemplo:

```
npx serve .
```

## Publicar

O site é estático (HTML, CSS e JavaScript puro, sem etapa de build). No GitHub, em **Settings › Pages**, escolha a branch `main` e a pasta raiz.

## Versões

A versão atual aparece no menu lateral, abaixo do botão Backup. O que mudou em cada versão está em [CHANGELOG.md](CHANGELOG.md).
