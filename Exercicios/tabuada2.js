// Peça um número ao usuário e mostre a tabuada dele de 1 a 10.

const readline = require("readline")
const leitor = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})


console.log("Bem vindo ao gerador de tabuada!");
leitor.question("Digite o número desejado\n",(numero) =>{
    for(numeroTabuada = 1; numeroTabuada <= 10; numeroTabuada++){
        console.log(numero + "x" + numeroTabuada + "=" + (numero * numeroTabuada))
        leitor.close()
    } 
})

