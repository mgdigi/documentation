"use strict";
//Permet d’accéder à une propriété sans provoquer d’erreur si une valeur est null ou undefined.
const Chainage = {
    profile: {
        name: "Ali"
    }
};
console.log(Chainage?.profile?.name); // "Ali"
console.log(Chainage?.adresse?.ville); // undefined (pas d’erreur)
