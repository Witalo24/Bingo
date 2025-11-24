let listaNumerosSorteados = [];
const numeroSorteado = document.getElementById("numero_sorteado");
const numerosSorteados = document.getElementById("numeros_sorteados");
const mensagem = document.getElementById("mensagem");


function gerarNumero() {

    let controleNumero;
    if(listaNumerosSorteados.length >= 75){
        return mensagem.textContent = "Todos os numeros foram sorteados"
    }
        do {
            const numeroGerado = Math.floor(Math.random() * 75) + 1;
            controleNumero = numeroGerado
        } while (listaNumerosSorteados.includes(controleNumero));
        listaNumerosSorteados.push(controleNumero)
        atualizaNumeroSorteado(controleNumero)
        atualizarListaDeNumeros(controleNumero)
    
}

function atualizaNumeroSorteado(numero) {
    return numeroSorteado.textContent = numero
}
function atualizarListaDeNumeros(numero) {
    const novaDiv = document.createElement("div");
    novaDiv.classList.add("bola")
    novaDiv.textContent = numero

    numerosSorteados.appendChild(novaDiv)
}

function reiniciar() {
    listaNumerosSorteados = []
    numeroSorteado.textContent = "--"
    numerosSorteados.innerHTML = ""
}