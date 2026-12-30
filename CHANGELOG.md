# Histórico de versões

Cada versão tem uma etiqueta (tag) no GitHub com o mesmo número.
O número segue o padrão `MAIOR.MENOR.CORREÇÃO`:

- **MAIOR** sobe quando algo muda de um jeito que exige refazer dados ou backups.
- **MENOR** sobe quando entra uma tela ou função nova.
- **CORREÇÃO** sobe quando só se corrige algo que já existia.

## 2.4.0 (30/12/2026)

### Novo

- Montar a escala ficou mais protegido:
  - O mês seguinte só pode ser montado na última semana do mês atual. Exemplo: fevereiro a partir de 25/01. Antes disso, o botão fica apagado e diz a data.
  - Um mês com o mês seguinte já montado não pode ser refeito. Para refazer janeiro, é preciso apagar fevereiro antes.
  - Para refazer, abre uma janela e é preciso digitar o nome do mês.
  - As reuniões que já passaram ficam como estão; só as próximas recebem designações novas.
  - Depois de refazer, aparece "Desfazer". A escala anterior fica guardada e pode voltar pelo botão "Voltar à anterior".
  - Na mesma janela é possível apagar a escala do mês (também com "Desfazer").
- Trocar uma designação clicando no quadro continua liberado.

## 2.3.4 (30/12/2026)

### Mudou

- Celular: "Copiar semana", "Copiar escala" e "Copiar horários" viram "Compartilhar" e abrem o menu de compartilhar (WhatsApp e outros) com o texto pronto.
- O texto da tela Limpeza agora cita a Celebração entre as semanas sem limpeza.
- Nova barra para escolher a semana (Agenda e Limpeza) e o mês (Designações): setas nas pontas e a data no meio. Tocar na data volta para hoje.

## 2.3.3 (30/12/2026)

### Mudou

- Celular: a janela da imagem da reunião e da limpeza mostra só o botão Compartilhar. Para fechar, toque fora da janela.

## 2.3.2 (30/12/2026)

### Mudou

- Só o administrador monta ou refaz a escala de designações. Quem tem "Editar" continua podendo trocar designações no quadro.
- A imagem e o PDF do mês saem com o nome do mês e do ano, por exemplo "Designações jan 27".
- Celular: Designações tem um botão só, "Compartilhar mês", que abre o menu de compartilhar (WhatsApp e outros). O botão "Copiar imagem do mês" fica só no computador.

### Corrigido

- Botões de Designações: o texto "do mês" não fica mais separado do resto do nome, e no celular "Montar de novo" ocupa a linha toda.

## 2.3.1 (30/12/2026)

### Corrigido

- Celular: os botões de Designações ficam organizados em duas colunas, com nomes mais curtos.
- Celular: "Designações" cabe inteiro no menu, e Organizar e Backup aparecem só com o ícone.

## 2.3.0 (30/12/2026)

### Novo

- Botão **Baixar PDF do mês** em Designações: gera a tabela completa do mês numa folha A4, pronta para imprimir. No celular, abre o menu de compartilhar.

## 2.2.0 (30/12/2026)

### Novo

- Novo tipo de evento: **Celebração**. Na semana da Celebração não há reunião no meio de semana, e a do fim de semana continua normal. O dia da Celebração não entra na escala de designações. Também não há limpeza nessa semana: o grupo da vez limpa na semana seguinte.
- A imagem e o texto da reunião do fim de semana avisam que é a semana da Celebração.

## 2.1.0 (30/12/2026)

### Novo
- **Botão "Corrigido" nos avisos dos carrinhos** (participantes sem horário, participantes com algo a conferir, "Revisar"): tira o aviso da tela, com "Desfazer" por alguns segundos. Se aparecer algo novo (outra pessoa, outra observação, outro texto em "Revisar"), o aviso volta. Fica guardado na conta, então some também no celular.

### Mudou
- **Atenção e Eventos só para administradores:** quem não é administrador não vê o bloco Atenção no Início nem a tela Eventos. As escalas continuam levando os eventos em conta para todos.
- **Regras do banco:** cada pessoa pode guardar na própria conta os avisos que marcou como corrigidos. É preciso publicar de novo o `firestore.rules` no console do Firebase.

