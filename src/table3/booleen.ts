//Le type pour les valeurs vraies ou fausses
// Déclarations
let isActive: boolean = true;
let isCompleted: boolean = false;

// Valeurs truthy/falsy
let truthyValues = [true, 1, "hello", [], {}];
let falsyValues = [false, 0, "", null, undefined, NaN];

// Conversions
console.log(Boolean(1)); // true
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean("hello")); // true

// Opérateurs logiques
let a: boolean = true;
let b: boolean = false;
console.log(a && b); // false (ET)
console.log(a || b); // true (OU)
console.log(!a); // false (NON)

// Utilisation pratique
function canVote(age: number): boolean {
    return age >= 18;
}

function isValidEmail(email: string): boolean {
    return email.includes("@") && email.includes(".");
}