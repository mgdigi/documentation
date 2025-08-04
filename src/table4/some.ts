//Teste si au moins un élément du tableau passe le test d'une fonction. renvoie un boolean

[1, 2, 3].some(x => x > 2);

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