## 2.0.1 (30/12/2026)

### Mudou
- **Tela de entrada:** ficou mais viva. Fundo escuro com manchas suaves em âmbar e azul, "Arranjos" escrito grande com três traços nas cores das áreas, saudação conforme a hora (Bom dia, Boa tarde, Boa noite) e três quadradinhos coloridos com Carrinhos, Limpeza e Designações. O botão "Entrar com Google" ocupa a largura do cartão.

## 2.0.0 (30/12/2026)

### Mudou (importante)
- **Os dados agora ficam na nuvem (Firebase), não mais no navegador.** Todos que entram veem as mesmas informações, em qualquer aparelho, e o que um muda aparece na hora para os outros. Não precisa mais passar backup do computador para o celular. Os dados antigos do navegador foram levados para a nuvem com Backup › Restaurar.

### Novo
- **Entrar com Google:** o site abre com uma tela de entrada. Quem entra pela primeira vez vira um pedido de acesso e vê só um aviso até ser liberado. O primeiro a entrar assume como responsável (administrador principal).
- **Usuários (só administradores):** para cada pessoa e cada área (Carrinhos, Limpeza, Designações) dá para escolher Nada, Ver ou Editar. "Ver" é olhar e compartilhar as imagens; "Editar" é também mudar a escala e pôr ou tirar pessoas. Dá também para tornar alguém administrador, recusar um pedido ou tirar o acesso.
- **Aviso de pedido de acesso:** quando alguém novo entra, o administrador vê uma bolinha vermelha no menu Usuários, um aviso no Início e uma mensagem na hora, se estiver com o site aberto.
- **Botão da conta:** no pé da barra lateral, com a foto e o nome de quem entrou; serve para sair.

### Como fica para cada pessoa
- As áreas sem acesso somem do menu e do Início.
- Nas áreas só para ver, os botões de criar e mudar somem e as janelas abrem só para leitura.
- Eventos, Usuários e Backup ficam só com os administradores.
- O banco também bloqueia (regras em `firestore.rules`), então ninguém consegue ver ou mudar o que não foi liberado, nem mexendo no código da página.

## 1.7.3 (29/12/2026)

### Mudou
- **Início, bloco Limpeza:** saiu o "Próximo evento" e entrou o botão "Imagem da semana", que abre direto a imagem da limpeza da semana atual para copiar, baixar ou compartilhar.
- **Eventos no menu:** virou um item próprio, embaixo de Designações (no celular, um botão de bandeira), porque os eventos mudam tanto a limpeza quanto as designações. A Limpeza ficou só com Escala e Grupos.
- **Modo claro, Organizar e Backup:** no computador ficaram mais discretos, sem caixa, e presos no pé da barra lateral.

## 1.7.2 (28/12/2026)

### Novo
- **Ícone do site:** um "A" de Arranjos em âmbar sobre fundo grafite. Aparece na aba do navegador e na tela inicial do celular quando o site é adicionado lá. A barra do navegador no celular fica grafite.

## 1.7.1 (28/12/2026)

### Novo
- **Publicadores em quadro:** cada pessoa é uma linha e cada função uma coluna, com as cores e siglas da escala (os indicadores aparecem como IE e II). O botão "Quadro | Lista" troca o jeito de ver.
  - **Clicar num quadro coloca ou tira a função** direto, sem abrir janela. Vale a partir do mês seguinte, e a mensagem tem o botão Desfazer.
  - Contorno tracejado mostra a função que começa no mês seguinte; apagado e riscado mostra a que a pessoa deixa de fazer.
  - Clicar no nome abre a janela para editar ou excluir. Não dá para tirar a última função de alguém.

## 1.7.0 (28/12/2026)

