alert("Reajuste salarial")

var salarioAtual = parseFloat(prompt("Digite o valor do salário atual"));
var percentualReajuste = parseFloat(prompt("Digite o percentual de reajuste"));
var valorReajuste = (salarioAtual * percentualReajuste) / 100;
var novoSalario = salarioAtual + valorReajuste;

alert("O valor do reajuste é: R$" + valorReajuste + " e o novo salário é: R$" + novoSalario);