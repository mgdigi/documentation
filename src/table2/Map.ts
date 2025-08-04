//une Map est une collection de paires clé-valeur, ordonnée et itérable, où les clés peuvent être de n’importe quel type (y compris des objets)
//Contrairement aux objets {}, les Map conservent l'ordre d'insertion et acceptent des clés non-string.

/*
set(cle, valeur)	Ajoute ou modifie une entrée
get(cle)	Récupère une valeur
has(cle)	Vérifie si une clé exireduceRightste
delete(cle)	Supprime une entrée
clear()	Supprime toutes les entrées
size	Nombre d’éléments
*/

const notes: Map<string, number> = new Map();

notes.set("Alice", 15);
notes.set("Bob", 18);

console.log(notes.get("Alice")); // 15
console.log(notes.has("Bob"));   // true
console.log(notes.size);         // 2

// iteration sur mapp
for (const [cle, valeur] of notes) {
  console.log(`${cle} a eu ${valeur}/20`);
}

// utilisationn avec des cles complexes 
type Utilisateur = { id: number; nom: string };

const userr1: Utilisateur = { id: 1, nom: "Fatou" };
const userr2: Utilisateur = { id: 2, nom: "Moussa" };

const sessions = new Map<Utilisateur, string>();

sessions.set(userr1, "connecté");
sessions.set(userr2, "hors ligne");

console.log(sessions.get(userr1)); // "connecté"
