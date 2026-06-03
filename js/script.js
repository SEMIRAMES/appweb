let produtos = [];

function cadastrarProduto() {

    let nome    = document.getElementById("nome").value;
    let preco   = document.getElementById("preco").value;
    let estoque = document.getElementById("estoque").value;

    produtos.push({
        nome,
        preco,
        estoque
    });

    
    atualizarLista();
}

function atualizarLista() {

    let lista =
        document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {

        lista.innerHTML += `
            <li>
                ${produto.nome}
                - R$ ${produto.preco}
            </li>
        `;
    });
}