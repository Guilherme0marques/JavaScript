const pessoa = {
    nome: "Guilherme",
    idade: 20,
    profissao: "Desenvolvedor"
}

const {nome, idade} = pessoa
console.log(nome);
console.log(idade);

function saudacao({nome, idade}){
    console.log("Olá",nome)
    if(idade >= 18){
        console.log("Maior de idade");       
    }
}
saudacao(pessoa)
