/*

const cliente = document.getElementById("listaClientes");

fetch("https://crudcrud.com/api/3c50ab09863740b0920cb022941aa642/clientes")
.then(resposta => resposta.json())          
.then((listaDeClientes) => {
        listaDeClientes.forEach((nome) => {
        const item = document.createElement("li");
        item.innerHTML = `${nome.descricao} (${nome.email}) <button onclick="excluirCliente('${nome._id}')">x</button>`;
        cliente.appendChild(item);

    })
})

document.getElementById("cadastrar").addEventListener("click", () => {
    
    const descricao = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    fetch("https://crudcrud.com/api/3c50ab09863740b0920cb022941aa642/clientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({descricao: descricao, email: email})
    })
    .then(resposta => resposta.json())
    .then((nome) => {
        const item = document.createElement("li");
        item.innerHTML = `${nome.descricao} (${nome.email}) <button onclick="excluirCliente('${nome._id}')">x</button>`;
        cliente.appendChild(item);
    })
    document.getElementById("cadastro").reset();
})

function excluirCliente(id) {
    fetch(`https://crudcrud.com/api/3c50ab09863740b0920cb022941aa642/clientes/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        const item = document.querySelector(`button[id="excluir"][onclick="excluirCliente('${id}')"]`).parentElement;
        cliente.removeChild(item);
    })
}
    */

import { Cliente } from "./classes.js";

import {
    buscarClientes,
    cadastrarCliente,
    excluirCliente,
    criarElementoCliente
} from "./util.js";

const listaClientes = document.getElementById("listaClientes");

async function carregarClientes() {
    const clientes = await buscarClientes();

    clientes.forEach((cliente) => {
        adicionarClienteNaTela(cliente);
    });
}

function adicionarClienteNaTela(cliente) {
    const item = criarElementoCliente(cliente, removerCliente);

    listaClientes.appendChild(item);
}

async function removerCliente(id, item) {
    await excluirCliente(id);
    item.remove();
}

document.getElementById("cadastrar").addEventListener("click", async () => {

    const descricao = document.getElementById("nome").value;

    const email = document.getElementById("email").value;

    const novoCliente = new Cliente(descricao, email);

    const clienteSalvo = await cadastrarCliente(novoCliente);

    adicionarClienteNaTela(clienteSalvo);

    document.getElementById("cadastro").reset();
});

carregarClientes();
