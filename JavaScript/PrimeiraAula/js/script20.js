alert ("Prestação em atraso");
let valor = parseFloat(prompt("Digite o valor da prestação:"));
let tempo = parseFloat(prompt("Digite o tempo de atraso (em dias):"));
let taxa = parseFloat(prompt("Digite o valor da taxa de juros (em %):"));
let valorTotal = valor + (valor * taxa/100)*tempo;
alert("O valor total a ser pago é: " + valorTotal.toFixed(2));