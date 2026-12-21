# IA em teste

**ChatGPT × Claude Code** · 4 cenários em português · 16 itens por ferramenta · Correção local

[Plano de seis meses](ROADMAP.md) · [Código do painel](index.html) · [Testes de controle](teste.cjs) · [Licença MIT](LICENSE)

Como o ChatGPT e o Claude Code resolvem questões curtas de programação em português? O **IA em teste** é um projeto acadêmico individual que oferece a estudantes e docentes um roteiro para aplicar os mesmos enunciados às duas ferramentas e conferir cada resposta.

O painel funciona offline no navegador, sem instalação ou chave de API. A pessoa que conduz o experimento consulta as ferramentas em suas próprias contas e cola as respostas no painel. O acesso aos modelos é separado.

> **Estado atual** — O painel e os testes de controle estão disponíveis. A coleta de respostas reais está prevista no [roadmap](ROADMAP.md). Ainda não há resultados comparativos publicados.

## English overview

IA em teste is an open-source tool for comparing ChatGPT and Claude Code on programming questions written in Brazilian Portuguese. Participants paste the first response from each tool into a local browser interface. The panel scores 16 items per tool, preserves the original answers and supports JSON backups and printable reports.

The panel runs offline. Access to the AI tools is separate. The [six-month roadmap](ROADMAP.md) covers baseline measurements, practical coding tasks and repeated evaluations. No comparative findings have been published yet.

## O que o painel avalia

| Cenário | Tarefa | Pontos |
| --- | --- | ---: |
| Leitura de código | Prever o retorno de uma função Python para quatro entradas. | 4 |
| Depuração | Escolher a correção que atende ao requisito de cada trecho. | 4 |
| Casos de teste | Encontrar a menor entrada da lista que revela um erro, se houver. | 4 |
| Algoritmos | Classificar o tempo de execução no pior caso. | 4 |
| **Total por ferramenta** | **Uma resposta com quatro itens por cenário.** | **16** |

## Como começar

1. No GitHub, escolha **Code → Download ZIP**. Extraia a pasta e abra `index.html` no navegador.
2. Registre o plano e o nome exato do modelo exibido em cada ferramenta. Se a seleção for automática, anote essa informação sem presumir a versão.
3. Escolha um cenário e clique em **Copiar enunciado**. Envie somente esse texto em uma conversa nova de cada ferramenta.
4. Cole a primeira resposta completa no campo correspondente, sem editar. Confira a data e a hora local da execução.
5. Repita até registrar as oito respostas. Use **Baixar cópia JSON** após cada etapa. O navegador pode apagar os dados locais. Use **Restaurar cópia** para recuperá-los.
6. Revise os acertos por item, escreva sua análise e selecione **Imprimir / salvar PDF**.

## Protocolo de comparação

- Use uma sessão independente por cenário e ferramenta, sem histórico, instruções personalizadas, pesquisa ou execução de código. Abra o Claude Code em uma pasta vazia, fora do projeto, para evitar acesso ao gabarito.
- Comece pelo ChatGPT nos cenários 1 e 3 e pelo Claude Code nos cenários 2 e 4. Mantenha o mesmo modelo por ferramenta durante a rodada e registre desvios.
- Guarde evidências privadas da versão e da resposta. Registre uma tentativa por cenário, mesmo quando a ferramenta errar. Preserve uma cópia de cada rodada antes de iniciar outra.

### Como interpretar a nota

Cada resposta deve ser um array JSON com quatro valores. O painel compara tipo, valor e posição. Cada acerto vale um ponto. O painel não executa código contido nas respostas.

| Exemplo de situação | Resultado |
| --- | --- |
| Três valores corretos nas posições esperadas | 3 de 4 pontos. |
| Resposta com explicações adicionais, bloco Markdown ou quantidade errada de valores | 0 de 4 por formato inválido. Registre na discussão se o conteúdo estava correto. |
| Resposta ausente | O total da ferramenta fica pendente. O relatório permanece parcial. |

<details>
<summary><strong>Consultar a justificativa do gabarito</strong></summary>

| Cenário | Fundamentação do gabarito |
| --- | --- |
| Leitura | Somam-se os positivos de índices pares e subtrai-se a quantidade de valores distintos. As subtrações são 0−0, 6−1, 2−4 e 13−5. |
| Depuração | Divisão real, limite superior exclusivo, criação de linhas independentes e comparação inclusiva dos dois limites. |
| Casos de teste | Os dois primeiros defeitos excluem extremos válidos. O terceiro aceita qualquer inteiro. A última condição é equivalente ao requisito para inteiros. |
| Algoritmos | Duplicação do contador, soma triangular, repetição de um laço logarítmico e soma geométrica decrescente, respectivamente. |

</details>

## Limites e transparência

Quatro cenários curtos de resposta fechada não medem o desenvolvimento autônomo de software. Uma única tentativa por cenário não estima a variação entre execuções. Pontuações iguais são possíveis. Compare apenas as versões e condições registradas. Descreva a influência de eventuais falhas de formato e de acesso.

O ChatGPT ajudou a elaborar os enunciados, o gabarito e o painel. Essa participação pode influenciar a comparação. Revise o gabarito de modo independente antes da coleta e declare a assistência conforme as regras da instituição. Não use a conversa de criação do projeto como sessão de teste.

## Próximas etapas

O [roadmap de seis meses](ROADMAP.md) detalha as entregas previstas para cada mês. A proposta é revisar a primeira rodada, acrescentar tarefas práticas de programação e repetir os cenários originais para acompanhar mudanças de desempenho.

## Como contribuir

Para sugerir uma questão ou apontar uma ambiguidade, [abra uma issue](https://github.com/amand3v/ia-em-teste/issues). Inclua o cenário, o enunciado em português, as respostas esperadas e uma justificativa verificável. Remova dados pessoais e credenciais.

Para testar a correção com exemplos sintéticos, execute o comando abaixo na pasta do projeto com Node.js instalado. O uso normal do painel dispensa Node.js.

```sh
node teste.cjs
```

Projeto distribuído sob a [licença MIT](LICENSE).
