alert ("Calcula o percentual de votos válidos, nulos e brancos")
var totalEleitores = parseFloat(prompt("Digite o número total de eleitores"));
var votosValidos = parseFloat(prompt("Digite o número de votos válidos"));
var votosNulos = parseFloat(prompt("Digite o número de votos nulos"));
var votosBrancos = parseFloat(prompt("Digite o número de votos brancos"));
var percentualValidos = (votosValidos / totalEleitores) * 100;
var percentualNulos = (votosNulos / totalEleitores) * 100;
var percentualBrancos = (votosBrancos / totalEleitores) * 100;
alert("Percentual de votos válidos: " + percentualValidos + "%");
alert("Percentual de votos nulos: " + percentualNulos + "%");
alert("Percentual de votos brancos: " + percentualBrancos + "%");