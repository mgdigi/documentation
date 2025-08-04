"use strict";
//type primitif  : sont des valeurs simples stockées directement dans la mémoire. quand on assigne une cariable de type primitif a une autre la valeur est copie 
//type reference : copie de l'adresse memoire quand on ass... la valeur change...
//exemple 
let a = 5;
let b = a;
//b prend le copie de la valeur de a 
b = 10;
//la valeur n=de a reste toujour 5
console.log(a);
console.log(b);
let tableauA = [1, 2, 3];
let tableauB = tableauA; // tableauB pointe vers le MÊME objet
tableauB.push(4); // Modifie l'objet partagé
console.log(tableauA); // [1, 2, 3, 4] (modifié aussi !)
console.log(tableauB); // [1, 2, 3, 4]
console.log(tableauA === tableauB); // true (même référence)
// Types référence - Objets
let personne1 = { name: "Alice", age: 25 };
let personne2 = personne1; // Partage la même référence
personne2.age = 26; // Modifie l'objet partagé
console.log(personne1.age); // 26 (modifié !)
console.log(personne2.age); // 26
// Créer un nouvel objet avec les mêmes valeurs
let personne3 = { name: "Alice", age: 25 };
console.log(personne1 === personne3); // false (références différentes)
console.log(personne1.name === personne3.name); // true (valeurs primitives identiques)
