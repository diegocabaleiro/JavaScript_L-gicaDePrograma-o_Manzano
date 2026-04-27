alert("Eleição sindical");
let votosCandidatoA = parseInt(prompt("Digite o número de votos para o Candidato A:"));
let votosCandidatoB = parseInt(prompt("Digite o número de votos para o Candidato B:"));
let votosCandidatoC = parseInt(prompt("Digite o número de votos para o Candidato C:"));
let votosNulos = parseInt(prompt("Digite o número de votos nulos:"));
let votosBrancos = parseInt(prompt("Digite o número de votos brancos:"));
// Processamento dos resultados
let totalVotos = votosCandidatoA + votosCandidatoB + votosCandidatoC + votosNulos + votosBrancos;
let percentualCandidatoA = (votosCandidatoA / totalVotos) * 100;
let percentualCandidatoB = (votosCandidatoB / totalVotos) * 100;
let percentualCandidatoC = (votosCandidatoC / totalVotos) * 100;
let percentualNulos = (votosNulos / totalVotos) * 100;
let percentualBrancos = (votosBrancos / totalVotos) * 100;
let vencedor = "Nenhum";
// Determinação de quem é o vencedor
if (votosCandidatoA > votosCandidatoB && votosCandidatoA > votosCandidatoC) {
    vencedor = "Candidato A";
} else if (votosCandidatoB > votosCandidatoA && votosCandidatoB > votosCandidatoC) {
    vencedor = "Candidato B";
} else if (votosCandidatoC > votosCandidatoA && votosCandidatoC > votosCandidatoB) {
    vencedor = "Candidato C";
} else if(votosCandidatoA === 0 && votosCandidatoB === 0 && votosCandidatoC === 0) {
    vencedor = "Nenhum candidato recebeu votos";
} else {
    vencedor = "Empate";
}
// Saída dos resultados
alert(
    "Total de votos: " + totalVotos + "\n" +
    "Candidato A: " + votosCandidatoA + " votos (" + percentualCandidatoA.toFixed(2) + "%)\n" +
    "Candidato B: " + votosCandidatoB + " votos (" + percentualCandidatoB.toFixed(2) + "%)\n" +
    "Candidato C: " + votosCandidatoC + " votos (" + percentualCandidatoC.toFixed(2) + "%)\n" +
    "Votos nulos: " + votosNulos + " votos (" + percentualNulos.toFixed(2) + "%)\n" +
    "Votos brancos: " + votosBrancos + " votos (" + percentualBrancos.toFixed(2) + "%)"
);
alert("O vencedor da eleição é: " + vencedor);