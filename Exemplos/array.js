const frutas = ["Uva", "Banana", "Morango"]

// console.log(frutas);
// console.log("Quantidade de frutas", frutas.length);


// frutas.push("Ababate")
// console.log(frutas);

// console.log("Quantidade de frutas depois de receber Abacate",frutas.length);

// frutas.splice(1,2)
// console.log(frutas);

for(i = 0; i < frutas.length; i++)    
frutas.forEach((valor, indice) => {
    console.log(indice, valor);
    
    })
    
for(const fruta of frutas){
    console.log("Fruta da vez",fruta);
    
}
    
    
