//La déstructuration permet d’extraire des valeurs d’un tableau ou d’un objet et de les affecter à des variables de manière simple et lisible.

//1- tableau
const fruitss : string[] = ["pomme", "banane", "orange"];

const [w, z, c] = fruits;

console.log(z); // "pomme"
console.log(w); // "banane"
console.log(c); // "orange"

//2- objet
const personnee : Record<"nom" | "age" | "pays", number | string> = {
  nom: "Ali",
  age: 30,
  pays: "Sénégal"
};

const { nom, age } = personne;

console.log(nom); // "Ali"
console.log(age); // 30

