//Rest Params avec nombre variable de parametre 

function calculerSomme(...nombres : number[]){
    return nombres.reduce((total, nombre) => total + nombre, 0);
}

//avec des parametres fixes plus variable 

function creerMessage(prefixe: string, ...mots: string[]): string {
  return `${prefixe}: ${mots.join(' ')}`;
}

// console.log(creerMessage("Erreur", "Base", "de", "données"));  

// Types spécifiques avec Rest Parameters


interface Users {
  id: number;
  nom: string;
}

function ajouterUtilisateurs(admin: Users, ...utilisateurs: Users[]): Users[] {
  console.log(`Admin: ${admin.nom}`);
  console.log(`Ajout de ${utilisateurs.length} utilisateurs`);
  
  return [admin, ...utilisateurs];
}

const admin: Users = { id: 1, nom: "Alice" };
const user1: Users = { id: 2, nom: "Bob" };
const user2: Users = { id: 3, nom: "Charlie" };

const tousLesUtilisateurs = ajouterUtilisateurs(admin, user1, user2);
console.log(tousLesUtilisateurs);