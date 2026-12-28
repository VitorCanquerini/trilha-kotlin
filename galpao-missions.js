// Fase 03: desafios originais de lógica aplicados a produtos financeiros.
const galpaoMissions = [
  {
    "id": "galpao_codigo",
    "title": "Código de cliente",
    "concept": "Strings e espaços",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Código de cliente",
    "description": "Implemente codigoValido. Retorne true quando o código, após remover espaços nas extremidades, não estiver vazio. Caso contrário, retorne false.",
    "lesson": "<p>Uma String pode conter espaços nas extremidades. <code>trim()</code> devolve uma nova String, sem alterar a original. <code>isEmpty()</code> verifica se ela está vazia.</p><pre class=\"code-sample\">val canal = \" APP \".trim()\nval semTexto = canal.isEmpty()</pre>",
    "starter": "fun codigoValido(codigo: String): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "codigoValido(\" CLI-9 \")",
        "true"
      ],
      [
        "codigoValido(\"   \")",
        "false"
      ],
      [
        "codigoValido(\"\")",
        "false"
      ],
      [
        "codigoValido(\"A\")",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "codigoValido(\" CLI-9 \")"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1
  },
  {
    "id": "galpao_canal",
    "title": "Canal de cadastro",
    "concept": "Normalização de texto",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Canal de cadastro",
    "description": "Implemente canalAceito. Retorne true quando o canal, após remover espaços nas extremidades e converter para maiúsculas, for APP ou WEB. Caso contrário, retorne false.",
    "lesson": "<p><code>uppercase()</code> devolve uma cópia em maiúsculas. Operações sobre Strings podem ser encadeadas.</p><pre class=\"code-sample\">val moeda = \" brl \".trim().uppercase()</pre>",
    "starter": "fun canalAceito(canal: String): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "canalAceito(\" app \")",
        "true"
      ],
      [
        "canalAceito(\"web\")",
        "true"
      ],
      [
        "canalAceito(\"LOJA\")",
        "false"
      ],
      [
        "canalAceito(\"\")",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "canalAceito(\" app \")"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.1
  },
  {
    "id": "galpao_cadastro",
    "title": "Entrega de cadastro",
    "concept": "Regras combinadas",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Entrega de cadastro",
    "description": "Implemente cadastroPronto. Retorne true quando o código não ficar vazio após trim e o canal normalizado com trim e uppercase for APP ou WEB. Caso contrário, retorne false.",
    "lesson": "<p>Uma função pode combinar regras sobre entradas diferentes. Analise cada contrato e os casos em que uma informação está ausente.</p>",
    "starter": "fun cadastroPronto(codigo: String, canal: String): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "cadastroPronto(\"C1\", \"app\")",
        "true"
      ],
      [
        "cadastroPronto(\" \", \"APP\")",
        "false"
      ],
      [
        "cadastroPronto(\"C1\", \" loja \")",
        "false"
      ],
      [
        "cadastroPronto(\" C1 \", \" web \")",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "cadastroPronto(\"C1\", \"app\")"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.4
  },
  {
    "id": "galpao_pendencia",
    "title": "Pendência na fila",
    "concept": "Consultas em listas",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Pendência na fila",
    "description": "Implemente existePendente. Retorne true quando a lista contiver exatamente o texto PENDENTE. Caso contrário, retorne false.",
    "lesson": "<p>Listas podem ser consultadas usando pertencimento ou percorridas com laços. Uma lista vazia não possui elementos.</p><pre class=\"code-sample\">val canais = listOf(\"APP\", \"WEB\")\nval temWeb = \"WEB\" in canais</pre>",
    "starter": "fun existePendente(status: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "existePendente(listOf(\"PAGO\", \"PENDENTE\"))",
        "true"
      ],
      [
        "existePendente(emptyList())",
        "false"
      ],
      [
        "existePendente(listOf(\"pendente\"))",
        "false"
      ],
      [
        "existePendente(listOf(\"PAGO\"))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "existePendente(listOf(\"PAGO\", \"PENDENTE\"))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1
  },
  {
    "id": "galpao_positivos",
    "title": "Valores do lote",
    "concept": "Validação de coleções",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Valores do lote",
    "description": "Implemente valoresPositivos. Retorne true quando a lista não estiver vazia e todos os valores forem maiores que zero. Caso contrário, retorne false.",
    "lesson": "<p><code>all</code> testa uma condição para todos os elementos e retorna true para uma lista vazia. Combine verificações quando o produto exigir ao menos um elemento.</p><pre class=\"code-sample\">val notas = listOf(7, 8)\nval aprovados = notas.all { it >= 6 }</pre>",
    "starter": "fun valoresPositivos(valores: List<Int>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "valoresPositivos(listOf(1, 20))",
        "true"
      ],
      [
        "valoresPositivos(emptyList())",
        "false"
      ],
      [
        "valoresPositivos(listOf(1, 0))",
        "false"
      ],
      [
        "valoresPositivos(listOf(-2))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "valoresPositivos(listOf(1, 20))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.1
  },
  {
    "id": "galpao_lote",
    "title": "Entrega de pagamentos",
    "concept": "Combinar condições",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Entrega de pagamentos",
    "description": "Implemente pagamentosLiberados. Retorne true quando houver pelo menos um valor, todos os valores forem positivos e a lista de status não contiver BLOQUEADO. As listas são independentes. Caso contrário, retorne false.",
    "lesson": "<p>Uma regra pode envolver listas independentes. Examine o efeito de cada condição, incluindo listas vazias, antes de combiná-las.</p>",
    "starter": "fun pagamentosLiberados(valores: List<Int>, status: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "pagamentosLiberados(listOf(5), emptyList())",
        "true"
      ],
      [
        "pagamentosLiberados(emptyList(), emptyList())",
        "false"
      ],
      [
        "pagamentosLiberados(listOf(1, 0), listOf(\"PAGO\"))",
        "false"
      ],
      [
        "pagamentosLiberados(listOf(5), listOf(\"BLOQUEADO\"))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "pagamentosLiberados(listOf(5), emptyList())"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.4
  },
  {
    "id": "galpao_contas",
    "title": "Contas distintas",
    "concept": "Comparação de textos",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Contas distintas",
    "description": "Implemente contasDiferentes. Retorne true quando as duas contas, após trim, não estiverem vazias e forem diferentes. A comparação diferencia maiúsculas de minúsculas. Caso contrário, retorne false.",
    "lesson": "<p>Use comparações de igualdade em Strings para avaliar conteúdo. <code>trim()</code> produz outra String, preservando o texto original.</p><pre class=\"code-sample\">val primeiro = \" A \".trim()\nval segundo = \"B\"\nval iguais = primeiro == segundo</pre>",
    "starter": "fun contasDiferentes(origem: String, destino: String): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "contasDiferentes(\" A \", \"B\")",
        "true"
      ],
      [
        "contasDiferentes(\"A\", \" A \")",
        "false"
      ],
      [
        "contasDiferentes(\"\", \"B\")",
        "false"
      ],
      [
        "contasDiferentes(\"a\", \"A\")",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "contasDiferentes(\" A \", \"B\")"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1
  },
  {
    "id": "galpao_limite",
    "title": "Limite de transferência",
    "concept": "Comparações e limites",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Limite de transferência",
    "description": "Implemente dentroDoLimite. Retorne true quando valor for maior que zero, limite for maior que zero e valor não ultrapassar limite. Caso contrário, retorne false.",
    "lesson": "<p>Comparações retornam Boolean. Para limites inclusivos, observe a diferença entre <code>&lt;</code> e <code>&lt;=</code>.</p>",
    "starter": "fun dentroDoLimite(valor: Int, limite: Int): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "dentroDoLimite(100, 100)",
        "true"
      ],
      [
        "dentroDoLimite(101, 100)",
        "false"
      ],
      [
        "dentroDoLimite(0, 100)",
        "false"
      ],
      [
        "dentroDoLimite(1, 0)",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "dentroDoLimite(100, 100)"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.1
  },
  {
    "id": "galpao_transferencia",
    "title": "Entrega de transferências",
    "concept": "Composição de regras",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Entrega de transferências",
    "description": "Implemente transferenciaValida. Retorne true quando as contas após trim não estiverem vazias, forem diferentes com comparação sensível a maiúsculas e o valor for positivo e não ultrapassar um limite positivo. Caso contrário, retorne false.",
    "lesson": "<p>Reúna verificações de texto e valores. Considere os limites e teste cada requisito isoladamente.</p>",
    "starter": "fun transferenciaValida(origem: String, destino: String, valor: Int, limite: Int): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "transferenciaValida(\"A\", \"B\", 10, 10)",
        "true"
      ],
      [
        "transferenciaValida(\"A\", \" A \", 10, 20)",
        "false"
      ],
      [
        "transferenciaValida(\" \", \"B\", 10, 20)",
        "false"
      ],
      [
        "transferenciaValida(\"A\", \"B\", 21, 20)",
        "false"
      ],
      [
        "transferenciaValida(\"A\", \"B\", 0, 20)",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "transferenciaValida(\"A\", \"B\", 10, 10)"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.4
  },
  {
    "id": "galpao_duplicatas",
    "title": "Identificadores duplicados",
    "concept": "Conjuntos e tamanho",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Identificadores duplicados",
    "description": "Implemente temDuplicado. Retorne true quando algum identificador aparecer mais de uma vez. A comparação é exata e sensível a maiúsculas. Caso contrário, retorne false.",
    "lesson": "<p>Um <code>Set</code> contém elementos únicos. A conversão <code>toSet()</code> e a propriedade <code>size</code> permitem observar diferenças entre coleções.</p><pre class=\"code-sample\">val cores = listOf(\"azul\", \"azul\", \"verde\")\nval unicas = cores.toSet()</pre>",
    "starter": "fun temDuplicado(ids: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "temDuplicado(listOf(\"A\", \"B\", \"A\"))",
        "true"
      ],
      [
        "temDuplicado(emptyList())",
        "false"
      ],
      [
        "temDuplicado(listOf(\"A\", \"a\"))",
        "false"
      ],
      [
        "temDuplicado(listOf(\"A\"))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "temDuplicado(listOf(\"A\", \"B\", \"A\"))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1
  },
  {
    "id": "galpao_operacoes",
    "title": "Operações aceitas",
    "concept": "Validação de lista",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Operações aceitas",
    "description": "Implemente operacoesPermitidas. Retorne true quando a lista não estiver vazia e todos os tipos forem exatamente PIX ou TED. Caso contrário, retorne false.",
    "lesson": "<p>Para expressar alternativas, combine comparações com <code>||</code>. Você pode usar esse resultado dentro de uma consulta ou laço.</p>",
    "starter": "fun operacoesPermitidas(tipos: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "operacoesPermitidas(listOf(\"PIX\", \"TED\"))",
        "true"
      ],
      [
        "operacoesPermitidas(emptyList())",
        "false"
      ],
      [
        "operacoesPermitidas(listOf(\"PIX\", \"BOLETO\"))",
        "false"
      ],
      [
        "operacoesPermitidas(listOf(\"pix\"))",
        "false"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "operacoesPermitidas(listOf(\"PIX\", \"TED\"))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 1.1
  },
  {
    "id": "galpao_lancamento",
    "title": "Entrega final: lançar o aplicativo",
    "concept": "Desafio integrador",
    "lead": "Aplique lógica Kotlin para evoluir o produto da fintech.",
    "challenge": "Entrega final: lançar o aplicativo",
    "description": "Implemente lancamentoPronto. Retorne true quando ids não estiver vazia nem contiver duplicatas exatas, e tipos não estiver vazia e contiver apenas PIX ou TED. As listas são independentes. Caso contrário, retorne false.",
    "lesson": "<p>Combine os conceitos trabalhados nesta fase. Trate listas vazias, elementos repetidos e alternativas permitidas. As listas não precisam ter o mesmo tamanho.</p>",
    "starter": "fun lancamentoPronto(ids: List<String>, tipos: List<String>): Boolean {\n    TODO(\"Implemente a regra\")\n}",
    "tests": [
      [
        "lancamentoPronto(listOf(\"A\", \"B\"), listOf(\"PIX\"))",
        "true"
      ],
      [
        "lancamentoPronto(emptyList(), listOf(\"PIX\"))",
        "false"
      ],
      [
        "lancamentoPronto(listOf(\"A\", \"A\"), listOf(\"PIX\"))",
        "false"
      ],
      [
        "lancamentoPronto(listOf(\"A\"), emptyList())",
        "false"
      ],
      [
        "lancamentoPronto(listOf(\"A\"), listOf(\"TED\", \"BOLETO\"))",
        "false"
      ],
      [
        "lancamentoPronto(listOf(\"A\", \"a\"), listOf(\"TED\"))",
        "true"
      ]
    ],
    "examples": [
      [
        "ENTRADA",
        "lancamentoPronto(listOf(\"A\", \"B\"), listOf(\"PIX\"))"
      ],
      [
        "SAÍDA",
        "true"
      ]
    ],
    "phaseLevel": 3,
    "multiplier": 2
  }
];
