//Une interface définit un contrat : les propriétés et méthodes qu’un objet ou une classe doit implémenter, mais sans fournir de logique.

interface Person {
  name: string;
  age: number;
  speak(): void;
}

//Une classe concrète est une implémentation réelle. Elle peut avoir un constructeur, des méthodes,
//  des propriétés, et même implémenter une interface.
class Student implements Person {
  constructor(public name: string, public age: number) {}

  speak(): void {
    console.log(`${this.name} parle.`);
  }
}
