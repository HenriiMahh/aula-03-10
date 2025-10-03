const { Person } = require("./person");

require("./modules/path")

const person = new Person("Marcelo");
console.log(person.sayMyName());