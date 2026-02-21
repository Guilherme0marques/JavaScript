const agora = new Date()
console.log(agora);

console.log("Ano", agora.getFullYear());
console.log("Mes",agora.getMonth());
console.log("Dia",agora.getDate());

const nascimento = new Date(2005, 3, 1)
console.log(nascimento);

console.log("Data formatada (BR)", nascimento.toLocaleDateString("pt-BR"));

