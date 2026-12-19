# Verificação • versão 0.1

## Referência visual

Inspecionei a página https://myself-memory-boss.bryan-torres.chatgpt.site/#inicio por meio de uma cópia local dos recursos públicos após a navegação direta falhar. Medi a abertura em Chromium com 1440 × 900 e 390 × 900. No desktop, a referência usa fundo #030303, Orbitron 800 a 144 px, texto secundário espaçado e chamada branca arredondada sobre eclipse em tela cheia. A versão Lunar usa a mesma família e peso, título de 144 px e uma paisagem original. Mantive a hierarquia e troquei os controles inferiores por diagnóstico e tela cheia.

A 390 px, o título de referência mede 53,82 px. O título Lunar usa 62,4 px para uma palavra mais curta. O recorte central preserva o eclipse. O posicionamento aparente do brilho e a intensidade das sombras são aproximações. Após a entrada, a imagem passa a um banner. Texto longo em Inter e contraste estável sobre painéis escuros evitam leitura sobre as montanhas. A navegação no celular desliza para os lados. A referência não foi usada como fonte curricular.

## Instalação e fases

O HTML foi reconstruído numa pasta limpa com Python 3.11+ e comparado byte a byte. O teste do servidor inicializou uma base temporária. Para repetir use os comandos do guia e execute também python test_resume.py. Resultados abaixo correspondem ao Chromium headless em Linux, com controles automatizados e chamadas internas para parte da lógica dos jogos.

|Fase|Escopo observado|Limitação relevante|
|---|---|---|
|1 • V|25 rotas em 320, 390, 768, 844 e 1440 px, inclusive 844 × 390. Nenhum estouro horizontal do documento.|Sem Safari, Firefox, leitor de tela ou zoom a 200%.|
|2 • A|Na aula B1, erro e acerto, texto, conclusão, cartão e recarga. Os 56 gabaritos de gramática retornaram acerto ao reinserir o modelo.|O teste não avalia a qualidade linguística do material.|
|3 • J|15 jogos, três acertos por modalidade e abertura da revanche. Sequência de intervalos observada de 1, 6, 15 e 1 dia para notas 4, 4, 4 e 1.|Sem teste de latência de voz ou de todas as respostas alternativas.|
|4 • R|I missed the bus e I missed my friends retornaram sentidos distintos. Comando de voz acionado.|Sem confirmação acústica, captura de microfone, IA real ou tradução livre.|
|5 • S|Duas contas e três contextos isolados. Uma resposta offline e outra online sobreviveram à reconexão. Dois reenvios mantiveram duas tentativas e um cartão. Segunda conta vazia. Logout limpou a cópia local.|Mesmo computador. Falta testar aparelhos físicos distintos.|
|6 • R|Fechamento completo e nova abertura com o mesmo perfil preservaram cartão, origem, vencimento e conclusão. Diagnóstico recarregado após quatro respostas e concluído com doze.|Sem auditoria de produção.|

## Conteúdo entregue

|Nível|Aulas com exemplo, tradução, lacuna, explicação e tarefa|Verificação|
|---|---|---|
|A1|8|Estrutura de dados|
|A2|8|Estrutura de dados|
|B1|8|Estrutura de dados e jornada da primeira aula|
|B2|8|Estrutura de dados|
|C1|8|Estrutura de dados|
|C2|8|Estrutura de dados|

Os 56 exercícios, 49 entradas de atlas e 30 fichas lexicais são recursos adicionais. A classificação CEFR é editorial e provisória. A próxima entrega deve expandir as tarefas por habilidade e validar cada unidade com revisão linguística.

## Jogos

O teste escolhe o tema padrão, busca o gabarito na memória da rodada e aciona as respostas. Em pares e montagem, manipula também as funções de seleção. Exercita o fluxo, sem medir compreensão humana. O áudio não foi usado para obter respostas.

|Jogo|Acertos|Revanche|
|---|---|---|
|Word Matching|3/3|Aberta|
|Word Scramble|3/3|Aberta|
|Sentence Scramble|3/3|Aberta|
|Speed Vocabulary|3/3|Aberta|
|Memory Game|3/3|Aberta|
|Guess the Word|3/3|Aberta|
|Spelling Challenge|3/3|Aberta|
|Listening Challenge|3/3|Aberta|
|Missing Word|3/3|Aberta|
|Grammar Battle|3/3|Aberta|
|Translation Race|3/3|Aberta|
|Word Association|3/3|Aberta|
|Definition Challenge|3/3|Aberta|
|Phrasal Verb Challenge|3/3|Aberta|
|Idiom Challenge|3/3|Aberta|
