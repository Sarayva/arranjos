# Arranjos

Página única para organizar três escalas:

- **Início:** resumo do dia com carrinhos de hoje e amanhã, limpeza da semana, próxima reunião e avisos.
- **Carrinhos:** agenda semanal de carrinhos e display, participantes e resumo de períodos livres.
- **Limpeza:** rodízio semanal de grupos, com eventos que mudam ou cancelam a semana (visita do superintendente, assembleia, congresso) e imagem do aviso da semana.
- **Designações:** escala mensal de funções nas reuniões, montada automaticamente com rodízio equilibrado, exportada como imagem.

## Onde ficam os dados

Os dados ficam no **Firebase** (Firestore), no projeto do responsável. Para usar, a pessoa entra com a conta Google; quem entra pela primeira vez vira um pedido de acesso, e um administrador libera cada área (Carrinhos, Limpeza, Designações) para **ver** ou **editar** na tela **Usuários**.

- `firebase-config.js`: configuração pública do projeto (não é segredo).
- `firestore.rules`: regras de acesso. Ao mudar, cole o texto em Console do Firebase › Firestore › Regras › Publicar.
- `nuvem.js`: login e ligação com o banco.

O botão **Backup** (só administradores) baixa uma cópia de tudo em JSON e restaura de um arquivo. Os arquivos de backup têm nomes de pessoas: não coloque no repositório.

## Rodar localmente

Sirva a pasta com qualquer servidor estático (o login com Google não funciona abrindo o arquivo direto), por exemplo:

```
npx serve .
```

## Publicar

O site é estático (HTML, CSS e JavaScript puro, sem etapa de build). No GitHub, em **Settings › Pages**, escolha a branch `main` e a pasta raiz.

## Versões

A versão atual aparece no menu lateral, abaixo do botão Backup. O que mudou em cada versão está em [CHANGELOG.md](CHANGELOG.md).
