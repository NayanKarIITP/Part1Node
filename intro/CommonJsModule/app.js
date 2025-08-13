require("./xyz.js");

const {calculateSum,x} = require("./sum");

// const {multiply} = require("./calculate");

// const data = require("./data.json");

// console.log(data);

z="This will not give error in CommonJS Module";

var name="Nmaste Node.js";
console.log(name);

var a=10;
var b=30;

calculateSum(a,b);

// multiply(a,b);

console.log(x);


console.log(globalThis===global);

