const { log } = require("console")
const readline = require("readline")
const leitor = readline.createInterface({
    input: process.stdin,
    output:process.stdout
})

leitor.question("Qual a sua idade? ", (idade) => {
    console.log("Sua idade é:", idade);

    if(idade > 18){
        console.log("Voce já pode tirar sua CNH!");
    }else {
        console.log("Voce não pode tirar sua CNH!");
        
    }
    
    leitor.close()
})