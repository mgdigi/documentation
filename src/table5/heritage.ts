/*
Permet à un type/interface de réutiliser les propriétés d’un autre.
L'héritage permet à une classe d'étendre une autre classe et hériter de ses propriétés et méthodes.
*/

class Parent{
   protected  nom : string;
   protected prenom : string;

}

class Enfant1 extends Parent{
    private diplome : string;
}

class Enfant2 extends Parent{
    private profession : string
}