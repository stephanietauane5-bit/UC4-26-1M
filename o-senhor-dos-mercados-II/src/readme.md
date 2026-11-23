**Proposta:** O Senhor dos mercados II é um RPG desenvolvido em TYpeScript, no qual o jogador acompanha a Sociedade em uma aventura para enfrentar inimigos e chegar até o desafio final: o Balrog do Boleto. O projeto foi desenvolvido com o objetivo de colocar em prática os conceitos de Programação Orientada a Objetos, utilizando personagens com diferentes características, habilidades e formas de combate. Durante o jogo, o usuário pode visualizar os integrantes da Sociedade, escolher um herói, enfrentar inimigos e acompanhar o progresso da aventura. O jogo também possui um sistema de batalhas por turnos, no qual os ataques causam danos de acordo com os atributos dos personagens e dos inimigos.

**Instalação:** Para executar o projeto, é necessário ter o Node.js instalado no computador. Após instalar, abra o terminal e instale também as dependências necessárias, que deixarem na ordem de instalação, são elas:
- npm init -y (crie o arquivo package.json com as configurações iniciais.)
- npm install typescript@^6 -D (Instala o TypeScript.)
- npx tsc --init (gera o arquivo tsconfig.json.)

**Execução:** Para iniciar o jogo, execute o seguinte comando no terminal:
- npx tsx index.ts
O arquivo index.ts apresenta o menu principal, permitindo visualizar personagens, escolher um herói, enfrentar inimigos, consultar a jornada e sair do jogo.

**Conceitos utilizados:** Utilizamos os conceitos Classes e Objetos para representar os personagens e os inimigos, Herança que é aplicada por meio de extends e super(), permitindo compartilhar características entre clases, Encapsulamento para proteger atributos e controlar alterações, principalmente na vida dos personagens, Construtores e métodos que são responsáveis por inicializar os personagens e executar ações(atacar e recuperar vida), Polimorfismo para permitir que diferentes personagens apresentam conportamentos próprios ao utilizar métodos em comum, Interfaces para definir contratos de funcionalidades que podem ser implementadas pelas classes e o Menu interativo desenvolvido com readline-sync, permitindo a interação do jogador com o programa.

**Sistema de combate:** O jogo possui um sistema de combate por turnos, no qual o jogador enfrenta diferentes inimigos utilizando o herói escolhido. Os danos são calculados considerando ataque e defesa, e a vida é atualizada durante as batalhas. O sistema também identifica vitórias e derrotas.

**Organização e conclusão:** O projeto foi dividido em diferentes arquivos, separando as classes com as interfaces, facilitando a organizçao e a manutenção do código. Conseguimos concluir a atividade, mas com um pouco de dificuldade... Mas desenvolvemos um jogo funcional, demonstrando na prática os conceitos de TypeScript e Programação Orientada a Objetos.
