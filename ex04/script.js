let original = [];
let semDuplicatas = [];
let totalUnicos = 0;

for (let i = 0; i < 10; i++) {
    let numero = parseInt(prompt(`Digite o ${i + 1}º número:`));
    original[i] = numero;
}

for (let i = 0; i < 10; i++) {
    let jaExiste = false;
   
    for (let j = 0; j < totalUnicos; j++) {
        if (original[i] === semDuplicatas[j]) {
            jaExiste = true;
        }
    }

    if (jaExiste === false) {
        semDuplicatas[totalUnicos] = original[i];
        totalUnicos = totalUnicos + 1;
    }
}

alert(`Vetor Original: ${original}\nVetor sem Duplicatas: ${semDuplicatas}`);