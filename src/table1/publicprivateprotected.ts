//public : acces partout
//private : acces dans la classe seulement 
//protected : acces dans la class et sous-classe

//private
class Banque {
  private solde: number;

  constructor() {
    this.solde = 1000;
  }

  deposer(montant: number): void {
    this.solde += montant;
  }

  afficherSolde(): void {
    console.log(this.solde);
  }
}

const compte = new Banque();
compte.deposer(200);
compte.afficherSolde();

//protected
class Animal {
  protected espece: string;

  constructor(espece: string) {
    this.espece = espece;
  }
}

class Chien extends Animal {
  afficherEspece(): void {
    console.log(`Je suis un ${this.espece}`);
  }
}

const rex = new Chien("canidé");
rex.afficherEspece();   


class Utilisateure {
  constructor(
    public nom: string,
    private motDePasse: string
  ) {}

  afficherNom() {
    console.log(this.nom, this.motDePasse);
  }

}



