// importação da classe e add a uma variavel gerando um objeto
// const {Person} = require("./person");

// importa o dot env
const dotenv = require("dotenv");
const connectToDatabase = require("./src/database/conect");

// importa o path.js apenas importar um aqrquivo onde mostra todos dados das
// informações de pasta para ver so tirar o comentario abaixo ctrl+;
// require('./modules/path')

// importa o arquivo fs.js que cria pastas e arquivos
// require('./modules/fs')

// importa o arquivo http que executa um servidor http
// require('./modules/http');

dotenv.config();

// faz a conexão com o banco de dados criado em database.js
connectToDatabase();

//criando o primeiro end point
// importa o arquivo express.js cria um servidor mais descomplicado
require("./modules/express");

// atribuindo um nome no objeto
// const person = new Person('Marcelo')

// mostra no terminal a saudação
// console.log(person.sayMyName());
