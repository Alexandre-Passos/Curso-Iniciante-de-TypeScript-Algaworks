//Boolean (verdadeiro ou falso)
const verdade: boolean = true;

//Number (número inteiro ou decimal)
const idade: number = 20;
const valor: number = 20.21;

//String (texto)
const nome: string = 'Ale';

//Template String (interpolação com `${}`)
const nomeMasc: string = `${nome.toUpperCase()}`;

//Array (lista de valores do mesmo tipo)
const notas: number[] = [10, 2, 8];
const alunos: string[] = ['Drex', 'João', 'Silva'];

//Tupla (estrutura com tipos fixos e posição definida)
const professores: [string, number, string] = ['História', 20, 'Rozangella'];

//Enum (coleção de constantes nomeadas)
enum Cor { Verde, Amarelo, Azul }
const corDeParede: Cor = Cor.Verde;

//Any (permite qualquer valor)
let qualquerValor: any = 10;
qualquerValor = 'Texto';
qualquerValor = { objeto: true };

//Unknown (tipo mais seguro que any; exige checagem antes de usar)
let dadoDesconhecido: unknown = 'Ale';
if (typeof dadoDesconhecido === 'string') {
    console.log(dadoDesconhecido.toUpperCase());
}

//Union Type (aceita múltiplos tipos)
let resultado: string | number = 'Aprovado';
resultado = 100;

//Literal Type (define valores fixos permitidos)
let nivel: 'iniciante' | 'intermediário' | 'avançado' = 'iniciante';

//Never (funções que não retornam, ex: erro ou loop infinito)
function erroFatal(msg: string): never {
    throw new Error(msg);
}

//Void (funções que não retornam valor)
function logMensagem(msg: string): void {
    console.log(`Mensagem: ${msg}`);
}

//Object (qualquer objeto — não aceita tipos primitivos)
let objetoGenerico: object = { chave: 'valor' };

//Function (qualquer função genérica)
let operacao: Function;
operacao = () => console.log('Executando...');

//Null (ausência intencional de valor)
let valorAusente: null = null;

//Undefined (variável declarada mas sem valor atribuído)
let valorIndefinido: undefined = undefined;

//Readonly (impede alterações em valores após definição)
const numerosFixos: ReadonlyArray<number> = [1, 2, 3];

//Record (mapeia chaves fixas para valores de um tipo)
type Status = 'aprovado' | 'reprovado' | 'pendente';
const resultadoAlunos: Record<string, Status> = {
    Drex: 'aprovado',
    João: 'pendente',
    Silva: 'reprovado'
};

//Type Alias (define tipos personalizados)
type Aluno = {
    nome: string;
    idade: number;
    aprovado: boolean;
};

const aluno1: Aluno = {
    nome: 'Carlos',
    idade: 18,
    aprovado: true
};

//Interface (estrutura de tipo para objetos, com possibilidade de extensão)
interface Professor {
    nome: string;
    disciplina: string;
    ativo: boolean;
}

const prof: Professor = {
    nome: 'Rozangella',
    disciplina: 'História',
    ativo: true
};

//Type Assertion (força um tipo específico para valores desconhecidos)
let valorDesconhecido: unknown = 'ale';
let tamanho = (valorDesconhecido as string).length;

