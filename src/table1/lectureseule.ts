//marquer un attribut comme en lecture seule dans une interface grâce au mot-clé readonly. 
// Cela signifie que cet attribut ne pourra pas être modifié après son initialisation.

interface OnlyRead {
  readonly id: number;
  nom: string;
}

const user: OnlyRead = {
  id: 1,
  nom: "Mohamed"
};

user.nom = "Ali";      
user.id = 2;   

/*
readonly dans une interface ne garantit pas l’immuabilité profonde (seulement l’attribut en lui-même).

Il peut être combiné avec des tableaux ou objets, mais leurs éléments internes peuvent rester modifiables :

interface Data {
  readonly chiffres: number[];
}

const d: Data = { chiffres: [1, 2, 3] };
d.chiffres.push(4); // ✅ possible : l’array est modifiable, mais on ne peut pas remplacer `chiffres`
d.chiffres = [9];   // ❌ erreur


*/

