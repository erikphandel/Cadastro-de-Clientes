import { renderCliente, remove } from "./utils.js";

const htmlLista = document.getElementById("listaClientes")
fetch("https://crudcrud.com/api/90b905aface849ce864c05c63e3ede65/clientes") 
.then(resposta => resposta.json())
.then(listaDeClientes => {
    listaDeClientes.forEach(renderCliente);
});

document.getElementById("add").addEventListener("click", ()=>{
    const nome = document.getElementById("cliente").value;
    fetch("https://crudcrud.com/api/90b905aface849ce864c05c63e3ede65/clientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nome: nome})
    })
    .then(resposta =>resposta.json())
    .then(cliente => {
        renderCliente(cliente);
    });
});