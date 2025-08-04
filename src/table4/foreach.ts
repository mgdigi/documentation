//Exécute une fonction pour chaque élément du tableau.

const colors: string[] = ["rouge", "vert", "bleu"];

// Syntaxe basique
colors.forEach((color, index) => {
    console.log(`${index}: ${color}`);
});
// 0: rouge
// 1: vert
// 2: bleu

// Avec fonction nommée
function printColorInfo(color: string, index: number, array: string[]) {
    console.log(`Couleur ${color} à l'index ${index} sur ${array.length} total`);
}

colors.forEach(printColorInfo);

//map retorune un nouveau tableau avec les elements 
const result = [1, 2, 3].map(x => x * 2); // [2, 4, 6]
