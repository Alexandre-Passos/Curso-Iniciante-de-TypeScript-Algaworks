const notasAlunos: number[] = [10, 9, 5, 2, 8];

for (let i in notasAlunos) {
    console.log("Valores:", i);
}

let acumulador: number = 0;
for (let soma of notasAlunos) {

    console.log("Soma->", acumulador += soma);
}
