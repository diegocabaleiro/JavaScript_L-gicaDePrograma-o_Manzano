alert("Conversor de real para dolar");
let valorReal = parseFloat(prompt("Digite o valor em reais:"));
let cotacaoDolar = parseFloat(prompt("Digite a cotação do dólar:"));
let valorDolar = valorReal / cotacaoDolar;
alert("O valor em dólares é: US$ " + valorDolar.toFixed(2));