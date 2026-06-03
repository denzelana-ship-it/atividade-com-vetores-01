let lista =[];

for(let i = 0; i < 10; i++){
    let numero = parseInt(prompt(`Digite o ${i + 1}º número inteiro`));
    lista[i] = numero;
}

let busca = parseInt(prompt("Digite o numero que deseja verificar quantas vezes aparece:"));
let contador = 0;

for(let i = 0; i < 10; i++){
    if(lista[i] === busca){
        contador = contador + 1;
    }
}
alert(`O número ${busca} aparece ${contador} vezes no vetor.`)