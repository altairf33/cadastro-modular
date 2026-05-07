const API_URL = "https://crudcrud.com/api/5d4ce02a880b46ccb1d71da6432a1b90/clientes";

export async function buscarClientes() {
    const resposta = await fetch(API_URL);
    return await resposta.json();
}

export async function cadastrarCliente(cliente) {
    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
    });

    return await resposta.json();
}

export async function excluirCliente(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
}

export function criarElementoCliente(cliente, callbackExcluir) {
    const item = document.createElement("li");

    item.innerHTML = `
        ${cliente.descricao} (${cliente.email})
        <button>x</button>
    `;

    const botao = item.querySelector("button");

    botao.addEventListener("click", () => {
        callbackExcluir(cliente._id, item);
    });

    return item;
}