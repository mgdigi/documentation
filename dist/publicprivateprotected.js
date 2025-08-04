"use strict";
//public : acces partout
//private : acces dans la classe seulement 
//protected : acces dans la class et sous-classe
//private
class Banque {
    constructor() {
        this.solde = 1000;
    }
    deposer(montant) {
        this.solde += montant;
    }
    afficherSolde() {
        console.log(this.solde);
    }
}
const compte = new Banque();
compte.deposer(200);
compte.afficherSolde();
//protected
class Animal {
    constructor(espece) {
        this.espece = espece;
    }
}
class Chien extends Animal {
    afficherEspece() {
        console.log(`Je suis un ${this.espece}`);
    }
}
const rex = new Chien("canidé");
rex.afficherEspece();
class Utilisateure {
    constructor(nom, motDePasse) {
        this.nom = nom;
        this.motDePasse = motDePasse;
    }
    afficherNom() {
        console.log(this.nom, this.motDePasse);
    }
}
