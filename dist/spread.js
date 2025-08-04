"use strict";
//permet d'extraire les elements individuelles d'une structure de donnees 
//spread avec des tableaux
const legumes = ["pomme de terre", "patate", "carotte"];
const fruits = ['banane', 'orange', 'mangue', 'raisin', 'freize'];
const all = [...legumes, 'poivre rouge', 'oignon', ...fruits];
const personne = {
    'prenom': "mohamed",
    'nom': "gueye",
    'address': {
        'city': "malika Mer",
        'postal': 17000,
        'appartement': "villa"
    },
    'age': 18,
    'profession': 'etudiant'
};
const complementInfo = {
    ...personne,
    'age': 35,
    'profession': "developpeur full stack "
};
// console.log(complementInfo);
//spread  dans les parammtres de fonction
//Rest Parametre
// function creerMessage(...tab : number[]){
//     return tab.reduce((total, nombre) => total + nombre, 0);
// }
// console.log(creerMessage(14,16,25, 25))
