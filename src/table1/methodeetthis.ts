
class Rectangle {
  largeur: number;
  hauteur: number;

  constructor(largeur: number, hauteur: number) {
    this.largeur = largeur;
    this.hauteur = hauteur;
  }

  //une methode une fonction définie à l’intérieur d’une classe. Elle peut accéder aux propriétés via this


  // Méthode normale
  calculerSurface(): number {
    return this.largeur * this.hauteur;
  }
}

const r = new Rectangle(5, 3);
console.log(r.calculerSurface()); // 15

//this fais reference a l'objet courant

//Quand on passe une méthode comme callback, on peut perdre la référence this.

const surface = r.calculerSurface;
surface(); // Erreur : `this` est `undefined`

//solution bind ou fonction fleche 
//bind permet de garder this quand on sort la methode 
const surfaceFix = r.calculerSurface.bind(r);
surfaceFix(); // OK



