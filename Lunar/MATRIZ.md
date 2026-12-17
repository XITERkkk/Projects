# Cobertura dos 70 requisitos

As evidências indicam o conjunto de testes relacionado. Abertura de tela não comprova todos os critérios. A versão é parcial. Confira as limitações por linha. V indica visualização, A aula e gramática, J jogos, R retomada e S servidor.

|Requisito|Rotas e arquivos|Evidência relacionada|Limite ou observação|
|---|---|---|---|
|01. Missão e jornada principal|#inicio • style.css, main.js|V|Áudio audível depende do sistema|
|02. Auditoria da referência visual|#inicio • style.css, main.js|V|Comparação em TESTES.md|
|03. Sistema visual reutilizável|#inicio • style.css, main.js|V|Sem teste automatizado de troca de tema|
|04. Arquitetura de navegação|#inicio • style.css, main.js|V|Sem restauração universal de rolagem|
|05. Componentes e respostas da interface|#inicio • style.css, main.js|V|Sem estados uniformes de envio|
|06. Celular, tablet e computador|#inicio • style.css, main.js|V|Zoom 200% não validado|
|07. Acessibilidade desde a primeira tela|#inicio • style.css, main.js|V|Leitor de tela não validado|
|08. Primeiro acesso e preferências|#nivel, #inicio • practice.js, course.js|V R|Entrada livre, sem questionário de interesses|
|09. Diagnóstico inicial e interpretação do nível|#nivel, #inicio • practice.js, course.js|V R|Sem calibração psicométrica ou escuta extra adaptativa|
|10. Painel inicial|#nivel, #inicio • practice.js, course.js|V R|Sem série diária ou tempo ativo|
|11. Plano diário adaptável|#nivel, #inicio • practice.js, course.js|V R|Divisão fixa 30/40/30 sem medição|
|12. Mapa curricular e dependências|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Dependências apenas pontuais|
|13. Progressão A1 e A2|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Sem sequência ilustrada completa|
|14. Progressão B1 e B2|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Falta avaliação automática do argumento|
|15. Progressão C1 e C2|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Análise de registro por autoavaliação|
|16. Modelo de aula completa|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Transferência aberta sem nota|
|17. Fundamentos da frase inglesa|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Flexão duplicada com dica local|
|18. Tempos verbais, aspecto e formas de futuro|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Tempos suplementares em exercícios breves|
|19. Hipóteses e arrependimentos|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Alternativas condicionais em frases curtas|
|20. Modalidade e graus de certeza|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Modalidade em frases isoladas|
|21. Complementos verbais|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Contrastes sem segunda rodada automática|
|22. Voz, relato e causativas|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Relato e causativa sem transformação automática|
|23. Orações, coesão e estilo avançado|#aprender, #aula, #gramatica • lessons.txt, drills.txt, course.js|V A|Parte dos tópicos só em exercícios|
|24. Atlas de vocabulário temático|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|Uma entrada inicial por tema|
|25. Ficha lexical por sentido|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|IPA só em 30 fichas, sem todas as relações lexicais|
|26. Famílias de palavras e falsos cognatos|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|Sem famílias completas|
|27. Expressões e combinações naturais|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|Sem análise sintática geral|
|28. Laboratório de sons|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|Som depende das vozes instaladas|
|29. Ritmo, ênfase e fala conectada|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|Pendente|Sem treino específico de ênfase|
|30. Reprodução e seleção de voz|#atlas, #dicionario, #sons • tools.js, extra.js, store.js|V|Sem confirmação acústica de variante|
|31. Escuta por camadas|#texto, #ditado, #cena • practice.js, extra.js|V|Sem transcrição sincronizada|
|32. Ditado e shadowing|#texto, #ditado, #cena • practice.js, extra.js|V|Variantes de contração limitadas|
|33. Leitura com consulta contextual|#texto, #ditado, #cena • practice.js, extra.js|V|Sem seleção contextual em leitura longa|
|34. Oficina de produção escrita|#texto, #ditado, #cena • practice.js, extra.js|V|Sem editor por versões|
|35. Feedback editorial explicado|#texto, #ditado, #cena • practice.js, extra.js|V|Quatro padrões locais, sem revisão geral|
|36. Conversação por objetivos|#texto, #ditado, #cena • practice.js, extra.js|V|Três roteiros fixos, IA externa opcional|
|37. Microfone, transcrição e privacidade|#texto, #ditado, #cena • practice.js, extra.js|V|Sem transcrição automática|
|38. Central de prática multimodal|#estudar, #cartoes, #prova • practice.js, store.js|V A|Seleção de tempo no painel apenas|
|39. Editor e sessão de flashcards|#estudar, #cartoes, #prova • practice.js, store.js|V A|Sem modelos reversos automáticos|
|40. Agendamento de revisões|#estudar, #cartoes, #prova • practice.js, store.js|V A|Adaptação SM-2 sem validação externa|
|41. Recuperação intensiva|#estudar, #cartoes, #prova • practice.js, store.js|V A|Sem reapresentação intensiva automática|
|42. Motor de questões e simulados|#estudar, #cartoes, #prova • practice.js, store.js|V A|Simulado de lacunas por nível|
|43. Correção de respostas abertas|#estudar, #cartoes, #prova • practice.js, store.js|V A|Sem recurso de contestação ou equivalência geral|
|44. Catálogo de jogos e regras comuns|#jogos • games.js|J|Rodadas fixas de três itens|
|45. Jogos de pares e associação|#jogos • games.js|J|Pistas simples|
|46. Jogos de montagem e ortografia|#jogos • games.js|J|Apenas ordem do modelo|
|47. Jogos de rapidez e audição|#jogos • games.js|J|Sem compensar latência do áudio ou pausas|
|48. Jogos de raciocínio linguístico|#jogos • games.js|J|Sem progressão automática por erro|
|49. Apresentações interativas|#mapa, #aula, #erros • course.js, tools.js|V|Sem miniaturas ilustradas|
|50. Mapas mentais e navegação espacial|#mapa, #aula, #erros • course.js, tools.js|V|Mapa por nível, sem ramificação temporal|
|51. Fila de revisão e análise de erros|#mapa, #aula, #erros • course.js, tools.js|V|Sem agregação adaptativa de erros|
|52. Tradução bidirecional|#tradutor, #tutor • tools.js, server.py|V R|Local por equivalência exata, tradução livre sem teste real|
|53. Dicionário integrado às aulas|#tradutor, #tutor • tools.js, server.py|V R|Consulta por palavra sem desambiguação automática|
|54. Tutor com contexto da aula|#tradutor, #tutor • tools.js, server.py|V R|Depende de provedor|
|55. Dez modos pedagógicos da IA|#tradutor, #tutor • tools.js, server.py|V R|Dez instruções, sem validação pedagógica externa|
|56. Geração e validação de materiais|#tradutor, #tutor • tools.js, server.py|Pendente|Geração estruturada com validação ausente|
|57. Serviços de IA e contingências|#tradutor, #tutor • tools.js, server.py|V R|Sem cotas ou retentativas|
|58. Pesquisa em todo o acervo|#progresso, #biblioteca • tools.js, store.js|V|Pesquisa em aulas e dicionário, demais filtros separados|
|59. Biblioteca pessoal e planejamento|#progresso, #biblioteca • tools.js, store.js|V|Sem múltiplas coleções de aula|
|60. Métricas de aprendizagem|#progresso, #biblioteca • tools.js, store.js|V|Sem tempo ativo ou métricas completas por habilidade|
|61. Recomendações transparentes|#progresso, #biblioteca • tools.js, store.js|V|Prioridade fixa a cartões vencidos|
|62. Conquistas e motivação|#progresso, #biblioteca • tools.js, store.js|V|XP único por aula, sem sequência|
|63. Arquitetura e contratos de dados|#config • server.py, schema.sql, store.js|S|Banco de eventos sem catálogo relacional|
|64. Contas, autorização e privacidade|#config • server.py, schema.sql, store.js|S|Sem recuperação de senha ou papéis editoriais|
|65. Sincronização entre dispositivos|#config • server.py, schema.sql, store.js|S|Sem interface de conflito ou sincronização em tempo real|
|66. Gestão editorial e cobertura|build.py, TESTES.md, LEIA-ME.md|Pendente|Sem painel de publicação e revisão|
|67. Desempenho e confiabilidade|build.py, TESTES.md, LEIA-ME.md|V A J R S|Sem perfilamento de rede limitada|
|68. Plano de testes e regressões|build.py, TESTES.md, LEIA-ME.md|V A J R S|Chromium apenas, sem provedor externo|
|69. Construção em seis fases|build.py, TESTES.md, LEIA-ME.md|V A J R S|Fases parciais|
|70. Entrega, instalação e aceite final|build.py, TESTES.md, LEIA-ME.md|V A J R S|Sem implantação pública ou currículo integral|
