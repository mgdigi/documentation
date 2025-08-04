//Every :  Teste si tous les éléments du tableau passent le test d'une fonction.

//exemple sur un tableau
const everyExemple: number[] = [12, 2,5,6,8,32]


const numbSup1 = everyExemple.every(numb => numb > 22);
const numbSup2 = everyExemple.every(numb => numb > 1);

console.log(numbSup1) //false
console.log(numbSup2) //true

//exemple sur un oobjet

interface Apprenant{
  name :  string,
  age:  number
}

const people: Apprenant[] = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];

const allHaveNames = people.every(person => person.name.length > 0);
console.log(allHaveNames); //true

const allHave35 = people.every(person => person.age >= 35);
console.log(allHave35); //false


