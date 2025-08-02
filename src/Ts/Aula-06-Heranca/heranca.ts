class Funcionario {
    nome: string;
    salario: number;

    constructor(nome: string, salario: number) {
        this.nome = nome;
        this.salario = salario;
    }

    pagarImposto(taxa: number = 7.5) {
        console.log(`Funcionario: Pagando ${this.salario * taxa / 100} de imposto`)
    }
}

class Gerente extends Funcionario {

    pagarImposto(taxa: number = 7.5) {
        console.log(`Gerente: Pagando ${this.salario * taxa / 100} de imposto`)
    }
}

class Executivo extends Gerente {
    pagarImposto(taxa: number = 27.5) {
        console.log(`Executivo: Pagando ${this.salario * taxa / 100} de imposto`)
    }
}

const funcionario1: Funcionario = new Funcionario('Alexandre', 2500);
const funcionario2: Gerente = new Gerente("Lindice", 3800);
const funcionario3: Executivo = new Executivo('Lohoma', 8559);

funcionario1.pagarImposto();
funcionario2.pagarImposto();
funcionario3.pagarImposto()