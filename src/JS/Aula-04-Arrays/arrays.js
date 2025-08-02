"use strict";
var notasAlunos = [10, 9, 5, 2, 8];
for (var i in notasAlunos) {
    console.log("Valores:", i);
}
var acumulador = 0;
for (var _i = 0, notasAlunos_1 = notasAlunos; _i < notasAlunos_1.length; _i++) {
    var soma = notasAlunos_1[_i];
    console.log("Soma->", acumulador += soma);
}
