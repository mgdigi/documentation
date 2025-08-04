//Vérifie si un objet est une instance d'une classe spécifique. renvoie un booleen

class Oiseau{
      vole(){
       console.log("l'oiseau vole !")
    }
}

class Poisson{
    nage(){
        console.log("le poisson nage ! ")
    }
}

function moveAnimal(animal : Oiseau | Poisson){
   if(animal instanceof  Oiseau){
      animal.vole
   }else{
    animal.nage
   }
}