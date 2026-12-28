# Economia e persistência

As informações de créditos e prêmios estão temporariamente ocultas na interface. Este documento registra o comportamento interno mantido para preservar os dados existentes. Para a jornada e os cenários, consulte o [README](../README.md) e [Evolução dos espaços](garagem.md).

## Tentativas

Ao clicar em **Executar e validar**, a tentativa é registrada antes da execução. Não há execução gratuita separada e uma execução pendente impede outra.

Erros de compilação e respostas incorretas contam como tentativa. Falhas identificadas de infraestrutura devolvem a tentativa. Se o serviço não confirmar o resultado em 60 segundos, a tentativa é devolvida e o editor é reinicializado. Se a página for recarregada enquanto uma execução está pendente, a tentativa permanece registrada porque seu resultado não é conhecido.

## Recompensas

Cada missão paga uma única vez, na primeira aprovação. O valor depende do máximo configurado para a missão e da tentativa em que ocorreu a aprovação.

| Tentativa da primeira aprovação | Percentual |
| --- | ---: |
| Primeira | 100% |
| Segunda | 80% |
| Terceira em diante | 65% |

O máximo é calculado como `100 × fator da fase × multiplicador da missão` e arredondado para um inteiro. Os fatores das fases 01 a 05 são 1, 1,5, 2, 3 e 4. O multiplicador é configurado em cada missão. Na primeira fase, os máximos são 100, 120, 160 e 240 créditos.

Repetir uma missão já aprovada não gera novo pagamento. Créditos são fictícios e não alteram a avaliação do código.

## Dados locais

O estado do jogo é salvo na chave `trilha-fintech-game-v2` do armazenamento local. Ela contém conclusões, tentativas, recompensas, saldo e dados de compras e modelos anteriores. Os códigos ficam na chave `trilha-kotlin-codigo-v1`.

Na migração do progresso anterior, missões já concluídas foram preservadas sem pagamento retroativo porque o histórico de tentativas não estava disponível. Não há sincronização entre navegadores nem conta remota.

## Coleção e simulação

A interface de personalização está temporariamente retirada. O catálogo e os dados de compras anteriores permanecem no código e no armazenamento, mas não é possível comprar ou selecionar itens pela interface atual.

**Testar percurso** cria um estado temporário com 1.500 créditos fictícios e missões simuladas. Ele não grava no progresso, no saldo ou no código real e é descartado ao sair do teste ou recarregar. O saldo não é exibido na interface. A execução de código é desabilitada durante a simulação.

## Verificação

As regras podem ser verificadas com `node work/check-game.cjs` e `node work/check-journey.cjs`. Para a cobertura de interface e as limitações dos testes, consulte o [relatório de QA](relatorio-qa.md).
