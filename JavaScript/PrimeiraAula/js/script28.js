alert("Reajuste salarial");
let salarioAtual = parseFloat(prompt("Digite o salário atual do funcionário:"));
let percentualReajuste = parseFloat(prompt("Digite o percentual de reajuste (ex: 10 para 10%):"));
let salarioReajustado = salarioAtual + (salarioAtual * percentualReajuste / 100);
alert("O salário reajustado é: R$ " + salarioReajustado.toFixed(2));