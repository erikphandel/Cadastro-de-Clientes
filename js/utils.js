import { Cliente } from "./classes.js";

export function converterClientes(lista) {
    return lista.map(cliente =>
        new Cliente(cliente.nome, cliente._id)
    );
}

export function buscarClientePorNome(clientes, nome) {
    return clientes.find(
        cliente => cliente.nome.toLowerCase() === nome.toLowerCase()
    );
}

export function contarClientes(clientes) {
    return clientes.reduce(total => total + 1, 0);
}