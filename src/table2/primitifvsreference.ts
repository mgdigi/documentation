//type primitif  : sont des valeurs simples stockées directement dans la mémoire. quand on assigne une cariable de type primitif a une autre la valeur est copie 
//type reference : copie de l'adresse memoire quand on ass... la valeur change...

//exemple 

let a : number = 5
let b: number = a
//b prend le copie de la valeur de a 
b = 10

//la valeur n=de a reste toujour 5

console.log(a)
console.log(b)

// liste des types primitifs ?
/*
number ,
string,
boolean,
symbol,
bigint
undefined,
null
*/

//liste des types de references
/*
tableau
objet,
let fonction: () => void = () => console.log("Hello");
let date : Date;
let regex: RegExp
*/
// comportemment type reference
interface Personn {
    name:string;
    age: number;

}



let tableauA: number[] = [1, 2, 3];
let tableauB: number[] = tableauA;  // tableauB pointe vers le MÊME objet

tableauB.push(4);  // Modifie l'objet partagé

console.log(tableauA); // [1, 2, 3, 4] (modifié aussi !)
console.log(tableauB); // [1, 2, 3, 4]
console.log(tableauA === tableauB); // true (même référence)
// Types référence - Objets
let personne1: Personn = { name: "Alice", age: 25 };
let personne2: Personn = personne1;  // Partage la même référence

personne2.age = 26;  // Modifie l'objet partagé

console.log(personne1.age); // 26 (modifié !)
console.log(personne2.age); // 26

// Créer un nouvel objet avec les mêmes valeurs
let personne3: Personn = { name: "Alice", age: 25 };
console.log(personne1 === personne3); // false (références différentes)
console.log(personne1.name === personne3.name); // true (valeurs primitives identiques)

