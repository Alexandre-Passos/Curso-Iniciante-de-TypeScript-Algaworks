"use strict";
function imprimirIdade(pessoa) {
    console.log("Função idade", pessoa.idade);
}
function imprimirPessoa(pessoa) {
    console.log("Função Pessoa", pessoa.idade);
}
var eu = { nome: 'Alexandre', idade: 21 };
imprimirIdade(eu);
imprimirPessoa(eu);
