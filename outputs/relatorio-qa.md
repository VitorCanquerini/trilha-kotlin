# Relatório de QA — trilha Kotlin

## Escopo e resultado

Revisão local das 44 missões e das cinco fases, com atenção à ordem e aos bloqueios da navegação. Os testes de interface com respostas de exemplo usaram o servidor isolado na porta 8774, com armazenamento separado do percurso pessoal.

## Problemas corrigidos

- A barra lateral tinha altura fixa e não rolava, deixando missões posteriores fora da área acessível. Agora a barra possui rolagem própria e acompanha a missão selecionada.
- Em telas menores, a navegação das missões ficava oculta. Foi adicionado um botão para abrir e fechar o menu, inclusive com Escape.
- A terceira missão aparecia como “Validar tentativas”, embora o desafio tratasse de parcelas. O título foi corrigido.
- A missão selecionada agora é identificada para tecnologias assistivas, com número e estado das missões.

## Verificações realizadas

- As 44 entradas da barra foram acessadas individualmente em uma simulação com todas as missões liberadas. Título, ordem, número e seleção correspondiam à bancada.
- Os limites entre as fases foram verificados com 3, 4, 7, 8, 19, 20, 31, 32, 43 e 44 missões concluídas. A próxima missão e o cenário correspondiam ao progresso.
- Foram testados o menu móvel em 390 × 844, seleção de uma missão anterior, fechamento pelo teclado e visibilidade da missão selecionada.
- Com o Kotlin Playground real, uma solução incorreta manteve a missão seguinte bloqueada. Uma solução correta posterior desbloqueou a próxima e aplicou a recompensa da segunda tentativa. Também foram conferidos resultados booleanos e numéricos, incluindo saída negativa.
- Em outra missão, foram testados erro de compilação, aprovação após correção, prêmio de terceira tentativa e repetição sem novo pagamento. O progresso, saldo e código foram conferidos após recarregar.
- Os controles de expandir o editor, recolher com Escape e restaurar o código inicial foram testados no ambiente isolado.
- Os 30 arquivos de imagem responderam no servidor principal. A simulação visual das cinco fases e o retorno ao percurso foram verificados.
- Os casos das 44 missões foram compilados e executados localmente com implementações de referência. As verificações de economia, ordem, bloqueios e persistência também passaram.

## Limites

Os casos das 44 missões foram executados localmente, mas cada missão não foi enviada individualmente ao serviço externo do Kotlin Playground. Os fluxos reais de execução foram verificados em missões booleanas e numéricas representativas. A disponibilidade futura do compilador externo depende da conexão e do serviço. Os cenários usam imagens fixas; nos três últimos locais, a imagem muda a cada três missões.

Para repetir as verificações locais de ordem e economia, execute `node work/check-journey.cjs` e `node work/check-game.cjs` na pasta do projeto.
