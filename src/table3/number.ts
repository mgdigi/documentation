//c'est le type  pour les nombres (entiers, décimaux, négatifs, etc.)

// Déclarations basiques
let age: number = 25;
let price: number = 19.99;
let temperature: number = -5;
let scientific: number = 1.23e-4;

let num: number = 123.456;
console.log(num.toFixed(2)); // "123.46"
console.log(num.toString()); // "123.456"
console.log(parseInt("42")); // 42
console.log(parseFloat("3.14")); // 3.14

console.log(Number.isInteger(42)); // true
console.log(Number.isNaN(NaN)); // true
console.log(isFinite(Infinity)); // false

let infinity: number = Infinity;
let notANumber: number = NaN;