function calcular(num1, num2, operacao){
    return operacao(num1, num2)
}

function soma(num1, num2,){
    return num1 + num2
}

function divisao(num1, num2){
    return num1 / num2
}

const resultadoSoma = calcular(8, 4, soma)
const resultadoDivisao = calcular(50, 5, divisao)
console.log("Resultado da soma:", resultadoSoma)
console.log("Resultado divisão", resultadoDivisao )
