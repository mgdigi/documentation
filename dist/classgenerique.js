"use strict";
//une classe générique permet de créer des classes flexibles et réutilisables en travaillant avec des types
//  dynamiques tout en conservant la sécurité de type.
class Box {
    constructor(content) {
        this.content = content;
    }
    getContent() {
        return this.content;
    }
}
//utilisation 
const stringBox = new Box("Hello");
console.log(stringBox.getContent()); // "Hello"
const numberBox = new Box(42);
console.log(numberBox.getContent()); // 42
//avec plusieur type generique 
class Pair {
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
    display() {
        return `${this.key}: ${this.value}`;
    }
}
const pair = new Pair("Age", 25);
console.log(pair.display()); // "Age: 25"
class Repository {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
