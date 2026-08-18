import { Cliente } from "./classes.js";
import { converterClientes, buscarClientePorNome, contarClientes } from "./utils.js";

const url = "https://crudcrud.com/api/1d8417f944b9475ab2dd85f10200417b/clientes";
const htmlLista = document.getElementById("listaClientes");
const inputCliente = document.getElementById("cliente");
const botaoAdicionar = document.getElementById("add");

let clientes = [];

function renderCliente(cliente) {
    const item = document.createElement("li");

    const nome = document.createElement("span");
    nome.textContent = cliente.nome;

    const button = document.createElement("button");
    button.textContent = "X";

    button.addEventListener("click", () => {
        removeCliente(cliente._id, item);
    });

    item.appendChild(nome);
    item.appendChild(button);

    htmlLista.appendChild(item);
}

function removeCliente(_id, item) {
    fetch(`${url}/${_id}`, {
        method: "DELETE"
    })
    .then(() => {
        clientes = clientes.filter(cliente => cliente._id !== _id);
        item.remove();

        console.log(`Total de clientes: ${contarClientes(clientes)}`);
    });
}

fetch(url)
    .then(resposta => resposta.json())
    .then(listaDeClientes => {
        clientes = converterClientes(listaDeClientes);

        clientes.forEach(renderCliente);

        console.log(`Total de clientes: ${contarClientes(clientes)}`);
    });

botaoAdicionar.addEventListener("click", () => {
    const nome = inputCliente.value.trim();

    if (!nome) {
        alert("Digite o nome do cliente.");
        return;
    }

    const clienteExistente =
        buscarClientePorNome(clientes, nome);

    if (clienteExistente) {
        alert("Este cliente já está cadastrado.");
        return;
    }

    const novoCliente = new Cliente(nome);

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: novoCliente.nome
        })
    })
    .then(resposta => resposta.json())
    .then(clienteRecebido => {
        const cliente = new Cliente(
            clienteRecebido.nome,
            clienteRecebido._id
        );

        clientes.push(cliente);
        renderCliente(cliente);

        inputCliente.value = "";

        console.log(`Total de clientes: ${contarClientes(clientes)}`);
    });
});