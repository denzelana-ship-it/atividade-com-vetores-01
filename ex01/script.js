let numeros = [];
let somaPares = 0;


for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
    numeros[i] = numero;
}

for (let i = 0; i < 10; i++) {
    if (numeros[i] % 2 === 0) {
        somaPares = somaPares + numeros[i]; // Ou: somaPares += numeros[i];
    }
}

alert(`Vetor completo: ${numeros}\nSoma dos pares: ${somaPares}`);