"use strict";
var quantidade = 20;
//quantidade = 'qualquer'; - não compila!
var x = [1, 2, null];
//x[0] = true; -> Não compila!
// Contextual Typing
window.onmousedown = function (event) {
    console.log(event.button); //OK
    //console.log(event.button); Não compila!
};
