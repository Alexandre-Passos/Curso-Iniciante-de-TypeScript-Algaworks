class Cliente {
    nome: string;
    idade: number;
    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        return `Olá meu nome é ${this.nome} e tenho ${this.idade} anos.`
    }
}
const pessoa1: Cliente = new Cliente('Alexandre', 21);
console.log(pessoa1.apresentar())