//Permettent de créer des fonctions réutilisables avec différents types

// Fonction générique de base
function identity<T>(value: T): T {
    return value;
}

let stringResult = identity<string>("Hello"); // string
let numberResult = identity<number>(42); // number
let boolResult = identity(true); // Type inféré automatiquement

// Fonction générique avec contraintes
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

let person = { nom: "Alice", nombre: 30, city: "Paris" };
let nom = getProperty(person, "nom"); // string
let nombre = getProperty(person, "nombre"); // number
// let invalid = getProperty(person, "height"); // ❌ Erreur !

// Fonction générique avec plusieurs types
function combine<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

let combined = combine("Hello", 42); // [string, number]

// Fonction générique avec contrainte d'interface
interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): T {
    console.log(`Length: ${item.length}`);
    return item;
}

logLength("Hello"); // ✅ string a une propriété length
logLength([1, 2, 3]); // ✅ array a une propriété length
// logLength(42); // ❌ number n'a pas de propriété length

// Classe générique
class Container<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    get(index: number): T | undefined {
        return this.items[index];
    }

    getAll(): T[] {
        return [...this.items];
    }
}

let stringContainer = new Container<string>();
stringContainer.add("Hello");
stringContainer.add("World");

let numberContainer = new Container<number>();
numberContainer.add(1);
numberContainer.add(2);