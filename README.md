# Trilha — Kotlin

Protótipo pessoal de uma trilha de programação em Kotlin. A proposta é praticar lógica e algoritmos em situações inspiradas em produtos financeiros, enquanto uma fintech evolui da garagem até a Torre Órbita.

O público já conhece condições, retornos e laços. Os desafios são originais, inspirados em padrões de exercícios de entrevistas, e não exigem matemática financeira complexa.

## Como executar

É necessário ter Node.js instalado. Na pasta do projeto, execute:

```powershell
npm start
```

Acesse [http://127.0.0.1:8770/](http://127.0.0.1:8770/) e mantenha o terminal aberto. Para parar o servidor, pressione Ctrl+C no terminal.

Para desenvolver e testar todas as fases, inicie separadamente com `npm run start:test` e acesse [http://127.0.0.1:8771/](http://127.0.0.1:8771/). Esse modo mostra os controles de exploração e simulação; `npm start` não os apresenta. As portas usam armazenamentos locais independentes, portanto o progresso de uma não aparece automaticamente na outra. O modo de teste é uma ferramenta local, não um mecanismo de segurança ou controle de acesso para uma publicação na internet.

A página carrega o Kotlin Playground da JetBrains e precisa de internet para disponibilizar o editor e executar os testes. Se o editor não carregar ou o serviço estiver indisponível, confira a conexão e recarregue a página. Não há instalação de pacotes no projeto para iniciar o servidor. A versão estática também pode ser publicada pelo GitHub Pages a partir da raiz da branch `main`; ela usa sempre o modo normal.

## O que está disponível

| Fase | Local | Missões | Conteúdo |
| --- | --- | ---: | --- |
| 01 | Garagem | 4 | Condições, contratos de função e validação de compra |
| 02 | Sala alugada | 4 | Listas, pertencimento e validação de pagamentos |
| 03 | Galpão | 12 | Cadastro, pagamentos, transferências e regras combinadas |
| 04 | Campus Ipê | 12 | Busca linear, contagem, conjuntos, frequências, sequências e pares |
| 05 | Torre Órbita | 12 | Busca em listas ordenadas, dois ponteiros, janelas, prefixos e conciliação |

São 44 missões sequenciais, apresentadas como nível fácil na aplicação. Alguns padrões das fases finais exigem mais raciocínio; a classificação ainda não foi calibrada contra entrevistas reais. As missões têm explicação, enunciado, código inicial e casos de teste. O exemplo da explicação apresenta o conceito em outro contexto; a implementação do desafio fica com o estudante.

No percurso normal, a primeira missão não concluída fica disponível e as posteriores permanecem bloqueadas. Missões concluídas podem ser revisitadas. No modo de teste (`npm run start:test`), clique em **Explorar todas as fases** para escolher qualquer missão, escrever código e executar seus testes. O código e as conclusões da exploração são temporários e separados do percurso daquela porta. Clique em **Sair da exploração** para voltar ao progresso. A barra lateral tem rolagem própria. Em telas menores, use **Missões** para abrir a navegação.

## Como praticar

1. Leia a explicação e o enunciado da missão disponível.
2. Implemente a função no editor e clique em **Executar e validar**.
3. Confira o resultado e, quando houver saída disponível, compare a saída atual com a esperada.
4. Após passar em todos os casos, avance para a próxima missão.

A implementação é avaliada pelos casos incluídos no projeto, não pelo estilo do código. O resultado não prova que a solução cobre todas as entradas possíveis nem garante aprovação em uma entrevista.

## Evolução dos espaços

O local acompanha o avanço da trilha. Clique na imagem ou no botão para alternar entre fachada e interior. A garagem e a sala têm quatro missões cada. No galpão, no Campus Ipê e na Torre Órbita, um novo interior é liberado a cada três missões.

A miniatura flutuante mostra o interior e o nível atuais ao rolar além do cenário. Uma comemoração aparece quando os testes passam. A preferência do sistema por movimento reduzido é respeitada.

No modo de teste, **Testar percurso** inicia uma simulação independente. Use **Concluir missão de teste** para percorrer as fases e **Voltar ao meu progresso** para retornar. A simulação não executa Kotlin e é descartada ao recarregar. A execução real fica desabilitada durante o teste.

As imagens dos interiores são fixas. Não há mudança individual de objetos em cada missão nos três últimos espaços. Ao concluir a última missão de uma fase anterior à Torre Órbita, a aplicação muda imediatamente para o endereço seguinte; o interior final do endereço anterior não fica disponível para revisão no percurso real.

Consulte [Evolução dos espaços](outputs/garagem.md) para o roteiro de teste e os marcos visuais.

## Registro de execução

O sistema mantém o registro interno de tentativas no percurso normal. Informações de créditos e prêmios estão temporariamente ocultas na interface.

Falhas identificadas de infraestrutura e execuções sem confirmação após 60 segundos devolvem a tentativa. Recarregar durante uma execução com resultado desconhecido mantém a tentativa registrada. A exploração usa um estado temporário separado.

A interface da coleção está temporariamente indisponível. Compras e seleções antigas continuam nos dados locais. Veja [Economia e persistência](outputs/implementacao-economia.md).

## Dados e limitações

O progresso e o código ficam no armazenamento local do navegador. Não há conta, sincronização entre dispositivos ou backup remoto. Limpar os dados do site pode apagá-los. O endereço usado no navegador faz parte da origem dos dados; `localhost` e `127.0.0.1` possuem armazenamentos separados.

Este é um protótipo de uso pessoal. Os testes são enviados ao serviço externo do Playground e a aplicação não oferece um ambiente próprio para executar código não confiável. Dicas após erros, conta remota, níveis médio/difícil/muito difícil/GOAT e integração com Spring Boot ainda não estão implementados. A opção de compras também está fora da interface atual.

## Organização do projeto

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da página e carregamento dos scripts |
| `app.js` | Missões iniciais, interface, navegação, editor, validação e cenários |
| `galpao-missions.js` | Missões da fase 03 |
| `novas-missoes.js` | Missões das fases 04 e 05 |
| `game.js` | Progresso, tentativas, créditos e catálogo legado |
| `server.mjs` | Servidor local e rotas explícitas dos arquivos |
| `styles.css`, `theme.css`, `gameplay.css` | Estilos da aplicação |
| `garage/`, `sala/`, `galpao/`, `ipe/`, `orbita/` | Fachadas e interiores locais |
| `outputs/` | Documentação complementar e registros históricos |
| `work/` | Ferramentas e arquivos intermediários de verificação |

`campus.js`, `campaign.js` e `office.js` são arquivos de uma direção visual anterior e não são carregados pela página principal.

## Verificações

Na pasta do projeto, execute:

```powershell
node --check app.js
node --check game.js
node --check galpao-missions.js
node --check novas-missoes.js
node work/check-game.cjs
node work/check-journey.cjs
```

O [relatório de QA](outputs/relatorio-qa.md) descreve a revisão das 44 missões, os testes com o serviço real e os limites dessa verificação. Os testes locais de referência em `work/` não substituem uma verificação de ponta a ponta de cada missão no serviço externo.

## Documentação complementar

- [Especificação e decisões](outputs/especificacao.md): objetivos, funcionalidades, limites e pontos em aberto.
- [Evolução dos espaços](outputs/garagem.md): cenários, miniatura e simulação.
- [Economia e persistência](outputs/implementacao-economia.md): regras de tentativa, créditos e dados locais.
- [Relatório de QA](outputs/relatorio-qa.md): problemas corrigidos e cobertura dos testes.
- [Experimento da garagem](outputs/experimento-garagem.md), [design da fintech](outputs/design-fintech.md) e [revisões do complexo](outputs/design-complexo-v3.md): registros históricos, não a especificação atual.
