//Utilisé dans une classe dérivée pour surcharger une méthode de la classe parente.
//Avec le mot-clé override, TypeScript valide qu’on remplace bien une méthode existante.



class Parent{

    nourir(){
        console.log("le parent nourit l'enfant");
    }
}

class Enfant extends Parent{
    //surcharger la methode du parent le modifier ! 
    override nourir(){
        console.log('tres reel ! ')
    }
}

const parentt  = new Parent();
parentt.nourir();

const enf = new Enfant();
enf.nourir();
