# Trilha — Construindo uma fintech

> **Arquivo histórico.** A interface atual está descrita em [Garagem da fintech](garagem.md). As propostas abaixo pertencem a uma versão anterior.

Direção aprovada: jogo de gestão em pixel art, com narrativa nas missões e conquistas e uma bancada focada na implementação em Kotlin.

## Direção

- Produto: prática individual de lógica e algoritmos em Kotlin para entrevistas júnior.
- Personalidade: técnica, construtiva e lúdica.
- Universo: um distrito de produtos financeiros em construção.
- Destaque: um mapa em pixel art que representa o progresso real.
- Assinatura: o prédio de Regras de compra ganha um estágio a cada missão concluída.

## Aplicação da skill unslop

1. **Espaçamento:** navegação compacta, áreas com margens de 16 a 32 px, grupos de conteúdo separados de forma consistente.
2. **Cor:** superfícies em grafite, mapa em azul profundo e amarelo de construção nas ações e seleção. Verde identifica conclusão.
3. **Símbolos:** retirada de símbolos decorativos do conteúdo; numeração acompanha setores e missões.
4. **Texto:** exercícios apresentados como missões de uma entrega. Setores futuros aparecem como planejamento, não como funcionalidades disponíveis.
5. **Tipografia:** títulos e números do mapa usam Silkscreen. Explicações usam DM Sans, e o código mantém uma fonte monoespaçada.
6. **Layout:** mapa e entrega antes da bancada. No desktop, explicação e editor ficam lado a lado; no celular, seguem a ordem de leitura.
7. **Detalhes:** seleção de missão, estados de conclusão e indisponibilidade, foco de teclado e barra acessível de progresso. A navegação do assunto permite recolher a lista.
8. **Visual:** mapa em SVG gerado a partir do progresso, sem imagem externa. Prédio, canteiro, materiais e equipamentos pertencem ao tema de construção.
9. **Movimento:** feedback discreto nas interações; sem animações em loop. A preferência por movimento reduzido é respeitada.

## Verificação realizada

- Checagem de sintaxe de JavaScript e servidor.
- Teste dos quatro estágios do mapa, contagem de progresso e bloqueios com 0, 1, 2 e 3 conclusões.
- Navegação por uma missão do mapa até o exercício correspondente.
- Execução real de Kotlin pela interface: solução correta aprovada.
- Inspeção visual em 1440 px e 390 px, sem transbordamento horizontal.
- Editor com linhas de 22 px e sem o antigo `main` de testes.

## Decisões assumidas

- Os três exercícios existentes compõem a entrega Regras de compra.
- O progresso anterior é preservado, inclusive as conclusões feitas durante os testes anteriores.
- Os setores de estruturas de dados e algoritmos são planejamento; não há conteúdo novo nesses setores.
- A representação de construção usa o número de missões concluídas. Não há moeda virtual, pontos ou ranking.
- A execução Kotlin ainda depende de conexão com o serviço externo. O progresso continua local ao navegador.

## Arquivos

`index.html`, `app.js`, `theme.css`, `server.mjs` e `README.md`.

Verificação local adicional: `work/check-theme.cjs`.

Direção e revisão orientadas pela skill **unslop**, de [Damir Sokolovsky (@heydamir)](https://heydamir.design/unslop), CC BY 4.0.