### Novo
- **Som e Mídias com duplas fixas no mês:** na tela de Publicadores, o bloco "Som e Mídias" mostra só quem faz essas funções. Cada pessoa é marcada como **Titular** ou **Em treinamento**.
  - Quem está em treinamento sempre fica em dupla com um titular. Dois em treinamento nunca ficam juntos.
  - A dupla fica fixa no mês e, a cada vez que volta, inverte quem fica no Som e quem fica nas Mídias.
  - No mês seguinte as duplas mudam. Se faltar titular, quem sobrar fica sem dupla naquele mês, aparece um aviso, e essa pessoa tem preferência no mês seguinte.
  - As duplas do mês aparecem embaixo da tabela de designações.
- **Aviso na virada do mês:** se um mês for montado de novo depois que o mês seguinte já estava montado, o sistema avisa para montar o mês seguinte de novo. O aviso aparece na tela de designações e no Início.

### Mudou
- **Semana de visita do superintendente:** a escala não coloca leitor. No meio de semana não tem o estudo (sem LE) e no fim de semana a Sentinela é sem leitor (sem LS).

## 1.6.0 (28/12/2026)

### Novo
- **Backup que também apaga:** o arquivo de backup pode trazer uma lista `_apagar` com itens a tirar do sistema, no formato `"_apagar": { "reservas": ["id"] }`.
  - Antes de confirmar, a janela mostra o que vai ser apagado. O botão vira "Restaurar N itens e apagar N".
  - Itens que já não existem são ignorados.

## 1.5.1 (28/12/2026)

### Mudou
- **Imagem da reunião:** a imagem das designações agora mostra uma reunião só, e não a semana inteira.
  - O botão "Imagem da reunião" abre a próxima reunião; clicar num dia da tabela abre aquela reunião.
  - Se não for a próxima reunião, aparece um aviso e é preciso clicar duas vezes para copiar ou baixar.
- **Janelas:** todas fecham com a tecla Esc ou com um clique fora delas.
- **Início:** os blocos se encaixam um embaixo do outro, sem deixar espaço vazio.

## 1.5.0 (28/12/2026)

### Novo
- **Imagem da semana das designações:** mostra as reuniões da semana (meio e fim de semana) com as funções e os nomes. Dá para baixar, copiar a imagem ou copiar o texto para o WhatsApp.
  - Abre pelo botão "Imagem da semana" na tela de Designações, clicando no dia na tabela do mês ou pelo cartão "Próxima reunião" no Início.
  - Se a semana não for a atual, aparece um aviso e é preciso clicar duas vezes para copiar ou baixar.
  - Quando a semana passa de um mês para o outro, junta as reuniões dos dois meses.

### Mudou
- Os botões da imagem mensal agora se chamam "Copiar imagem do mês" e "Exportar imagem do mês".

## 1.4.0 (28/12/2026)

### Mudou
- **Início com mais vida:** saudação conforme a hora (bom dia, boa tarde, boa noite) e cada bloco com sua cor e seu ícone.
- **Carrinhos no Início:** cada horário virou uma faixa com a cor do carrinho; quem está no carrinho agora ganha a etiqueta "agora" e os horários que já passaram ficam apagados.
- **Limpeza no Início:** o grupo da semana aparece em destaque com a cor dele.
- **Próxima reunião:** a data aparece como uma folhinha de calendário, com quantos dias faltam.
- **Atenção:** cada aviso tem fundo colorido; sem pendências aparece "Tudo em dia".
- **Ícone dos carrinhos:** agora é um carrinho de publicações (estante com prateleiras e rodinhas), no lugar do carrinho de compras.

## 1.3.0 (23/12/2026)

### Novo

- **Campo "Para revisar" nas reservas.** Serve para anotar o que ainda precisa ser confirmado. Reserva com esse campo preenchido aparece na Agenda com ⚠ e borda amarela, e no Início dentro de Atenção. Para tirar o aviso, é só apagar o texto.
- **Modo claro e escuro.** Um botão no menu, acima de Organizar, troca entre claro e escuro. A escolha fica salva em cada aparelho. Antes de escolher, o sistema segue o modo do aparelho.

### Mudou

