const frutas = ["maçã", "banana", "uva"]

const maisFrutas = ["morango", "kiwi", "manga"]

const clone = [... frutas]

const todasFrutas = [... frutas, ...maisFrutas]

frutas.push("pitanga")
console.log(frutas);
console.log(maisFrutas);
console.log(clone);
console.log(todasFrutas);



