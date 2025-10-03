const path = require("path");

// BaseName
console.log(path.basename(__filename));

//Nome do Diretório atual
console.log(path.dirname(__filename));

//ex do arquivo
console.log(path.extname(__filename));

//cria um objeto path
console.log(path.parse(__filename));

//juntar caminhos de arquivos
console.log(path.join(__dirname, "test", "teste.html"));