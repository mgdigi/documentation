//Permettent de restreindre la valeur d’une variable à des valeurs exactes.

type Direction = "gauche" | "droite" | "haut" | "bas";

function bouger(dir: Direction) {
  console.log("Je vais vers", dir);
}

bouger("haut");    // ✅
bouger("centre");  // ❌
