alert("Volume de um retângulo");
let comprimento = parseFloat(prompt("Digite o comprimento do retângulo:"));
let largura = parseFloat(prompt("Digite a largura do retângulo:"));
let altura = parseFloat(prompt("Digite a altura do retângulo:"));
let volume = comprimento * largura * altura;
alert("O volume do retângulo é: " + volume.toFixed(2));