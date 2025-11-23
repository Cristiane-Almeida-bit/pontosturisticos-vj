document.addEventListener('DOMContentLoaded', () => {
    const campoBusca = document.getElementById("campo-busca");
    const botaoBusca = document.getElementById("botao-busca");
    const cardContainer = document.querySelector(".card-container"); // Seleciona o contêiner principal
    let dados = []; // Variável para armazenar os dados dos pontos turísticos

    // Função Debounce: Atraso na execução para otimizar a busca em tempo real
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    }

    // Função para carregar os dados do JSON uma única vez
    async function carregarDados() {
        try {
            const resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (erro) {
            console.error("Erro ao carregar os dados:", erro);
        }
    }

    // Função para filtrar e exibir os dados
    function realizarBusca() {
        const termoBusca = campoBusca.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => // Filtra os dados com base no termo de busca
            dado.nome.toLowerCase().includes(termoBusca) ||
            dado.localizacao.toLowerCase().includes(termoBusca) || // CORREÇÃO: Usar 'localizacao' em vez de 'cidade'
            dado.descricao.toLowerCase().includes(termoBusca)
        );
        renderizarCards(dadosFiltrados);
    }

    // Função para renderizar os cards na tela
    function renderizarCards(dadosParaRenderizar) {
        cardContainer.innerHTML = ""; // Limpa os cards existentes

        if (dadosParaRenderizar.length === 0) {
            cardContainer.innerHTML = "<p>Nenhum ponto turístico encontrado.</p>"; // Mensagem para busca sem resultados
            return;
        }

        const termoBusca = campoBusca.value.toLowerCase();
        let htmlContent = '';
        dadosParaRenderizar.forEach(dado => {
            let nome = dado.nome;
            let localizacao = dado.localizacao;
            let descricao = dado.descricao;

            // Se houver um termo de busca, destaca-o nos resultados
            if (termoBusca) {
                const regex = new RegExp(termoBusca, 'gi'); // 'g' para global, 'i' para insensível a maiúsculas/minúsculas
                nome = nome.replace(regex, (match) => `<mark>${match}</mark>`);
                localizacao = localizacao.replace(regex, (match) => `<mark>${match}</mark>`);
                descricao = descricao.replace(regex, (match) => `<mark>${match}</mark>`);
            }

            htmlContent += `
                <article class="card">
                    <img src="${dado.imagem}" alt="Imagem de ${dado.nome}" class="card-image">
                    <h2>${nome}</h2>
                    <p><strong>Localização:</strong> ${localizacao}</p>
                    <p>${descricao}</p>
                    <div class="card-footer">
                        <a href="${dado.link}" target="_blank">Saiba mais</a>
                        <span class="card-source">Fonte: ${dado.fonte}</span>
                    </div>
                </article>`;
        });

        cardContainer.innerHTML = htmlContent;
    }

    // Adiciona os eventos de clique e tecla
    botaoBusca.addEventListener("click", realizarBusca);
    // MELHORIA: Usar o evento 'input' com debounce para busca em tempo real otimizada
    campoBusca.addEventListener("input", debounce(realizarBusca, 300)); // Atraso de 300ms

    // Carrega os dados iniciais
    carregarDados();
});
