//Retourne les clés d’un type comme union de littéraux.

interface keye {
  id: number;
  nom: string;
}

type CleUtilisateur = keyof keye; // "id" | "nom"
