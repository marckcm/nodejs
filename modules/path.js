const { Console } = require('console');
const path = require('path')

// Basename -> apenas o nome do arquivo atual
console.log(path.basename(__filename));

// vai pegar o nome do diretorio atual
console.log(path.dirname(__filename));

// vai pegar a extenção do arquivo
console.log(path.extname(__filename));

// podemos criar um objeto path
console.log(path.parse(__filename));

// podemos juntar caminhos de arquivos
console.log(path.join(__dirname, 'test', 'foto.jpg'));

