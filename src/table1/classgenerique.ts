/*
Les classes génériques en TypeScript permettent de créer des classes qui peuvent
fonctionner avec une variété de types, sans sacrifier la sécurité de type
*/

class Box<T> {
  private content: T;

  constructor(content: T) {
    this.content = content;
  }

  getContent(): T {
    return this.content;
  }
}
const stringBox = new Box<string>("Hello");
console.log(stringBox.getContent()); 

const numberBox = new Box<number>(42);
console.log(numberBox.getContent()); // 42

//avec plusieur type generique 
class Pair<K, V> {
  constructor(public key: K, public value: V) {}

  display(): string {
    return `${this.key}: ${this.value}`;
  }
}
const pair = new Pair<string, number>("Age", 25);
console.log(pair.display()); // "Age: 25"



 