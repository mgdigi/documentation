"use strict";
//Retourne l'index de la première occurrence d'un élément, ou -1 si non trouvé.
const tabF = ["pomme", "banane", "orange", "pomme"];
console.log(tabF.indexOf("banane")); // 1
console.log(tabF.indexOf("pomme")); // 0 (première occurrence)
console.log(tabF.indexOf("kiwi")); // -1 (non trouvé)
// Recherche à partir d'un index spécifique
console.log(tabF.indexOf("pomme", 1)); // 3 (cherche à partir de l'index 1)
