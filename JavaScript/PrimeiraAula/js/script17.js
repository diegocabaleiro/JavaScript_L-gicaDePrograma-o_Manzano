alert ("Conversor de temperatura");
let medida = prompt("Digite a medida que deseja converter: \n1 - Celsius para Fahrenheit \n2 - Fahrenheit para Celsius");
if (medida == 1) {
    let temperatura = prompt("Digite a temperatura em Celsius:");
    let fahrenheit = (temperatura * 9/5) + 32;
    alert("A temperatura em Fahrenheit é: " + fahrenheit);
}else if (medida == 2) {
    let temperatura = prompt("Digite a temperatura em Fahrenheit:");
    let celsius = (temperatura - 32) * 5/9;
    alert("A temperatura em Celsius é: " + celsius);
}else {
    alert("Opção inválida. Por favor, escolha 1 ou 2.");
}