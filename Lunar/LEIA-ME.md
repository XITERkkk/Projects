# LUNAR • Inglês de A1 a C2

Primeira versão executável. A interface e o acervo são originais. Veja MATRIZ.md para o estado dos 70 requisitos e TESTES.md para os resultados. A cobertura por nível é uma seleção didática, sem certificação CEFR.

## Comece em um minuto

1. Extraia o ZIP e abra index.html no Chrome ou Edge. O arquivo Lunar.html avulso é idêntico. Use sempre o mesmo arquivo, navegador e perfil para retomar o progresso local. Mover o arquivo pode alterar o armazenamento disponível.
2. Clique em Entrar e em Começar aula. Ouça “Have you ever traveled alone?”, escolha “ever” e clique em Salvar para amanhã. Escreva “Yes, I have. I went to Rio.” e confira a resposta. Abra Cartões para ver a frase, a tradução e o vencimento.
3. Para ir direto a B2, abra Aprender, B2, Argumentação e intercâmbio. Em Mais, abra o Palácio da memória. Associe uma imagem a cada porta e inverta o percurso.
4. No celular, deslize a navegação horizontalmente. O áudio usa vozes instaladas ou oferecidas pelo navegador. A gravação exige permissão em contexto seguro e fica em memória até sair da tela. Nenhum arquivo gravado é enviado ao servidor.

## Servidor e dados

Use Python 3.11 ou superior. Não há pacotes externos em execução. No Windows, abra o terminal na pasta extraída e execute `py server.py`. No Linux ou macOS use `python3 server.py`. Abra http://127.0.0.1:8080 e entre em Configurações pelo ícone de perfil. Crie uma conta. O perfil local do arquivo, o perfil visitante do servidor e cada conta são separados.

O servidor aplica schema.sql na inicialização e grava private.sqlite. O índice HTML carrega o acervo embutido. store.js mantém eventos por usuário, ordenados pelo horário do dispositivo e pelo identificador, com deduplicação no servidor por proprietário e ID. O cartão vence amanhã no calendário local. O agendamento inspirado no SM-2 começa com intervalos de 1 e 6 dias e usa o fator de facilidade após isso. Uma falha reinicia a sequência. A nota Difícil vale 3, Bom vale 4 e Fácil vale 5. O treino livre preserva a agenda.

A sincronização ocorre na entrada, após alterações e ao reconectar uma página aberta. Recarregue para buscar mudanças externas. A última versão de texto prevalece na tela. O histórico exportado conserva as edições. Sair limpa a cópia local da conta nesse navegador. Em dispositivo compartilhado, saia antes de fechar a aba. Use Exportar JSON para consultar os eventos. Não há importador. Limite atual de 8 MB por requisição e limite de armazenamento do navegador. Evite armazenar dados sensíveis.

## IA opcional

A aplicação funciona sem chave. Para ativar o tutor e a tradução livre, configure AI_KEY e AI_MODEL como variáveis de ambiente do processo antes de iniciar o servidor. AI_URL aceita uma URL de provedor compatível com Chat Completions. Consulte exemplo.env. O servidor lê o ambiente, sem carregar arquivos .env automaticamente. A conta deve estar conectada. Chamadas podem gerar cobrança do provedor. O conteúdo da aula e o texto das conversas são enviados ao serviço ao clicar em Enviar. Mantenha a chave exclusivamente no servidor. Para outro formato, adapte o bloco /api/ask em server.py, incluindo autenticação, corpo e leitura da resposta.

## Publicação

Para uso estático, publique apenas index.html em um host HTTPS, por exemplo na raiz do GitHub Pages. Contas e IA dependem do servidor separado. A versão com contas foi projetada para testes locais. Para uma rede privada com mais de um aparelho, use um proxy reverso HTTPS autenticado encaminhando ao processo local e configure HTTPS=1. Todos os dispositivos devem abrir a mesma origem. Jamais publique o diretório com banco, segredos ou logs. Antes de acesso público implemente limites de requisição e custo, recuperação de conta, validação de eventos por tipo, expiração e remoção de caches em todas as abas, backups e revisão de proteção de dados. Não use o servidor de desenvolvimento diretamente na internet.

## Manutenção

- Rode `python build.py` para regenerar index.html. O script lê conteúdo UTF-8, valida o número de campos e incorpora CSS, JavaScript, fontes, ícones e imagem. A versão já construída acompanha o pacote.
- Em lessons.txt cada linha tem nível, título, frase com um trecho entre colchetes, tradução, distrator, explicação e tarefa, separados por |. Preserve a ordem existente porque o índice identifica a aula. Para ampliar, acrescente ao final, atualize os limites de oito aulas e 48 posições em course.js e practice.js, confira os índices do diagnóstico e rode os testes. Não insira HTML em campos editoriais. Exemplo de estrutura abaixo.

```
B1|Rotinas passadas|I [used] to walk to school.|Eu costumava ir andando à escola.|use|Used to descreve aqui um hábito encerrado.|Compare sua rotina antiga com a atual.
```

- Em drills.txt registre tema, frase com lacuna, tradução e explicação. Em atlas.txt registre tema, termo, sentido e exemplo. Em words.txt registre termo, sentido, IPA britânico amplo, exemplo, definição e associação. Transcrições editoriais ainda precisam de conferência fonética independente.
- Ícones Lucide e fontes Orbitron, Space Grotesk e Inter acompanham suas licenças. O cenário foi criado para este projeto. O aplicativo usa JavaScript sem framework e SQLite para permitir uso direto em arquivo e instalação sem Node.
- Os testes opcionais usam a versão de Playwright fixada em requirements-test.txt. Instale com `python -m pip install -r requirements-test.txt`, depois `python -m playwright install chromium`. Rode `python test_browser.py` e `python test_sync.py`. A variável CHROME aceita caminho alternativo do executável. O segundo teste usa a porta local 18898 e uma base descartável.
