let a = Number(prompt("Digite o primeiro valor:"));
let b = Number(prompt("Digite o segundo valor:"));

// troca
let temp = a;
a = b;
b = temp;

alert("Valores trocados: A = " + a + " | B = " + b);