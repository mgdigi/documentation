/*
prend un tableau et le "réduit" à une seule valeur en appliquant une fonction à chaque élément.
array.reduce((accumulator, currentValue, index, array) => {
    // logique de transformation
    return nouvelleValeurAccumulator;
}, valeurInitiale);
*/

const tabR : number[]= [1, 2, 3, 4];

// Ce qui se passe étape par étape :
const sum = tabR.reduce((acc, current) => {
    console.log(`acc: ${acc}, current: ${current}, résultat: ${acc + current}`);
    return acc + current;
}, 0);


console.log(sum); 

//tranformet un objet en tableau

interface Etud {
    id: number;
    name: string;
    age: number;
}

const pep: Etud[] = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 35 }
];

// Créer un objet avec l'id comme clé
const pepById = pep.reduce((acc, Etud) => {
    acc[Etud.id] = Etud;
    return acc;
}, {} as Record<number, Etud>);

console.log(pepById);
// {
//   1: { id: 1, name: 'Alice', age: 25 },
//   2: { id: 2, name: 'Bob', age: 30 },
//   3: { id: 3, name: 'Charlie', age: 35 }
// }

