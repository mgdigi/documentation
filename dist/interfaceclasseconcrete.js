"use strict";
//Une interface définit un contrat : les propriétés et méthodes qu’un objet ou une classe doit implémenter, mais sans fournir de logique.
//Une classe concrète est une implémentation réelle. Elle peut avoir un constructeur, des méthodes,
//  des propriétés, et même implémenter une interface.
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    speak() {
        console.log(`${this.name} parle.`);
    }
}
