// Função utilitária para renderizar o nome do cliente e botão de remoção na lista de clientes.
export function renderCliente(cliente) {
  const item = document.createElement("li");
  item.innerHTML = `${cliente.nome} <button onclick="remove('${cliente._id}')">X</button>`;
  htmlLista.appendChild(item);
};
// Função utilitária para deletar o nome do cliente quando o botão X é clicado.
export function remove(_id) {
  fetch(`https://crudcrud.com/api/90b905aface849ce864c05c63e3ede65/clientes/${_id}`, {
    method: "DELETE"
  }).then(() => {
    const button = document.querySelector(`button[onclick="remove('${_id}')"]`);
    if (button) button.parentElement.remove();
  });
};