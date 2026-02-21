//O desafio consiste em contar quantos números pares e quantos números ímpares existem entre 0 e 100.

let totalPares = 0
let totalImpares = 0

// for(contador = 0; contador <= 100; contador++){
//     if(contador % 2 ==+ 0){
//         totalPares++
//     } else {
//         totalImpares++
//     }
// }
// console.log("Total de números pares:", totalPares)
// console.log("Total de numeros impares", totalImpares)


// usando do while
let contador = 0

do {
    if(contador % 2 === 0){
        totalPares++
    } else {
        totalImpares++
    }
    contador++
} while (contador <= 100)
    console.log("numero pares:", totalPares)
    console.log("numoros imapares", totalImpares)
