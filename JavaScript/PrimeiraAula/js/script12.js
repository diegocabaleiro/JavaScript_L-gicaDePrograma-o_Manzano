alert("Calcula o salário por hora trabalhada")

var horasTrabalhadas = parseFloat(prompt("Digite o número de horas trabalhadas"));
var valorSalario = parseFloat(prompt("Digite o valor do salário"));
var salarioPorHora = valorSalario / horasTrabalhadas;
alert("Você trabalhou por "+ horasTrabalhadas + " E recebe R$" + salarioPorHora +" Por hora trabalhada");
