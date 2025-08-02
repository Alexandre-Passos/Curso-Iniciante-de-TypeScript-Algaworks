interface Pessoa {
    idade: number;
    sexo?: string; //? significa que não é obrigatorio
}


function imprimirIdade(pessoa: { idade: number }) {
    console.log("Função idade", pessoa.idade);

}

function imprimirPessoa(pessoa: Pessoa) {
    console.log("Função Pessoa", pessoa.idade)
}

const eu = { nome: 'Alexandre', idade: 21 };
imprimirIdade(eu);
imprimirPessoa(eu);