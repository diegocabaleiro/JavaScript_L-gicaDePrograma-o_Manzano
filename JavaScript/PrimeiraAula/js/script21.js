alert("Operações com quatro números");

let A = parseInt(prompt("Digite o valor de A:"));
let B = parseInt(prompt("Digite o valor de B:"));
let C = parseInt(prompt("Digite o valor de C:"));
let D = parseInt(prompt("Digite o valor de D:"));

// Adições
let somaAB = A + B;
let somaAC = A + C;
let somaAD = A + D;
let somaBC = B + C;
let somaBD = B + D;
let somaCD = C + D;

// Multiplicações
let multAB = A * B;
let multAC = A * C;
let multAD = A * D;
let multBC = B * C;
let multBD = B * D;
let multCD = C * D;

// Resultados
alert(
    "Resultados das Adições:\n" +
    A +" + "+ B +" = " + somaAB + "\n" +
    A +" + "+ C +" = " + somaAC + "\n" +
    A +" + "+ D +" = " + somaAD + "\n" +
    B +" + "+ C +" = " + somaBC + "\n" +
    B +" + "+ D +" = " + somaBD + "\n" +
    C +" + "+ D +" = " + somaCD + "\n\n" +
    
    "Resultados das Multiplicações:\n" +
    A +" x "+ B +" = " + multAB + "\n" +
    A +" x "+ C +" = " + multAC + "\n" +
    A +" x "+ D +" = " + multAD + "\n" +
    B +" x "+ C +" = " + multBC + "\n" +
    B +" x "+ D +" = " + multBD + "\n" +
    C +" x "+ D +" = " + multCD
);