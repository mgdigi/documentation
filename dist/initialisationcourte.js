"use strict";
//l'initialisation courte dans le constructeur est une syntaxe pratique qui permet de déclarer et d'initialiser des propriétés 
// directement via les paramètres du constructeur, sans devoir les redéfinir manuellement.
class Example {
    constructor(publicProp, privateProp, protectedProp) {
        this.publicProp = publicProp;
        this.privateProp = privateProp;
        this.protectedProp = protectedProp;
    }
    show() {
        console.log(this.publicProp); // OK
        console.log(this.privateProp); // OK
        console.log(this.protectedProp); // OK
    }
}
/*
Avantage

 Moins de répétition

Code plus court et lisible

Favorise l'encapsulation si tu utilises private ou protected

*/
