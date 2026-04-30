let form = document.getElementById("formPizza");

form.addEventListener("submit", evento => {
    evento.preventDefault();

    let nome = document.getElementById("nome").value;

    let checkboxes = document.querySelectorAll('input[name="ingredientes"]');
    let ingredientesSelecionados = "";
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            ingredientesSelecionados += checkboxes[i].value + " ";
        }
    }

    let tamanhoSelecionado = document.querySelector('input[name="tamanho"]:checked');
    let tamanho = tamanhoSelecionado ? tamanhoSelecionado.value : "";

    let massa = document.getElementById("massa").value;

    let endereco = document.getElementById("endereco").value;

    let confirmado = confirm(
        `Nome: ${nome}\n` +
        `Ingredientes: ${ingredientesSelecionados.trim()}\n` +
        `Tamanho: ${tamanho}\n` +
        `Massa: ${massa}\n` +
        `Endereço: ${endereco}`
    );

    if (!confirmado) return;

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `
        <p>Nome: <strong>${nome}</strong></p>
        <p>Ingredientes: <strong>${ingredientesSelecionados.trim()}</strong></p>
        <p>Tamanho: <strong>${tamanho}</strong></p>
        <p>Massa: <strong>${massa}</strong></p>
        <p>Endereço: <strong>${endereco}</strong></p>
    `;
});