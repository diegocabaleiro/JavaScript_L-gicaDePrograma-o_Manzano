alert("Calculo de comissão")

var salario = parseFloat(prompt("Digite o salário do vendedor"));
var valorVendas = parseFloat(prompt("Digite o valor total das vendas do vendedor"));
var comissaoPorVenda = (valorVendas * 5) / 100;
var quantidadeVendas = parseInt(prompt("Digite a quantidade de vendas realizadas pelo vendedor"));
var comissaoFixa = quantidadeVendas * 500;
var comissao = comissaoPorVenda + comissaoFixa;
var salarioTotal = salario + comissao;
alert("A comissão do vendedor é: R$" + comissao + " e o salário total é: R$" + salarioTotal);