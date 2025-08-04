/*
Une abstract class peut contenir :

des méthodes abstraites (sans implémentation)

des méthodes concrètes (avec code)

des propriétés avec ou sans valeurs

une classe enfant doit implementer les methodes abstraites 
*/

abstract class Animal2 {
  abstract parler(): void;

  dormir(): void {
    console.log("L'animal dort");
  }
}


//Une interface définit la structure d’un objet, sans implémentation. une interface contient que des methodes abstraites
//une class peut implementer ll'interface !

/*
Utilise une interface quand tu veux seulement définir un contrat (forme d'objet).

Utilise une classe abstraite quand tu veux partager du code commun entre plusieurs classes.
*/


