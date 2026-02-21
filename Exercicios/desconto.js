// Crie um array com preços de produtos. 
// Use map para aplicar 10% de desconto em cada um e mostre os preços com desconto.

let precos = [150, 250, 350]
let precoDesconto = precos.map((preco) =>{
    return preco * 0.9
})
console.log(precoDesconto);


