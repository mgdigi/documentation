"use strict";
//Rest Params avec nombre variable de parametre 
function calculerSomme(...nombres) {
    return nombres.reduce((total, nombre) => total + nombre, 0);
}
//avec des parametres fixes plus variable 
function creerMessage(prefixe, ...mots) {
    return `${prefixe}: ${mots.join(' ')}`;
}
function ajouterUtilisateurs(admin, ...utilisateurs) {
    console.log(`Admin: ${admin.nom}`);
    console.log(`Ajout de ${utilisateurs.length} utilisateurs`);
    return [admin, ...utilisateurs];
}
const admin = { id: 1, nom: "Alice" };
const user1 = { id: 2, nom: "Bob" };
const user2 = { id: 3, nom: "Charlie" };
const tousLesUtilisateurs = ajouterUtilisateurs(admin, user1, user2);
console.log(tousLesUtilisateurs);
