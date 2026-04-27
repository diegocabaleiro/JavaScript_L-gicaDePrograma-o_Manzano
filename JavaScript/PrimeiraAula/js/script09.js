alert("Calcula quantos dias você viveu")

var anos = parseInt(prompt("Digite quantos anos você tem"));
var meses = parseInt(prompt("Digite quantos meses de vida você tem"));
var dias = parseInt(prompt("Digite quantos dias você tem"));
var totalDias = (anos*365) + (meses*30) + dias;
alert("Você viveu: "+ totalDias + " dias");
