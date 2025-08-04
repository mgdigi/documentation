//Crée un nouveau tableau avec tous les éléments qui passent le test d'une fonction (accepter  par le condition callback).

const tabN: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Filtrer les nombres pairs
const nPaires = tabN.filter(num => num % 2 === 0);
console.log(nPaires); 



// Avec des objets
interface UserF {
    id: number;
    name: string;
    active: boolean;
    age: number;
}

const users: UserF[] = [
    { id: 1, name: "Alice", active: true, age: 25 },
    { id: 2, name: "Bob", active: false, age: 30 },
    { id: 3, name: "Charlie", active: true, age: 35 }
];

const activeUsers = users.filter(user => user.active);
console.log(activeUsers);

const youngActiveUsers = users.filter(user => user.active && user.age < 30);
console.log(youngActiveUsers); 