- **Cores.** A paleta passou a ser grafite e âmbar: fundo cinza-grafite sem tom azulado e botões, links e destaques em âmbar.
- **Imagem da limpeza.** O topo da imagem do aviso também ficou grafite, com a data em âmbar.
- **Dia de hoje na Agenda.** Agora tem fundo âmbar claro e uma linha embaixo, para não se confundir com a cor de um carrinho.
- **Menu lateral.** No computador, ele acompanha a rolagem inteiro, sem ficar por cima dos botões Organizar e Backup.
- **Agenda.** A altura de cada hora se ajusta ao tamanho da janela, e a semana inteira (7h às 21h) cabe na tela sem rolar. Blocos curtos mostram nome e horário numa linha só. As linhas das horas ficam todas iguais, mesmo com o zoom do Windows ligado. Abrir a Agenda não faz mais a página pular para o meio.

## 1.2.0 (23/12/2026)

### Mudou

- **Imagem da limpeza:** agora é só clicar numa semana da escala para abrir a imagem do aviso. O botão "Imagem da semana" e a escolha entre "esta semana" e "próxima semana" saíram.
  - Se a semana clicada não for a atual, aparece um aviso dizendo se ela é a próxima, se ainda vai chegar ou se já passou.
  - Nessa semana que não é a atual, Copiar texto, Copiar imagem e Baixar imagem pedem dois cliques: o primeiro mostra "Confirmar: semana ...", o segundo faz a ação. Isso evita mandar a semana errada no grupo.
- **Início:** saiu a faixa de números (horários, horas de carrinho, participantes, grupos e publicadores).

## 1.1.0 (23/12/2026)

### Novo

- **Tela Início.** Abre primeiro e junta as três partes:
  - **Carrinhos:** quem sai hoje e amanhã, com horário e equipamento.
  - **Limpeza:** grupo desta semana e da próxima, responsáveis, dias de reunião e próximo evento.
  - **Próxima reunião:** quem faz cada função.
  - **Atenção:** o que precisa de ação, como mês sem designações montadas, participantes sem horário, observações a conferir e funções com poucas pessoas.
  - **Números:** horários por semana, horas de carrinho, participantes, grupos e publicadores.
  - Cada aviso leva direto para a tela certa.
- **Modo Organizar.** O botão ao lado do Backup permite arrastar pelos pontinhos, com mouse ou dedo:
  - os grupos do menu e os itens de cada grupo;
  - os blocos do Início;
  - os cartões dos carrinhos no Resumo, e essa ordem vale também na Agenda;
  - os grupos da limpeza, e essa ordem é a do rodízio.
- **Versão no menu.** O número da versão aparece abaixo do botão Backup.

### Mudou

- **Menus.** Carrinhos, Limpeza e Designações começam fechados e só abrem com um clique. Voltar ao Início fecha todos.
- **Título "Arranjos".** No alto do menu, ele leva para o Início.
- **Resumo.** Ficou só com o que importa:
  - **Ativos sem horário**, no topo;
  - **Períodos livres** de cada carrinho lado a lado, com a contagem de períodos livres.
  - Saíram os números de uso e o gráfico de participação por pessoa.
- **Grupos da limpeza.** As setas ↑↓ foram trocadas por arrastar no modo Organizar.

### Saiu

- **Tela Equipamentos.** Os carrinhos e o display continuam na Agenda, com os mesmos nomes e cores.

### Onde fica cada ordem

- **Menu e Início:** a ordem fica salva em cada aparelho e não vai no backup.
- **Resumo e Grupos:** a ordem fica nos dados e vai no backup.

## 1.0.0 (22/12/2026)

Primeira versão publicada.

- **Carrinhos:** agenda semanal, participantes, equipamentos e resumo.
- **Limpeza:**
  - rodízio semanal de grupos com superintendente e ajudante;
  - tela de eventos (visita do superintendente, assembleia, congresso) que refaz a escala;
  - escolha do ano;
  - imagem e texto do aviso da semana para o WhatsApp.
- **Designações:**
  - escala mensal de funções montada com rodízio equilibrado;
  - cadastro de publicadores com mudanças que valem a partir do mês seguinte;
  - exportar e copiar imagem.
- **Backup:** baixar e restaurar os dados. Os dados ficam só no navegador.
