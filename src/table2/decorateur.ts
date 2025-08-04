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

//class
function Logger(constructor: Function) {
  console.log("Classe instanciée :", constructor.name);
}

@Logger
class Personne {
  constructor(public nom: string) {}
}

//methode
function LogExecution(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Méthode appelée : ${propertyKey}`);
    return originalMethod.apply(this, args);
  };
}

class Calculatrice {
  @LogExecution
  addition(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculatrice();
calc.addition(2, 3); // Affiche : Méthode appelée : addition

//propriete 
function ReadOnly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false
  });
}

class Config {
  @ReadOnly
  nomApp: string = "MonApp";
}

const config = new Config();
config.nomApp = "NouvelleApp"; // ❌ Ignoré (en mode strict)

//parametre
function InfoParam(
  target: any,
  methodName: string,
  parameterIndex: number
) {
  console.log(`Paramètre décoré : ${methodName}, position ${parameterIndex}`);
}

class UtilisateurService {
  creerUtilisateur(@InfoParam nom: string) {
    console.log(`Création de ${nom}`);
  }
}

//accesseur
function LogAccesseur(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalGetter = descriptor.get;

  descriptor.get = function () {
    console.log(`Accès à la propriété ${propertyKey}`);
    return originalGetter?.call(this);
  };
}

class Produit {
  private _prix = 100;

  @LogAccesseur
  get prix() {
    return this._prix;
  }
}

const p = new Produit();
console.log(p.prix); // Affiche "Accès à la propriété prix"

