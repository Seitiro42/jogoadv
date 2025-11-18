// Geração do número secreto entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
const maxTentativas = 10;
let tentativas = 0;

// Exibe tentativas iniciais
document.getElementById("tentativasRestantes").innerText =
    "Tentativas restantes: " + (maxTentativas - tentativas);

// Evento do botão
document.getElementById("btnChutar").addEventListener("click", chutar);

function chutar() {
    let palpite = parseInt(document.getElementById("palpite").value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        document.getElementById("mensagem").innerText = "Digite um número entre 1 e 100.";
        return;
    }

    tentativas++;

    // Comparação com o número secreto
    if (palpite === numeroSecreto) {
        document.getElementById("mensagem").innerText =
            "🎉 Você acertou! O número secreto é " + numeroSecreto;
        desabilitarJogo();
        return;
    } else if (palpite < numeroSecreto) {
        document.getElementById("mensagem").innerText = "O número secreto é MAIOR.";
    } else {
        document.getElementById("mensagem").innerText = "O número secreto é MENOR.";
    }

    // Atualiza tentativas restantes
    let restantes = maxTentativas - tentativas;
    document.getElementById("tentativasRestantes").innerText =
        "Tentativas restantes: " + restantes;

    // Verifica fim do jogo
    if (tentativas >= maxTentativas) {
        document.getElementById("mensagem").innerText =
            "Você perdeu! 😢 O número secreto era " + numeroSecreto;
        desabilitarJogo();
    }
}

// Função que desabilita o jogo ao terminar
function desabilitarJogo() {
    document.getElementById("palpite").disabled = true;
    document.getElementById("btnChutar").disabled = true;
}
