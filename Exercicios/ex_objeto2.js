// Crie um array com 3 objetos, cada um representando uma pessoa com nome e idade.
const pessoas = [
    {nome: "Guilherme", idade: 20},
    {nome: "Yasmin", idade: 17},
    {nome: "Marcelane", idade: 38}
]
console.log(pessoas);
// Percorra o array e exiba apenas os nomes das pessoas com 18 anos ou mais.
pessoas
    .filter(pessoas => pessoas.idade >= 18)
    .forEach(pessoas => console.log(pessoas.nome))