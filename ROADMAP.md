# Roadmap de seis meses

[← Voltar ao projeto](README.md)

**Pergunta de pesquisa** — Como o desempenho do ChatGPT e do Claude Code em tarefas de programação em português varia entre cenários e ao longo do tempo?

O plano começa no primeiro mês de coleta. As etapas dependem do acesso aos modelos e podem ser ajustadas. Cada item será marcado como concluído quando a entrega correspondente estiver disponível no repositório.

**English summary** — Months 1–2 establish a baseline and review the scoring rules. Months 3–4 add practical programming tasks. Months 5–6 repeat the original evaluation and publish a report. These are proposed milestones. Data collection depends on model access.

## Ponto de partida

O [painel atual](index.html) já permite copiar quatro enunciados, registrar as respostas, corrigir 16 itens por ferramenta, exportar e restaurar dados em JSON e imprimir um relatório. Os [testes de controle](teste.cjs) usam dados sintéticos. A comparação com respostas reais é uma etapa separada.

## Meses 1 e 2 · Estabelecer uma referência

- [ ] **Mês 1 — Primeira rodada.** Revisar os 16 itens antes da coleta. Registrar a versão do repositório, a data, o plano, o modelo exibido e as condições de cada sessão. Aplicar os mesmos enunciados às duas ferramentas. Publicar uma tabela de acertos por cenário com eventuais lacunas de acesso identificadas.
- [ ] **Mês 2 — Revisão do método.** Conferir as notas automáticas com uma correção manual. Identificar ambiguidades e separar erros conceituais de falhas no formato JSON. Publicar uma nota metodológica com exemplos, decisões de correção e histórico de mudanças.

## Meses 3 e 4 · Avaliar tarefas práticas

- [ ] **Mês 3 — Geração e refatoração de código.** Propor duas tarefas em Python. Na primeira, implementar uma função a partir de uma especificação. Na segunda, simplificar uma função mantendo seu comportamento. Publicar os enunciados, os exemplos de entrada e saída e os testes de aceitação.
- [ ] **Mês 4 — Testes e documentação.** Propor uma tarefa de criação de testes para uma função com falhas conhecidas e outra de documentação de uma função. Publicar critérios que permitam conferir quais falhas os testes detectam e se os exemplos documentados correspondem ao comportamento esperado.

As tarefas práticas terão uma avaliação própria. A escala original de 16 pontos será mantida para que a inclusão de novas tarefas não altere os totais das rodadas anteriores.

## Meses 5 e 6 · Repetir e compartilhar

- [ ] **Mês 5 — Nova rodada.** Reaplicar os quatro enunciados originais em sessões independentes, preservando o protocolo e registrando os modelos disponíveis. Publicar uma tabela por rodada, ferramenta e cenário. Identificar alterações de versão e outras diferenças nas condições de coleta.
- [ ] **Mês 6 — Relatório e reprodução.** Publicar os resultados disponíveis, as limitações e um guia para repetir o estudo. Incluir exemplos de divergências entre ferramentas, caso existam, e uma lista de melhorias para o painel. Revisar o material para remover dados pessoais e informações privadas antes da publicação.

## Como comparar as rodadas

| Situação | Tratamento previsto |
| --- | --- |
| Ferramenta ou modelo indisponível | Registrar a ausência e deixar a rodada incompleta. |
| Enunciado ou gabarito revisado | Guardar a versão anterior e identificar a nova. Comparar diretamente apenas itens equivalentes. |
| Modelo escolhido automaticamente | Registrar a indicação exibida e a incerteza sobre a versão. |
| Pontuação diferente entre rodadas | Relatar a variação observada e possíveis explicações. Uma diferença isolada não demonstra que uma atualização causou a mudança. |

Sugestões de novos cenários podem ser enviadas nas [issues](https://github.com/amand3v/ia-em-teste/issues).
