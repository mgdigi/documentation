/*
Une classe contient :
    • des attributs (valeurs)
    • des méthodes (fonctions liées à l’objet)
*/

class Car {
  brand: string;

  constructor(brand: string) {
    this.brand = brand;
  }

  drive(): void {
    console.log(`${this.brand} roule`);
  }
}

const voiture = new Car("Toyota");
voiture.drive(); // Toyota roule