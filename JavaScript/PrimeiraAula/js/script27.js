alert ("Quadrado da soma de 3 valores");
let A = parseFloat(prompt("Digite o valor de A:"));
let B = parseFloat(prompt("Digite o valor de B:"));
let C = parseFloat(prompt("Digite o valor de C:"));
let resultado = (A + B + C) * (A + B + C);
alert("O quadrado da soma de A, B e C é: " + resultado.toFixed(2)); 