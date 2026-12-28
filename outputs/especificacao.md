# Especificação do projeto

Este documento reúne o escopo conversado e identifica o que já está implementado. O [README](../README.md) contém as instruções de execução e o estado atual.

## Objetivo

Ajudar pessoas no início da carreira, interessadas no setor financeiro, a praticar Kotlin e lógica de programação com desafios no estilo de entrevistas. O foco está em aplicar conceitos de programação a regras de produtos financeiros sem exigir cálculos financeiros complexos.

A intenção é apoiar a preparação para entrevistas de nível júnior. Completar a trilha não garante aprovação, pois entrevistas variam e a cobertura de assuntos ainda é limitada.

## Público e contexto

O uso atual é pessoal, individual e no navegador. O público já conhece lógica básica, incluindo condições, retorno e laços, e quer praticar sua aplicação em Kotlin. A interface e o conteúdo estão em português brasileiro.

## Jornada e funcionalidades atuais

- Explicação do conceito, enunciado, exemplos e editor com a função a implementar.
- Validação de saída com casos automatizados; a interface mostra o resultado esperado e a saída atual quando disponível.
- 44 missões distribuídas em cinco fases sequenciais. Uma missão posterior só é liberada após a aprovação da anterior. As concluídas podem ser revisitadas.
- Cinco espaços visuais: garagem, sala alugada, galpão, Campus Ipê e Torre Órbita. A evolução acompanha missões aprovadas.
- Miniatura do interior atual durante a rolagem e comemoração quando os testes passam.
- As informações sobre créditos estão temporariamente ocultas na interface; os dados já salvos continuam preservados.
- Modo de exploração para acessar e executar qualquer missão com código e conclusões temporários, separados do progresso real.
- Simulação visual separada do progresso real.
- Persistência local do progresso e do código no navegador.

A quantidade de missões, os temas de cada uma e os marcos visuais estão descritos no [README](../README.md) e em [Evolução dos espaços](garagem.md).

## Requisitos de uso e restrições atuais

A aplicação usa Node.js para o servidor local e depende da internet e do Kotlin Playground para o editor e a execução. O projeto é voltado a uso pessoal; não possui conta, sincronização, banco de dados remoto nem ambiente próprio de execução de código.

O progresso está vinculado à origem e ao navegador. Apagar os dados do site pode apagar códigos e progresso. Não há backup integrado. Os testes existentes verificam casos definidos, não todas as entradas possíveis.

A garagem e a sala mudam de imagem a cada missão. Os demais espaços mudam a cada três. Ao completar uma fase anterior à última, o cenário troca imediatamente para o próximo espaço. A imagem final da fase anterior não pode ser revisitada no percurso real.

## Intenções futuras e dúvidas em aberto

- Conta de usuário e percurso salvo de forma acessível entre acessos, como desejado para uma versão futura. Tecnologia, autenticação e hospedagem não foram definidas.
- Mais conteúdos e níveis de dificuldade, além do nível fácil apresentado atualmente. A divisão por assuntos e a calibragem das dificuldades precisam de definição.
- Uma opção de dica após três erros foi discutida como desejável, mas não está implementada.
- Spring Boot foi desejado para etapas avançadas e está fora do escopo implementado por enquanto.
- Personalização e compras foram discutidas. A interface da coleção está temporariamente retirada. Os dados antigos continuam no armazenamento local; o comportamento futuro de compra e de alteração visual ainda precisa ser definido.
- A referência a vídeos ou documentação para aprofundamento foi identificada como importante. As missões atuais contêm explicações, mas não há uma seleção de recursos externos integrada em todas elas.
- Não há uma regra definida para revisão espaçada. A prática atual permite revisitar missões concluídas e reutiliza conceitos em desafios posteriores.

## Critérios de aceitação do estado atual

1. A aplicação inicia localmente e abre no navegador.
2. As missões aparecem em ordem, com a próxima disponível e as seguintes bloqueadas.
3. O estudante consegue acessar a explicação e editar a função da missão disponível.
4. Ao executar, os casos são avaliados e o resultado é exibido. A saída atual aparece quando o serviço a fornece.
5. No percurso normal, uma aprovação libera a próxima missão. Na exploração, todas podem ser acessadas sem alterar o percurso real.
6. A evolução visual e o endereço correspondem às missões concluídas.
7. O progresso e o código persistem no mesmo navegador e origem.
8. O modo de teste pode percorrer os espaços sem gravar no progresso real.

O [relatório de QA](relatorio-qa.md) identifica o que foi efetivamente verificado e os limites dos testes.

