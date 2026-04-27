alert("Calculo da quantidade de combustivel para uma viagem")
let tempo = parseFloat(prompt("Digite o tempo gasto na viagem (em horas):"));
let velocidade = parseFloat(prompt("Digite a velocidade média durante a viagem (em km/h):"));
let distancia = tempo * velocidade;
let consumo = distancia / 12;
alert("A quantidade de combustível necessária para a viagem é: " + consumo.toFixed(2) + " litros");