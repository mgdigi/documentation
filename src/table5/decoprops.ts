/*
Fonctions spéciales attachées à des propriétés pour ajouter un
 comportement automatique. Utilisé notamment avec Angular ou les 
 bibliothèques de métaprogrammation.
*/

function logg(key: string) {
  console.log(`Propriété: ${key}`);
}

class Exemple {
  @logg
  nom: string = "Samba";
}
