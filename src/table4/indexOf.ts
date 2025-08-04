//Retourne l'index de la première occurrence d'un élément, ou -1 si non trouvé.

const tabF: string[] = ["pomme", "banane", "orange", "pomme"];

console.log(tabF.indexOf("banane")); // 1
console.log(tabF.indexOf("pomme")); // 0 (première occurrence)
console.log(tabF.indexOf("kiwi")); // -1 (non trouvé)

// Recherche à partir d'un index spécifique 
console.log(tabF.indexOf("pomme", 1)); // 3 (cherche à partir de l'index 1)

//lastIndexOf Retourne l'index de la dernière occurrence d'un élément, ou -1 si non trouvé.

const numbers: number[] = [1, 2, 3, 2, 5];

console.log(numbers.lastIndexOf(2)); // 3 
console.log(numbers.lastIndexOf(1)); // 0
console.log(numbers.lastIndexOf(7)); // -1 

// Recherche en arrière à partir d'un index spécifique
console.log(numbers.lastIndexOf(2, 2)); // 1 (cherche en arrière depuis l'index 2)