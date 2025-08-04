//Utilise ? pour rendre une propriété ou méthode optionnelle.

interface Optionnelle {
  nom: string;
  description?: string;
  calculerPrix?(): number;
}
