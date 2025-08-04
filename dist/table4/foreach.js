"use strict";
//Exécute une fonction pour chaque élément du tableau.
const colors = ["rouge", "vert", "bleu"];
// Syntaxe basique
colors.forEach((color, index) => {
    console.log(`${index}: ${color}`);
});
// 0: rouge
// 1: vert
// 2: bleu
// Avec fonction nommée
function printColorInfo(color, index, array) {
    console.log(`Couleur ${color} à l'index ${index} sur ${array.length} total`);
}
colors.forEach(printColorInfo);
