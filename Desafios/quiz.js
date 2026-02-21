const readline = require("readline")
const lt = readline.createInterface({
    input: process.stdin,
    output:process.stdout
})

console.log("Bem vindo ao Quiz de JoJo's Bizarre Adventure!")
let acertos = 0

lt.question("Qual o protagonista da parte 2?\n(a) DIO\n(b) Joseph\n(c) Jotaro\n>", (resposta1) => {
    if(resposta1 == "b"){
        acertos++ 
    }
    lt.question("Qual o sistema de poder utilizado nas partes 1 e 2?\n(a) Stand\n(b) Stell Ball\n(c) Hamon\n>", (respota2) =>{
        if(respota2 == "c"){
            acertos++
        }
       lt.question("Como se chama o Stand do Giorno?\n(a) Za Warudo\n(b) Star Platinum\n(c) Golden experience\n>", (resposta3) =>{
            if(resposta3 == "c"){
                acertos++
            }
            
            if(acertos == 3){
                console.log("Voce acertou 3 perguntas");
            } else if(acertos == 2){
                console.log("Voce acertou 2 perguntas");
            }else if(acertos == 1){
                console.log("Voce acertou 1 pergunta");          
            }else if(acertos == 0){
                console.log("Voce não acertou nenhuma pergunta");         
            }
       
            lt.close()
        }) 
    }) 
})