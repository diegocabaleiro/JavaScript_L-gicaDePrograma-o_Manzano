alert ("Volume de um cilindro");
let raio = parseFloat(prompt("Digite o raio da base do cilindro:"));
let altura = parseFloat(prompt("Digite a altura do cilindro:"));
let volume = (3.14*raio*raio) * altura;
alert("O volume do cilindro é: " + volume.toFixed(2));