"use strict";
/*
prend un tableau et le "réduit" à une seule valeur en appliquant une fonction à chaque élément.
array.reduce((accumulator, currentValue, index, array) => {
    // logique de transformation
    return nouvelleValeurAccumulator;
}, valeurInitiale);
*/
const tabR = [1, 2, 3, 4];
// Ce qui se passe étape par étape :
const sum = tabR.reduce((acc, current) => {
    console.log(`acc: ${acc}, current: ${current}, résultat: ${acc + current}`);
    return acc + current;
}, 0);
console.log(sum);
