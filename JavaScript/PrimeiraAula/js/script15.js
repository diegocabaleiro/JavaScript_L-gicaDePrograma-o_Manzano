alert("O custo de um carro novo")

var custoFabrica = parseFloat(prompt("Digite o custo de fábrica do carro"));
var percentualDistribuidor = (custoFabrica * 30) / 100;
var percentualImpostos = (custoFabrica * 50) / 100;
var custoFinal = custoFabrica + percentualDistribuidor + percentualImpostos;
alert("O custo final do carro é: R$" + custoFinal);