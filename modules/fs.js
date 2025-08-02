// cria deleta e escreve arquivos
const { error } = require("console");
const fs = require("fs");
// cria pastas e da informações de diretorios e aquivos
const path = require("path");

// cria uma pasta teste dentro de modulos
fs.mkdir(path.join(__dirname, "/teste"), (error) => {
  if (error) {
    return console.log("Erro", error);
  }

  console.log("Pasta criada com sucesso!");
});

// para criar um arquivo dentro da pasta teste
fs.writeFile(
  path.join(__dirname, "/teste", "teste.txt"),
  "hello Node!",
  (error) => {
    if (error) {
      return console.log("Erro: ", error);
    }
    console.log("arquivo criado com sucesso");

    // permite add informações a um arquivo

    fs.appendFile(
      path.join(__dirname, "/teste", "teste.txt"),
      "Hello Word!",
      (error) => {
        if (error) {
          return console.log("Erro: ", error);
        }
        console.log("arquivo addicinado com sucesso");
      }
    );

    // ler o arquivo

    fs.readFile(
      path.join(__dirname, "/teste", "teste.txt"),
      "utf8",
      (error, data) => {
        if (error) {
          return console.log("Erro: ", error);
        }
        console.log(data);
      }
    );
  }
);
