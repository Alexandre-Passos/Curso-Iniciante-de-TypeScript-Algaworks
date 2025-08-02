"use strict";
//Boolean (verdadeiro ou falso)
var verdade = true;
//Number (número inteiro ou decimal)
var idade = 20;
var valor = 20.21;
//String (texto)
var nome = 'Ale';
//Template String (interpolação com `${}`)
var nomeMasc = "".concat(nome.toUpperCase());
//Array (lista de valores do mesmo tipo)
var notas = [10, 2, 8];
var alunos = ['Drex', 'João', 'Silva'];
//Tupla (estrutura com tipos fixos e posição definida)
var professores = ['História', 20, 'Rozangella'];
//Enum (coleção de constantes nomeadas)
var Cor;
(function (Cor) {
    Cor[Cor["Verde"] = 0] = "Verde";
    Cor[Cor["Amarelo"] = 1] = "Amarelo";
    Cor[Cor["Azul"] = 2] = "Azul";
})(Cor || (Cor = {}));
var corDeParede = Cor.Verde;
//Any (permite qualquer valor)
var qualquerValor = 10;
qualquerValor = 'Texto';
qualquerValor = { objeto: true };
//Unknown (tipo mais seguro que any; exige checagem antes de usar)
var dadoDesconhecido = 'Ale';
if (typeof dadoDesconhecido === 'string') {
    console.log(dadoDesconhecido.toUpperCase());
}
//Union Type (aceita múltiplos tipos)
var resultado = 'Aprovado';
resultado = 100;
//Literal Type (define valores fixos permitidos)
var nivel = 'iniciante';
//Never (funções que não retornam, ex: erro ou loop infinito)
function erroFatal(msg) {
    throw new Error(msg);
}
//Void (funções que não retornam valor)
function logMensagem(msg) {
    console.log("Mensagem: ".concat(msg));
}
//Object (qualquer objeto — não aceita tipos primitivos)
var objetoGenerico = { chave: 'valor' };
//Function (qualquer função genérica)
var operacao;
operacao = function () { return console.log('Executando...'); };
//Null (ausência intencional de valor)
var valorAusente = null;
//Undefined (variável declarada mas sem valor atribuído)
var valorIndefinido = undefined;
//Readonly (impede alterações em valores após definição)
var numerosFixos = [1, 2, 3];
var resultadoAlunos = {
    Drex: 'aprovado',
    João: 'pendente',
    Silva: 'reprovado'
};
var aluno1 = {
    nome: 'Carlos',
    idade: 18,
    aprovado: true
};
var prof = {
    nome: 'Rozangella',
    disciplina: 'História',
    ativo: true
};
//Type Assertion (força um tipo específico para valores desconhecidos)
var valorDesconhecido = 'ale';
var tamanho = valorDesconhecido.length;
