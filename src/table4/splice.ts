//Permet de supprimer, remplacer ou ajouter des éléments :

const animals: string[] = ['chat', 'chien', 'oiseau', 'poisson', 'lapin'];

// Supprimer 2 éléments à partir de l'index 1
const removed = animals.splice(1, 2);
console.log(removed); // ['chien', 'oiseau']
console.log(animals); // ['chat', 'poisson', 'lapin']

// Ajouter des éléments à l'index 1 sans supprimer
const animals2: string[] = ['chat', 'poisson', 'lapin'];
animals2.splice(1, 0, 'chien', 'oiseau');
console.log(animals2); // ['chat', 'chien', 'oiseau', 'poisson', 'lapin']

// Remplacer des éléments
const animals3: string[] = ['chat', 'chien', 'oiseau', 'poisson'];
animals3.splice(1, 2, 'hamster', 'souris');
console.log(animals3); // ['chat', 'hamster', 'souris', 'poisson']

// Supprimer tous les éléments à partir d'un index
const animals4: string[] = ['chat', 'chien', 'oiseau', 'poisson'];
animals4.splice(2);
console.log(animals4); // ['chat', 'chien']

// Avec des index négatifs (compte depuis la fin)
const animals5: string[] = ['chat', 'chien', 'oiseau', 'poisson'];
animals5.splice(-2, 1, 'turtle'); // Remplace 'oiseau'
console.log(animals5); // ['chat', 'chien', 'turtle', 'poisson']
