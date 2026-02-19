function calcularMedia() {
    let notas = document.getElementById("nota");
    let soma = 0;

    for (let i = 0; i < notas.length; i++)
        if (notas[i].value === "") {
            document.getElementById("resultado").textContent =
                "Preencha todas as notas senão eu vou te matar.";
            return;
        }
        soma+=Number(notas[i].value);

    let media = soma / notas.length;
    let situacao = "";
    if (media >= 7) {
        situacao = "Aprovado";
    }else if (media >= 5) {
        situacao = "Recuperação";
    } else {
        situacao = "Reprovado";
    }
    document.getElementById("resultado").textContent =
        "Média: " + media.toFixed(2) + " - Situação: " + situacao;
 

}