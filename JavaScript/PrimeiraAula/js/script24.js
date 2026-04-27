alert("Conversor de dolar para real");
let valorDolar = parseFloat(prompt("Digite o valor em dólares:"));
let cotacaoDolar = parseFloat(prompt("Digite a cotação do dólar:"));
let valorReal = valorDolar * cotacaoDolar;
alert("O valor em reais é: R$ " + valorReal.toFixed(2));