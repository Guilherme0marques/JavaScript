// Crie uma função chamada calcularIMC que receba dois parâmetros: peso e altura.
// A função deve calcular o IMC utilizando a fórmula: IMC = peso / (altura * altura)

function calcularIMC(peso , altura) {
    let imc = peso / (altura * altura)
    return imc
}

let resultadoImc = calcularIMC(58, 1.67)
console.log("Seu IMC é:", resultadoImc)
