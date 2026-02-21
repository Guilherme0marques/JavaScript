// Crie um array com idades. 
// Use filter para retornar apenas as idades maiores ou iguais a 18 e exiba o resultado.

let idades = [18, 12, 43, 7, 10, 21]

const idadeMaiores = idades.filter((idades) => {
    return idades >= 18
})
console.log(idadeMaiores);
