//Technique pour identifier le type exact d’un objet dans une union grâce à une propriété spéciale.

type Cercle = { kind: "Cercle"; radius: number };
type Carre = { kind: "Carre"; side: number };

type Forme = Cercle | Carre;

function getArea(Forme: Forme) {
  if (Forme.kind === "Cercle") {
    return Math.PI * Forme.radius ** 2;
  } else {
    return Forme.side * Forme.side;
  }
}
