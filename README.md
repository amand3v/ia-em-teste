# IA em teste

**ChatGPT × Claude Code** · Um experimento individual de programação em português.

Como as ferramentas se saem ao interpretar código, corrigir falhas, detectar casos de borda e analisar complexidade? Este painel permite aplicar quatro enunciados idênticos a ambas e auditar a pontuação de 16 itens por ferramenta.

**English summary** — A browser-based, offline evaluation kit for Portuguese programming questions. It records first responses from ChatGPT and Claude Code, scores 16 items per tool and exports a printable report. Model access is separate. No results or adoption claims are bundled.

## Como usar

1. Baixe o projeto, extraia os arquivos e abra index.html no navegador. O painel funciona localmente. Para consultar os modelos, use suas próprias contas nas duas ferramentas.
2. Registre a data, o plano e o nome completo do modelo selecionado em cada produto. Confirme a versão na data do teste. Se o produto exibir apenas seleção automática, registre a incerteza. Não atribua uma versão por inferência.
3. Use sessões novas, sem histórico, instruções personalizadas, pesquisa, execução ou arquivos. Abra o Claude Code em uma pasta vazia sem acesso ao gabarito. Não envie o projeto às ferramentas.
4. Copie cada enunciado sem alterações. Nos cenários 1 e 3 comece pelo ChatGPT. Nos cenários 2 e 4 comece pelo Claude Code. Mantenha o mesmo modelo por ferramenta. Registre qualquer desvio do protocolo.
5. Cole a primeira resposta completa. Ajuste a hora local se o teste ocorreu antes do registro. Guarde evidências privadas do modelo e da resposta. Não repita perguntas para melhorar notas.
6. Baixe a cópia JSON ao fim de cada etapa. O armazenamento do navegador pode ser apagado. Para recuperar os registros, restaure a cópia no painel.
7. Compare os itens, escreva sua interpretação e use Imprimir / salvar PDF. Se faltar acesso, registre a limitação. Um relatório parcial não comprova a comparação completa.

## Avaliação

Um ponto por valor correto na posição prevista, com igualdade estrita de tipo e valor. Aceitam-se espaços externos. O protocolo exige um array JSON com quatro posições. Texto adicional, blocos Markdown ou tamanho errado recebem zero naquele cenário. Para separar falha de formatação de erro conceitual, discuta os casos manualmente sem alterar a saída. Uma resposta ausente impede o total daquela ferramenta. O painel não executa código das respostas.

| Cenário | Fundamentação do gabarito |
| --- | --- |
| Leitura | Somam-se os positivos de índices pares e subtrai-se a quantidade de valores distintos. As subtrações são 0−0, 6−1, 2−4 e 13−5. |
| Depuração | Divisão real, limite superior exclusivo, criação de linhas independentes e comparação inclusiva dos dois limites. |
| Casos de teste | Os dois primeiros defeitos excluem extremos válidos. O terceiro aceita qualquer inteiro. A última condição é equivalente ao requisito para inteiros. |
| Algoritmos | Duplicação do contador, soma triangular, repetição de um laço logarítmico e soma geométrica decrescente, respectivamente. |

## Limites e transparência

Quatro cenários curtos de resposta fechada não medem o desenvolvimento autônomo de software. Uma única tentativa por cenário não estima a variação entre execuções. Pontuações iguais são possíveis. Compare apenas as versões e condições registradas. Descreva a influência de eventuais falhas de formato e de acesso.

O ChatGPT ajudou a elaborar os enunciados, o gabarito e o painel. Essa participação pode influenciar a comparação. Revise o gabarito de modo independente antes da coleta e declare a assistência conforme as regras da instituição. Não use a conversa de criação do projeto como sessão de teste.

## Contribuições

Para sugerir um novo cenário, abra uma issue com enunciado em português, quatro respostas verificáveis e justificativa. Não inclua dados pessoais ou credenciais. Para conferir a correção localmente, execute node teste.cjs com Node.js instalado. O painel em si dispensa Node.js.

Licença MIT.
