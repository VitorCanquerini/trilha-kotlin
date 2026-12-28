// Desafios originais de lógica para as fases 04 e 05.
const novasMissoes = [
  {
    "id": "ipe_indice",
    "title": "Primeira transação",
    "concept": "Busca linear",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Primeira transação",
    "description": "Implemente primeiraTransacao. Retorne o índice da primeira ocorrência exata de alvo em ids, ou -1 se não existir.",
    "lesson": "<p>Uma lista tem índices de 0 até size - 1. Um laço com índices permite examinar um elemento por vez; uma lista vazia não possui índice válido.</p><pre class=\"code-sample\">val nomes = listOf(\"Ana\", \"Bia\")\nfor (i in nomes.indices) {\n    println(nomes[i])\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun primeiraTransacao(ids: List<String>, alvo: String): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "primeiraTransacao(listOf(\"A\", \"B\", \"A\"), \"A\")",
        "0"
      ],
      [
        "primeiraTransacao(listOf(\"A\", \"B\"), \"B\")",
        "1"
      ],
      [
        "primeiraTransacao(emptyList(), \"A\")",
        "-1"
      ],
      [
        "primeiraTransacao(listOf(\"A\"), \"Z\")",
        "-1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "primeiraTransacao(listOf(\"A\", \"B\", \"A\"), \"A\")"
      ],
      [
        "SAÍDA",
        "0"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1
  },
  {
    "id": "ipe_ultima",
    "title": "Última ocorrência",
    "concept": "Busca e atualização",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Última ocorrência",
    "description": "Implemente ultimaTransacao. Retorne o índice da última ocorrência exata de alvo, ou -1 se não existir.",
    "lesson": "<p>Ao percorrer uma sequência, uma variável pode guardar a posição encontrada até o momento. Antes de percorrer, escolha um valor que represente ausência.</p><pre class=\"code-sample\">var ultimoIndice = -1\nfor (i in listOf(\"a\", \"b\").indices) {\n    if (i == 0) ultimoIndice = i\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun ultimaTransacao(ids: List<String>, alvo: String): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "ultimaTransacao(listOf(\"A\", \"B\", \"A\"), \"A\")",
        "2"
      ],
      [
        "ultimaTransacao(listOf(\"B\", \"A\"), \"A\")",
        "1"
      ],
      [
        "ultimaTransacao(emptyList(), \"A\")",
        "-1"
      ],
      [
        "ultimaTransacao(listOf(\"A\"), \"B\")",
        "-1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "ultimaTransacao(listOf(\"A\", \"B\", \"A\"), \"A\")"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.1
  },
  {
    "id": "ipe_contar",
    "title": "Contar status",
    "concept": "Contadores",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Contar status",
    "description": "Implemente contarStatus. Conte quantos elementos são exatamente iguais a alvo. A comparação diferencia maiúsculas de minúsculas.",
    "lesson": "<p>Um contador começa com um valor inicial e pode ser incrementado durante o percurso quando uma condição é satisfeita.</p><pre class=\"code-sample\">var total = 0\nfor (n in listOf(2, 5, 8)) {\n    if (n &gt; 4) total++\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun contarStatus(status: List<String>, alvo: String): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "contarStatus(listOf(\"OK\", \"ERRO\", \"OK\"), \"OK\")",
        "2"
      ],
      [
        "contarStatus(emptyList(), \"OK\")",
        "0"
      ],
      [
        "contarStatus(listOf(\"ok\"), \"OK\")",
        "0"
      ],
      [
        "contarStatus(listOf(\"X\"), \"OK\")",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "contarStatus(listOf(\"OK\", \"ERRO\", \"OK\"), \"OK\")"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.4
  },
  {
    "id": "ipe_maior",
    "title": "Maior valor",
    "concept": "Máximo em uma passagem",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Maior valor",
    "description": "Implemente maiorValor. Retorne o maior valor da lista. Se a lista estiver vazia, retorne -1. Valores podem ser negativos; -1 também pode ser um resultado válido.",
    "lesson": "<p>Uma variável pode guardar um candidato enquanto você examina os demais elementos. Valores negativos exigem cuidado com a escolha do valor inicial.</p><pre class=\"code-sample\">val temperaturas = listOf(-8, -3)\nval primeira = temperaturas.firstOrNull()</pre><p>Verifique a lista vazia antes de acessar uma posição. Escolha como comparar os valores para esta missão.</p>",
    "starter": "fun maiorValor(valores: List<Int>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorValor(listOf(4, 9, 2))",
        "9"
      ],
      [
        "maiorValor(listOf(-9, -3, -7))",
        "-3"
      ],
      [
        "maiorValor(emptyList())",
        "-1"
      ],
      [
        "maiorValor(listOf(5))",
        "5"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorValor(listOf(4, 9, 2))"
      ],
      [
        "SAÍDA",
        "9"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1
  },
  {
    "id": "ipe_acima",
    "title": "Transações acima do limite",
    "concept": "Contagem condicional",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Transações acima do limite",
    "description": "Implemente contarAcima. Conte quantos valores são estritamente maiores que limite. Igual ao limite não conta.",
    "lesson": "<p>Compare cada elemento com o limite e atualize um contador. Considere o caso de não haver elementos.</p><pre class=\"code-sample\">var encontrados = 0\nfor (idade in listOf(17, 18, 22)) {\n    if (idade &gt;= 18) encontrados++\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun contarAcima(valores: List<Int>, limite: Int): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "contarAcima(listOf(10, 20, 21), 20)",
        "1"
      ],
      [
        "contarAcima(emptyList(), 0)",
        "0"
      ],
      [
        "contarAcima(listOf(-3, -1, 0), -2)",
        "2"
      ],
      [
        "contarAcima(listOf(2, 2), 2)",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "contarAcima(listOf(10, 20, 21), 20)"
      ],
      [
        "SAÍDA",
        "1"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.1
  },
  {
    "id": "ipe_soma",
    "title": "Soma de valores válidos",
    "concept": "Acumuladores",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Soma de valores válidos",
    "description": "Implemente somarPositivos. Retorne a soma dos valores estritamente positivos. Ignore zero e valores negativos. Para lista vazia, retorne 0. Os testes usam somas dentro do intervalo de Int.",
    "lesson": "<p>Um acumulador conserva um resultado parcial a cada iteração. Escolha o valor inicial apropriado para a operação.</p><pre class=\"code-sample\">var letras = 0\nfor (palavra in listOf(\"oi\", \"sol\")) {\n    letras += palavra.length\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun somarPositivos(valores: List<Int>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "somarPositivos(listOf(-5, 3, 0, 7))",
        "10"
      ],
      [
        "somarPositivos(emptyList())",
        "0"
      ],
      [
        "somarPositivos(listOf(-1, 0))",
        "0"
      ],
      [
        "somarPositivos(listOf(4))",
        "4"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "somarPositivos(listOf(-5, 3, 0, 7))"
      ],
      [
        "SAÍDA",
        "10"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.4
  },
  {
    "id": "ipe_duplicado",
    "title": "Primeiro identificador repetido",
    "concept": "Conjuntos",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Primeiro identificador repetido",
    "description": "Implemente indiceRepetido. Retorne o índice da primeira posição cujo identificador já apareceu antes. Retorne -1 se não houver repetição. A comparação é exata.",
    "lesson": "<p>Um MutableSet permite registrar elementos vistos. A operação add retorna false quando o elemento já estava presente.</p><pre class=\"code-sample\">val vistos = mutableSetOf&lt;String&gt;()\nval primeiro = vistos.add(\"azul\")\nval repetido = vistos.add(\"azul\")</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun indiceRepetido(ids: List<String>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "indiceRepetido(listOf(\"A\", \"B\", \"A\", \"B\"))",
        "2"
      ],
      [
        "indiceRepetido(listOf(\"X\", \"X\"))",
        "1"
      ],
      [
        "indiceRepetido(listOf(\"A\", \"a\"))",
        "-1"
      ],
      [
        "indiceRepetido(emptyList())",
        "-1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "indiceRepetido(listOf(\"A\", \"B\", \"A\", \"B\"))"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1
  },
  {
    "id": "ipe_frequencia",
    "title": "Maior frequência",
    "concept": "Mapas e contagem",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Maior frequência",
    "description": "Implemente maiorFrequencia. Retorne o maior número de ocorrências de um mesmo identificador. Para lista vazia, retorne 0. A comparação é exata.",
    "lesson": "<p>Um mapa associa uma chave a um valor. getOrDefault fornece um valor padrão quando a chave ainda não existe.</p><pre class=\"code-sample\">val contagem = mutableMapOf&lt;String, Int&gt;()\nval chave = \"canal\"\ncontagem[chave] = contagem.getOrDefault(chave, 0) + 1</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun maiorFrequencia(ids: List<String>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorFrequencia(listOf(\"A\", \"B\", \"A\", \"B\", \"A\"))",
        "3"
      ],
      [
        "maiorFrequencia(emptyList())",
        "0"
      ],
      [
        "maiorFrequencia(listOf(\"X\"))",
        "1"
      ],
      [
        "maiorFrequencia(listOf(\"A\", \"a\"))",
        "1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorFrequencia(listOf(\"A\", \"B\", \"A\", \"B\", \"A\"))"
      ],
      [
        "SAÍDA",
        "3"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.1
  },
  {
    "id": "ipe_consecutivos",
    "title": "Pagamentos consecutivos",
    "concept": "Sequências consecutivas",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Pagamentos consecutivos",
    "description": "Implemente maiorSequencia. Retorne o comprimento da maior sequência consecutiva de elementos exatamente iguais a PAGO. Retorne 0 se não houver PAGO.",
    "lesson": "<p>Elementos consecutivos ocupam posições vizinhas. Uma variável pode guardar o estado atual durante um laço e ser reiniciada quando uma condição deixa de valer.</p><pre class=\"code-sample\">var atual = 0\nfor (dia in listOf(\"S\", \"N\", \"S\")) {\n    if (dia == \"S\") atual++ else atual = 0\n    println(atual)\n}</pre><p>Pense em como preservar o melhor resultado observado, inclusive quando a lista estiver vazia.</p>",
    "starter": "fun maiorSequencia(status: List<String>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorSequencia(listOf(\"PAGO\", \"PAGO\", \"X\", \"PAGO\"))",
        "2"
      ],
      [
        "maiorSequencia(emptyList())",
        "0"
      ],
      [
        "maiorSequencia(listOf(\"X\", \"pago\"))",
        "0"
      ],
      [
        "maiorSequencia(listOf(\"PAGO\", \"PAGO\", \"PAGO\"))",
        "3"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorSequencia(listOf(\"PAGO\", \"PAGO\", \"X\", \"PAGO\"))"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.4
  },
  {
    "id": "ipe_ordem",
    "title": "Valores ordenados",
    "concept": "Comparação de vizinhos",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Valores ordenados",
    "description": "Implemente estaOrdenado. Retorne true se os valores estiverem em ordem não decrescente. Valores iguais são permitidos. Listas vazias e de um elemento estão ordenadas.",
    "lesson": "<p>Para comparar vizinhos, percorra a partir do segundo índice. Antes de acessar i - 1, verifique se ele existe.</p><pre class=\"code-sample\">val numeros = listOf(2, 2, 5)\nfor (i in 1 until numeros.size) {\n    println(numeros[i - 1] &lt;= numeros[i])\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun estaOrdenado(valores: List<Int>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "estaOrdenado(listOf(1, 1, 3))",
        "true"
      ],
      [
        "estaOrdenado(listOf(3, 2))",
        "false"
      ],
      [
        "estaOrdenado(emptyList())",
        "true"
      ],
      [
        "estaOrdenado(listOf(-1))",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "estaOrdenado(listOf(1, 1, 3))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1
  },
  {
    "id": "ipe_pares",
    "title": "Par de valores",
    "concept": "Busca de pares",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Par de valores",
    "description": "Implemente existePar. Retorne true se houver dois elementos em posições diferentes cuja soma seja alvo. A mesma quantia pode aparecer duas vezes. Os valores e somas dos testes cabem em Int.",
    "lesson": "<p>Dois índices permitem comparar posições diferentes. Um conjunto de valores vistos pode ser outra estratégia. Trate elementos repetidos e listas pequenas.</p><pre class=\"code-sample\">val letras = listOf(\"a\", \"b\", \"c\")\nfor (i in letras.indices) {\n    for (j in i + 1 until letras.size) {\n        println(letras[i] + letras[j])\n    }\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun existePar(valores: List<Int>, alvo: Int): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "existePar(listOf(2, 7, 11), 9)",
        "true"
      ],
      [
        "existePar(listOf(3), 6)",
        "false"
      ],
      [
        "existePar(listOf(3, 3), 6)",
        "true"
      ],
      [
        "existePar(listOf(-2, 5), 3)",
        "true"
      ],
      [
        "existePar(emptyList(), 0)",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "existePar(listOf(2, 7, 11), 9)"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 1.1
  },
  {
    "id": "ipe_integrador",
    "title": "Entrega: auditoria de lote",
    "concept": "Integração de regras",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Entrega: auditoria de lote",
    "description": "Implemente loteAuditavel. Retorne true se as duas listas não estiverem vazias, tiverem o mesmo tamanho, ids não tiver duplicatas exatas e todos os valores forem positivos.",
    "lesson": "<p>Combine tamanho, presença de duplicatas e validação de elementos. Cada regra deve ser verificada inclusive para entradas vazias.</p><pre class=\"code-sample\">val tamanhosIguais = listOf(1, 2).size == listOf(\"A\", \"B\").size</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun loteAuditavel(ids: List<String>, valores: List<Int>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "loteAuditavel(listOf(\"A\", \"B\"), listOf(1, 2))",
        "true"
      ],
      [
        "loteAuditavel(emptyList(), emptyList())",
        "false"
      ],
      [
        "loteAuditavel(listOf(\"A\", \"A\"), listOf(1, 2))",
        "false"
      ],
      [
        "loteAuditavel(listOf(\"A\"), listOf(0))",
        "false"
      ],
      [
        "loteAuditavel(listOf(\"A\"), listOf(1, 2))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "loteAuditavel(listOf(\"A\", \"B\"), listOf(1, 2))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 4,
    "multiplier": 2
  },
  {
    "id": "orbita_busca",
    "title": "Buscar preço ordenado",
    "concept": "Busca binária",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Buscar preço ordenado",
    "description": "Implemente indicePreco. A lista está em ordem crescente e não contém duplicatas. Retorne o índice de alvo, ou -1 se ele não existir.",
    "lesson": "<p>Em uma lista ordenada é possível eliminar metade do intervalo a cada comparação. Garanta que os limites avancem e que o intervalo vazio termine a busca.</p><pre class=\"code-sample\">var esquerda = 0\nvar direita = 9\nval meio = esquerda + (direita - esquerda) / 2</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun indicePreco(precos: List<Int>, alvo: Int): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "indicePreco(listOf(2, 5, 9, 20), 9)",
        "2"
      ],
      [
        "indicePreco(listOf(2, 5, 9), 1)",
        "-1"
      ],
      [
        "indicePreco(emptyList(), 3)",
        "-1"
      ],
      [
        "indicePreco(listOf(4), 4)",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "indicePreco(listOf(2, 5, 9, 20), 9)"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1
  },
  {
    "id": "orbita_primeiro",
    "title": "Primeiro limite atingido",
    "concept": "Limite inferior",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Primeiro limite atingido",
    "description": "Implemente primeiroMaiorOuIgual. A lista está em ordem não decrescente. Retorne o primeiro índice cujo valor seja maior ou igual a alvo, ou -1 se nenhum existir.",
    "lesson": "<p>Quando há valores repetidos, encontrar uma correspondência não garante que ela seja a primeira. A ordenação permite reduzir o intervalo mantendo um candidato.</p><pre class=\"code-sample\">val lista = listOf(2, 4, 4, 8)\nval inicio = 0\nval fim = lista.lastIndex</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun primeiroMaiorOuIgual(valores: List<Int>, alvo: Int): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "primeiroMaiorOuIgual(listOf(1, 3, 3, 8), 3)",
        "1"
      ],
      [
        "primeiroMaiorOuIgual(listOf(1, 3, 8), 4)",
        "2"
      ],
      [
        "primeiroMaiorOuIgual(emptyList(), 4)",
        "-1"
      ],
      [
        "primeiroMaiorOuIgual(listOf(1, 2), 3)",
        "-1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "primeiroMaiorOuIgual(listOf(1, 3, 3, 8), 3)"
      ],
      [
        "SAÍDA",
        "1"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.1
  },
  {
    "id": "orbita_intersecao",
    "title": "Contas em comum",
    "concept": "Conjuntos",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Contas em comum",
    "description": "Implemente contarComuns. Retorne a quantidade de identificadores distintos presentes nas duas listas. Comparação exata; repetições não aumentam o resultado.",
    "lesson": "<p>Conjuntos guardam elementos únicos e permitem verificar pertencimento. Decida como evitar contar uma mesma chave mais de uma vez.</p><pre class=\"code-sample\">val coresA = setOf(\"azul\", \"verde\")\nval coresB = setOf(\"verde\", \"rosa\")\nval compartilhadas = coresA intersect coresB</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun contarComuns(a: List<String>, b: List<String>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "contarComuns(listOf(\"A\", \"A\", \"B\"), listOf(\"A\", \"B\", \"B\"))",
        "2"
      ],
      [
        "contarComuns(emptyList(), listOf(\"A\"))",
        "0"
      ],
      [
        "contarComuns(listOf(\"A\"), listOf(\"a\"))",
        "0"
      ],
      [
        "contarComuns(listOf(\"A\"), listOf(\"A\"))",
        "1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "contarComuns(listOf(\"A\", \"A\", \"B\"), listOf(\"A\", \"B\", \"B\"))"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.4
  },
  {
    "id": "orbita_pares",
    "title": "Par ordenado",
    "concept": "Dois ponteiros",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Par ordenado",
    "description": "Implemente parOrdenado. A lista está em ordem não decrescente. Retorne true se dois elementos em posições diferentes somarem alvo. Somas cabem em Int.",
    "lesson": "<p>Com dados ordenados, dois ponteiros nas extremidades podem se aproximar conforme a soma seja menor ou maior que o alvo. Eles devem apontar para posições diferentes.</p><pre class=\"code-sample\">val posicoes = listOf(1, 3, 5)\nvar esquerda = 0\nvar direita = posicoes.lastIndex</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun parOrdenado(valores: List<Int>, alvo: Int): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "parOrdenado(listOf(1, 2, 4, 8), 10)",
        "true"
      ],
      [
        "parOrdenado(listOf(3), 6)",
        "false"
      ],
      [
        "parOrdenado(listOf(3, 3), 6)",
        "true"
      ],
      [
        "parOrdenado(listOf(-3, 1, 5), 2)",
        "true"
      ],
      [
        "parOrdenado(emptyList(), 0)",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "parOrdenado(listOf(1, 2, 4, 8), 10)"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1
  },
  {
    "id": "orbita_janela",
    "title": "Melhor janela de vendas",
    "concept": "Janela deslizante",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Melhor janela de vendas",
    "description": "Implemente maiorJanela. Retorne a maior soma de k elementos consecutivos. Se k for menor que 1 ou maior que o tamanho da lista, retorne 0. Valores e somas cabem em Int.",
    "lesson": "<p>Uma janela de tamanho fixo pode manter uma soma parcial. Ao avançar, remova o elemento que saiu e adicione o que entrou. Inicialize usando uma janela válida, inclusive com valores negativos.</p><pre class=\"code-sample\">val numeros = listOf(1, 2, 3)\nval tamanho = 2\nval primeira = numeros.take(tamanho).sum()</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun maiorJanela(valores: List<Int>, k: Int): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorJanela(listOf(2, 1, 5, 1, 3), 2)",
        "6"
      ],
      [
        "maiorJanela(listOf(-5, -2, -3), 2)",
        "-5"
      ],
      [
        "maiorJanela(listOf(1), 0)",
        "0"
      ],
      [
        "maiorJanela(emptyList(), 1)",
        "0"
      ],
      [
        "maiorJanela(listOf(4, 2), 2)",
        "6"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorJanela(listOf(2, 1, 5, 1, 3), 2)"
      ],
      [
        "SAÍDA",
        "6"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.1
  },
  {
    "id": "orbita_dias",
    "title": "Dias de alta",
    "concept": "Vizinhos e contagem",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Dias de alta",
    "description": "Implemente diasDeAlta. Conte quantas posições, a partir da segunda, têm valor estritamente maior que o valor imediatamente anterior.",
    "lesson": "<p>Compare valores vizinhos usando índices. Listas com menos de dois elementos não têm pares de dias para comparar.</p><pre class=\"code-sample\">val valores = listOf(2, 4, 3)\nfor (i in 1 until valores.size) {\n    println(valores[i] &gt; valores[i - 1])\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun diasDeAlta(valores: List<Int>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "diasDeAlta(listOf(2, 5, 4, 7))",
        "2"
      ],
      [
        "diasDeAlta(listOf(1, 1, 1))",
        "0"
      ],
      [
        "diasDeAlta(emptyList())",
        "0"
      ],
      [
        "diasDeAlta(listOf(4))",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "diasDeAlta(listOf(2, 5, 4, 7))"
      ],
      [
        "SAÍDA",
        "2"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.4
  },
  {
    "id": "orbita_unicos",
    "title": "Primeiro cliente único",
    "concept": "Frequência e ordem",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Primeiro cliente único",
    "description": "Implemente indiceUnico. Retorne o índice do primeiro identificador que ocorre exatamente uma vez na lista, ou -1 se não existir. A comparação é exata.",
    "lesson": "<p>Uma passagem pode construir frequências e outra pode preservar a ordem original ao procurar o primeiro elemento que atende à regra.</p><pre class=\"code-sample\">val frequencias = mutableMapOf&lt;String, Int&gt;()\nfor (item in listOf(\"x\", \"y\", \"x\")) {\n    frequencias[item] = frequencias.getOrDefault(item, 0) + 1\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun indiceUnico(ids: List<String>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "indiceUnico(listOf(\"A\", \"B\", \"A\", \"C\"))",
        "1"
      ],
      [
        "indiceUnico(listOf(\"A\", \"A\"))",
        "-1"
      ],
      [
        "indiceUnico(emptyList())",
        "-1"
      ],
      [
        "indiceUnico(listOf(\"a\", \"A\"))",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "indiceUnico(listOf(\"A\", \"B\", \"A\", \"C\"))"
      ],
      [
        "SAÍDA",
        "1"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1
  },
  {
    "id": "orbita_sequencia",
    "title": "Sequência estável",
    "concept": "Sequência não decrescente",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Sequência estável",
    "description": "Implemente maiorTrechoEstavel. Retorne o tamanho do maior trecho contíguo em ordem não decrescente. A lista vazia resulta em 0.",
    "lesson": "<p>Uma sequência contígua ocupa posições consecutivas. Quando a ordem falha, comece uma nova sequência a partir do elemento atual.</p><pre class=\"code-sample\">val itens = listOf(2, 3, 1)\nfor (i in 1 until itens.size) {\n    println(itens[i] &gt;= itens[i - 1])\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun maiorTrechoEstavel(valores: List<Int>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorTrechoEstavel(listOf(1, 2, 2, 1, 3))",
        "3"
      ],
      [
        "maiorTrechoEstavel(emptyList())",
        "0"
      ],
      [
        "maiorTrechoEstavel(listOf(5))",
        "1"
      ],
      [
        "maiorTrechoEstavel(listOf(3, 2, 1))",
        "1"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorTrechoEstavel(listOf(1, 2, 2, 1, 3))"
      ],
      [
        "SAÍDA",
        "3"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.1
  },
  {
    "id": "orbita_saldo",
    "title": "Saldo após operações",
    "concept": "Acumulador e limite",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Saldo após operações",
    "description": "Implemente saldoNaoNegativo. Some os movimentos na ordem informada e retorne true somente se o saldo inicial e todos os saldos parciais forem maiores ou iguais a zero. Valores e somas cabem em Int.",
    "lesson": "<p>O estado de um processo pode mudar a cada elemento. Verifique também o estado inicial e pense em uma saída antecipada se uma regra for quebrada.</p><pre class=\"code-sample\">var quantidade = 2\nfor (mudanca in listOf(-1, 3)) {\n    quantidade += mudanca\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun saldoNaoNegativo(inicial: Int, movimentos: List<Int>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "saldoNaoNegativo(5, listOf(-3, 1))",
        "true"
      ],
      [
        "saldoNaoNegativo(5, listOf(-6, 10))",
        "false"
      ],
      [
        "saldoNaoNegativo(-1, emptyList())",
        "false"
      ],
      [
        "saldoNaoNegativo(0, listOf(0))",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "saldoNaoNegativo(5, listOf(-3, 1))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.4
  },
  {
    "id": "orbita_prefixo",
    "title": "Maior prefixo de entradas",
    "concept": "Soma acumulada",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Maior prefixo de entradas",
    "description": "Implemente maiorPrefixo. Retorne a maior soma de um prefixo não vazio, começando pelo primeiro elemento. Para lista vazia, retorne 0. Valores e somas cabem em Int.",
    "lesson": "<p>Prefixo é uma sequência que começa no primeiro elemento. Acumule cada prefixo e mantenha o maior deles; não ignore listas que contêm apenas negativos.</p><pre class=\"code-sample\">var soma = 0\nfor (n in listOf(2, -1, 4)) {\n    soma += n\n    println(soma)\n}</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun maiorPrefixo(valores: List<Int>): Int {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "maiorPrefixo(listOf(2, -5, 6))",
        "3"
      ],
      [
        "maiorPrefixo(listOf(-4, -2))",
        "-4"
      ],
      [
        "maiorPrefixo(emptyList())",
        "0"
      ],
      [
        "maiorPrefixo(listOf(0))",
        "0"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "maiorPrefixo(listOf(2, -5, 6))"
      ],
      [
        "SAÍDA",
        "3"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1
  },
  {
    "id": "orbita_validacao",
    "title": "Conciliar identificadores",
    "concept": "Frequências",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Conciliar identificadores",
    "description": "Implemente mesmosItens. Retorne true se as listas contiverem os mesmos identificadores com as mesmas quantidades, independentemente da ordem. Comparação exata; duas listas vazias são equivalentes.",
    "lesson": "<p>Conjuntos ignoram quantidade. Para comparar coleções com repetições, registre a frequência de cada chave e compare os resultados.</p><pre class=\"code-sample\">val letras = listOf(\"a\", \"a\", \"b\")\nval contagem = letras.groupingBy { it }.eachCount()</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun mesmosItens(a: List<String>, b: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "mesmosItens(listOf(\"A\", \"B\", \"A\"), listOf(\"B\", \"A\", \"A\"))",
        "true"
      ],
      [
        "mesmosItens(listOf(\"A\", \"A\"), listOf(\"A\", \"B\"))",
        "false"
      ],
      [
        "mesmosItens(emptyList(), emptyList())",
        "true"
      ],
      [
        "mesmosItens(listOf(\"A\"), listOf(\"a\"))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "mesmosItens(listOf(\"A\", \"B\", \"A\"), listOf(\"B\", \"A\", \"A\"))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 1.1
  },
  {
    "id": "orbita_integrador",
    "title": "Entrega: conferir liquidação",
    "concept": "Integração de listas",
    "lead": "Pratique lógica em Kotlin no contexto de operações da fintech.",
    "challenge": "Entrega: conferir liquidação",
    "description": "Implemente liquidacaoSegura. Retorne true quando ids e valores não forem vazias e tiverem o mesmo tamanho, ids não tiver duplicatas exatas, todos os valores forem positivos, saldo for não negativo e a soma dos valores não ultrapassar saldo. Valores e somas cabem em Int.",
    "lesson": "<p>Organize os requisitos por entrada, respeite os casos de borda e lembre que uma validação completa precisa satisfazer todas as condições.</p><pre class=\"code-sample\">val codigos = listOf(\"a\", \"b\")\nval quantidade = codigos.size</pre><p>O exemplo demonstra o recurso em outro contexto. Implemente a regra da missão e considere os casos de borda.</p>",
    "starter": "fun liquidacaoSegura(ids: List<String>, valores: List<Int>, saldo: Int): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "liquidacaoSegura(listOf(\"A\", \"B\"), listOf(4, 6), 10)",
        "true"
      ],
      [
        "liquidacaoSegura(emptyList(), emptyList(), 0)",
        "false"
      ],
      [
        "liquidacaoSegura(listOf(\"A\", \"A\"), listOf(1, 2), 10)",
        "false"
      ],
      [
        "liquidacaoSegura(listOf(\"A\"), listOf(0), 10)",
        "false"
      ],
      [
        "liquidacaoSegura(listOf(\"A\"), listOf(11), 10)",
        "false"
      ],
      [
        "liquidacaoSegura(listOf(\"A\"), listOf(1, 2), 10)",
        "false"
      ],
      [
        "liquidacaoSegura(listOf(\"A\"), listOf(1), -1)",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "liquidacaoSegura(listOf(\"A\", \"B\"), listOf(4, 6), 10)"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 5,
    "multiplier": 2
  }
];
