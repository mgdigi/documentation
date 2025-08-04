/*
Une interface peut hériter d’une ou plusieurs interfaces.
*/

interface Ecole {
  class: string;
}

interface Employe extends Ecole {
  salaire: number;
}
