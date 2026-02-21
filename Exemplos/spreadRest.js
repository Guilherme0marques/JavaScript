let pessoa = {
    nome:"Guilherme",
    idade: 20,
    profissao: "Desenvolvedor"
}

const pessoa2 = {... pessoa}
pessoa2.idade = 21

console.log(pessoa2);

pessoa = {
    ...pessoa2,
    profissao: "Desenvolvedor Pleno",
    possuiCNH: true
}
console.log(pessoa);

const { nome, ...restante} = pessoa
console.log(nome);
console.log(restante);


