"use strict";
// la méthode .fill() permet de remplir un tableau avec une valeur spécifique.
const filled = new Array(3).fill("TS");
console.log(filled); // ["TS", "TS", "TS"]
//.fill() modifie le tableau en place (il ne crée pas un nouveau tableau).
//Si la valeur est un objet, chaque case contiendra la même référence
const obj = { x: 5 };
const tab = new Array(4).fill(obj);
tab[2].x = 88;
console.log(tab);
