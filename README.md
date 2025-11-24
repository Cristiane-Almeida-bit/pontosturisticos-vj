Sobre o Projeto:
Este projeto é uma iniciativa para celebrar, reunir e divulgar as ricas paisagens, a cultura vibrante e os tesouros escondidos do Vale do Jequitinhonha, em Minas Gerais.
Nascido do desejo de compartilhar as belezas da região com mais pessoas, esta aplicação funciona como uma base de conhecimento interativa. Através de uma interface web simples, elegante e rápida, o usuário pode explorar parques, cachoeiras, museus, manifestações culturais e o artesanato único que fazem do Vale um lugar tão especial.

Funcionalidades Principais:
Galeria Dinâmica: Os pontos de interesse são carregados e exibidos em formato de cards a partir de uma base de dados centralizada.
Busca Inteligente em Tempo Real: Encontre o que procura instantaneamente. A barra de busca filtra os resultados por nome, localização ou descrição enquanto você digita, com uma otimização (debounce) para garantir a performance.
Design Responsivo: A interface se adapta perfeitamente a diferentes tamanhos de tela, oferecendo uma experiência de uso agradável em desktops, tablets e celulares.
Destaque de Busca: O termo pesquisado é automaticamente destacado nos resultados, facilitando a visualização da informação relevante.

Tecnologias Utilizadas:
Este projeto foi construído do zero utilizando tecnologias web fundamentais, com foco em performance e manutenibilidade.

HTML5: Estrutura semântica e acessível.
CSS3: Estilização moderna com: Flexbox para layouts flexíveis.
Variáveis CSS para um sistema de cores temático e consistente.
Media Queries para um design totalmente responsivo.
position: sticky para manter o cabeçalho sempre visível.
JavaScript (ES6+): O cérebro da aplicação, responsável por: Carregar os dados do arquivo data.json de forma assíncrona com a Fetch API.
Manipular o DOM para renderizar os cards dinamicamente.
Implementar a lógica de busca e filtragem em tempo real.
JSON: Utilizado como um banco de dados leve e de fácil manutenção para armazenar as informações sobre os pontos de interesse.

Como Executar:
Não é necessário nenhum processo de build ou instalação de dependências.

Clone este repositório: git clone https://github.com/seu-usuario/seu-repositorio.git
Navegue até a pasta do projeto.
Abra o arquivo index.html no seu navegador de preferência.
📁 Estrutura do Projeto
.
├── index.html       # Página principal 
├── styles.css       # Folha de estilos principal
├── script.js        # Lógica de carregamento, renderização e busca
└── data.json        # O coração do projeto: a base de dados
