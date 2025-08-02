// criação da classe pessoa que vai receber nome e mandar uma mensagem

class Person {
    constructor(name) {
        this.name = name;
    }

    sayMyName() {
        return `My name is ${this.name}!`;
    }
}

// exportação da classe para outros arquivos
module.exports = {
    Person,
}