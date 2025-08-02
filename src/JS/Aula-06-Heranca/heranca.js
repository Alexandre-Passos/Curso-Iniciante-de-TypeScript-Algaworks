"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Funcionario = /** @class */ (function () {
    function Funcionario(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }
    Funcionario.prototype.pagarImposto = function (taxa) {
        if (taxa === void 0) { taxa = 7.5; }
        console.log("Funcionario: Pagando ".concat(this.salario * taxa / 100, " de imposto"));
    };
    return Funcionario;
}());
var Gerente = /** @class */ (function (_super) {
    __extends(Gerente, _super);
    function Gerente() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Gerente.prototype.pagarImposto = function (taxa) {
        if (taxa === void 0) { taxa = 7.5; }
        console.log("Gerente: Pagando ".concat(this.salario * taxa / 100, " de imposto"));
    };
    return Gerente;
}(Funcionario));
var Executivo = /** @class */ (function (_super) {
    __extends(Executivo, _super);
    function Executivo() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Executivo.prototype.pagarImposto = function (taxa) {
        if (taxa === void 0) { taxa = 27.5; }
        console.log("Executivo: Pagando ".concat(this.salario * taxa / 100, " de imposto"));
    };
    return Executivo;
}(Gerente));
var funcionario1 = new Funcionario('Alexandre', 2500);
var funcionario2 = new Gerente("Lindice", 3800);
var funcionario3 = new Executivo('Lohoma', 8559);
funcionario1.pagarImposto();
funcionario2.pagarImposto();
funcionario3.pagarImposto();
