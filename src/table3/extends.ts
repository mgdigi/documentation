//Utilisé pour l'héritage et les contraintes

// Héritage de classe
class Animal {
    name: string;
    
    constructor(name: string) {
        this.name = name;
    }
    
    makeSound(): void {
        console.log("L'animal fait un bruit");
    }
}

class Dog extends Animal {
    breed: string;
    
    constructor(name: string, breed: string) {
        super(name); // Appel du constructeur parent
        this.breed = breed;
    }
    
    makeSound(): void {
        console.log("Woof! Woof!");
    }
    
    fetch(): void {
        console.log(`${this.name} va chercher la balle`);
    }
}

let myDog = new Dog("Rex", "Labrador");
myDog.makeSound(); // "Woof! Woof!"
myDog.fetch(); // "Rex va chercher la balle"

// Héritage d'interface
interface Shape {
    area(): number;
}

interface Colorable {
    color: string;
}

interface ColoredShape extends Shape, Colorable {
    // Hérite de area() et color
}

class Circle implements ColoredShape {
    constructor(public radius: number, public color: string) {}
    
    area(): number {
        return Math.PI * this.radius ** 2;
    }
}

// Extends avec les types conditionnels
type IsString<T> = T extends string ? true : false;

type Test1 = IsString<string>; // true
type Test2 = IsString<number>; // false

// Extends avec keyof pour extraire les clés
type PersonKeys = keyof { name: string; age: number; city: string }; // "name" | "age" | "city"

// Utility type avec extends
type Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};

interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}

type PublicUser = Pick<User, "id" | "name" | "email">; // Exclut password