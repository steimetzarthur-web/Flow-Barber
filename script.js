
const formulario = document.getElementById("agendamento");

const campoData = document.querySelector(
    '#agendamento input[type="date"]'
);

// Impede selecionar datas anteriores a hoje
const hoje = new Date();
const dataLocal = new Date(
    hoje.getTime() - hoje.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

campoData.min = dataLocal;

// Confirmação do formulário
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Obrigado! Seu pedido de agendamento foi recebido.");

    formulario.reset();
    campoData.min = dataLocal;
});
