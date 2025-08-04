// Le type pour les chaînes de caractères
// Déclarations
let libelle: string = "Alice";
let message: string = 'Hello world';
let template: string = `Bonjour ${libelle}`; // Template literal

// Méthodes courantes
let text: string = "  TypeScript  ";
console.log(text.length); // 14
console.log(text.trim()); // "TypeScript"
console.log(text.toUpperCase()); // "  TYPESCRIPT  "
console.log(text.toLowerCase()); // "  typescript  "
console.log(text.includes("Script")); // true
console.log(text.startsWith("Type")); // false (à cause des espaces)
console.log(text.endsWith("pt  ")); // true

// Manipulation
let sentence: string = "JavaScript et TypeScript";
console.log(sentence.split(" ")); // ["JavaScript", "et", "TypeScript"]
console.log(sentence.replace("JavaScript", "JS")); // "JS et TypeScript"
console.log(sentence.substring(0, 10)); // "JavaScript"
console.log(sentence.charAt(0)); // "J"

// Template literals avancés
let user = { libelle: "Bob", age: 30 };
let bio: string = `
    Nom: ${user.libelle}
    Âge: ${user.age}
    Majeur: ${user.age >= 18 ? 'Oui' : 'Non'}
`;