"use strict";
/*
Un décorateur est une fonction spéciale qui peut être attachée à :

une classe

une propriété

une méthode

un paramètre

ou un accesseur

Il sert à ajouter, modifier ou intercepter le comportement d’un élément sans modifier son code directement.

⚠️ Les décorateurs doivent être activés avec experimentalDecorators dans le tsconfig.json :

*/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
//class
function Logger(constructor) {
    console.log("Classe instanciée :", constructor.name);
}
let Personne = class Personne {
    constructor(nom) {
        this.nom = nom;
    }
};
Personne = __decorate([
    Logger,
    __metadata("design:paramtypes", [String])
], Personne);
//methode
function LogExecution(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`Méthode appelée : ${propertyKey}`);
        return originalMethod.apply(this, args);
    };
}
class Calculatrice {
    addition(a, b) {
        return a + b;
    }
}
__decorate([
    LogExecution,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Number)
], Calculatrice.prototype, "addition", null);
const calc = new Calculatrice();
calc.addition(2, 3); // Affiche : Méthode appelée : addition
//propriete 
function ReadOnly(target, propertyKey) {
    Object.defineProperty(target, propertyKey, {
        writable: false
    });
}
class Config {
    constructor() {
        this.nomApp = "MonApp";
    }
}
__decorate([
    ReadOnly,
    __metadata("design:type", String)
], Config.prototype, "nomApp", void 0);
const config = new Config();
config.nomApp = "NouvelleApp"; // ❌ Ignoré (en mode strict)
//parametre
function InfoParam(target, methodName, parameterIndex) {
    console.log(`Paramètre décoré : ${methodName}, position ${parameterIndex}`);
}
class UtilisateurService {
    creerUtilisateur(nom) {
        console.log(`Création de ${nom}`);
    }
}
__decorate([
    __param(0, InfoParam),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UtilisateurService.prototype, "creerUtilisateur", null);
//accesseur
function LogAccesseur(target, propertyKey, descriptor) {
    const originalGetter = descriptor.get;
    descriptor.get = function () {
        console.log(`Accès à la propriété ${propertyKey}`);
        return originalGetter?.call(this);
    };
}
class Produit {
    constructor() {
        this._prix = 100;
    }
    get prix() {
        return this._prix;
    }
}
__decorate([
    LogAccesseur,
    __metadata("design:type", Object),
    __metadata("design:paramtypes", [])
], Produit.prototype, "prix", null);
const p = new Produit();
console.log(p.prix); // Affiche "Accès à la propriété prix"
