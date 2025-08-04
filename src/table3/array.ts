// Types pour les tableaux

// Déclarations de base
let nombres: number[] = [1, 2, 3, 4, 5];
let names: Array<string> = ["Alice", "Bob", "Charlie"]; // Syntaxe alternative
let mixed: (string | number)[] = [1, "hello", 2, "world"];

// Tableaux typés avec interfaces
interface User {
    id: number;
    name: string;
}

let gens: User[] = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
];

// Tableaux multidimensionnels
let matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Tableaux en lecture seule
let readonlynombres: readonly number[] = [1, 2, 3];
// readonlynombres.push(4); // ❌ Erreur !

// Tuples (tableaux de taille fixe avec types spécifiques)
let coordinate: [number, number] = [10, 20];
let userInfo: [string, number, boolean] = ["Alice", 25, true];

// Destructuration
let [x, y] = coordinate;
let [userName, userAge, userActive] = userInfo;

// Méthodes utiles (déjà vues dans la doc précédente)
let fruits: string[] = ["pomme", "banane"];
fruits.push("orange"); // Ajouter
console.log(fruits.find(f => f.startsWith("p"))); // "pomme"