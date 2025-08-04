// Attribut que l’on ne peut plus modifier après l’avoir initialisé.

class Livre {
  readonly title: string;

  constructor(title: string) {
    this.title = title;
  }
  // this.title = "Autre"; ❌ Erreur
}