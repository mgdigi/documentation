//le connstructor est une méthode spéciale appelée automatiquement lors de la création d’une instance d'une classe 
class Personnes {

  nom: string;

  //contructeur publique 
  constructor(nom: string) {
    this.nom = nom;
  }


}

//utilisation 

const p1 = new Personnes("Ali");
console.log(p1.nom); // "Ali"

class Apprenant{

    ref: string;
    promotion: string;
    annee: string;
    effectif: number;

    private static instance : Apprenant;
    //Un constructeur privé est un constructeur qui ne peut être appelé que depuis l’intérieur de la classe elle-même.
    //Cela empêche toute instanciation directe avec new depuis l’extérieur.

    //constructeur privé

    /*
    Le constructeur privé est souvent utilisé dans des design patterns comme le singleton,
    où on veut garantir qu’une classe ne peut être instanciée qu’une seule fois.
    */

    public static getInstance() : Apprenant{
        if(!Apprenant.instance){
            Apprenant.instance = new Apprenant()
        }
        return Apprenant.instance;
    }

    constructor(ref:string = '', promotion: string = '', annee: string = '', effectif: number = 0){
        this.ref = ref;
        this.promotion = promotion;
        this.annee = annee;
        this.effectif = effectif;
    }

}

const a1 = Apprenant.getInstance();
const a2 = Apprenant.getInstance();

console.log(a1 === a2);