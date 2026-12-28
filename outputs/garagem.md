# Evolução dos espaços

A jornada visual começa na garagem e segue para a sala alugada, o galpão, o Campus Ipê e a Torre Órbita. A aplicação mostra o endereço correspondente ao avanço salvo. Clique na imagem ou no botão **Entrar no espaço** para alternar entre fachada e interior.

A miniatura no canto superior direito mostra o interior e o nível atuais quando o cenário principal fica acima da tela. A aprovação dos testes aciona uma comemoração na miniatura. Se o sistema pedir movimento reduzido, os confetes aparecem sem animação.

## Marcos visuais

| Fase | Local | Missões | Mudança de interior |
| --- | --- | ---: | --- |
| 01 | Garagem | 4 | A cada missão |
| 02 | Sala alugada | 4 | A cada missão |
| 03 | Galpão | 12 | A cada 3 missões |
| 04 | Campus Ipê | 12 | A cada 3 missões |
| 05 | Torre Órbita | 12 | A cada 3 missões |

Cada local possui uma fachada e cinco imagens de interior. Nas fases com 12 missões, os níveis 2, 3, 4 e 5 correspondem a 3, 6, 9 e 12 missões concluídas. Um indicador mostra quantas faltam para o próximo marco.

As imagens são fixas. Nas fases 03 a 05, as missões intermediárias avançam o indicador, mas não adicionam um objeto à imagem. Ao completar a última missão de uma fase anterior à quinta, a aplicação muda imediatamente para o endereço seguinte. Assim, o interior de nível 5 da fase anterior não fica disponível para revisão no percurso real; ele pode ser visto nas imagens do projeto.

A interface da coleção e das compras está temporariamente indisponível. As imagens mudam conforme as missões, não conforme compras antigas.

## Testar sem alterar o percurso

1. Clique em **Testar percurso**. A simulação começa no interior da garagem em um estado temporário.
2. Clique em **Concluir missão de teste** para avançar. São 44 conclusões simuladas até o fim da Torre Órbita.
3. Use a imagem para alternar entre interior e fachada durante a simulação.
4. Clique em **Recomeçar teste** para começar de novo ou em **Voltar ao meu progresso** para encerrar.

A simulação é mantida apenas na página, não executa código nem grava suas conquistas. Recarregar também a encerra. Enquanto a simulação está ativa, a execução real de Kotlin fica desabilitada.

## Arquivos

As imagens locais estão em `garage/`, `sala/`, `galpao/`, `ipe/` e `orbita/`. Cada pasta contém `exterior.png` e `nivel-1.png` a `nivel-5.png`. `server.mjs` disponibiliza os arquivos; `app.js` calcula o endereço e o nível; `gameplay.css` define a apresentação.

Consulte o [README](../README.md), a [especificação](especificacao.md) e as [regras da economia](implementacao-economia.md). O [experimento de garagem](experimento-garagem.md) é um registro histórico separado.

## Explorar as fases

Clique em **Explorar todas as fases** para liberar as 44 missões na barra lateral. Ao escolher uma missão, seu espaço correspondente é exibido e o editor permite executar os testes. O código e as conclusões deste modo ficam somente em memória e não alteram o percurso real. Use **Sair da exploração** para retornar. A exploração e a simulação por botão são modos separados.
