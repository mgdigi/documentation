"use strict";
/*
un decorator factory est une fonction qui retourne un décorateur. Cela permet de passer des arguments au décorateur
ce qui est très utile pour rendre son comportement personnalisable.

type de decorateur accepte :
-class
-property
-method
-Parameter
*/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
//Deco Class 
function DecoFac(prefix) {
    return function (constructor) {
        console.log(`[${prefix}] : class instancié !  ${constructor.name}`);
    };
}
let Service = class Service {
};
Service = __decorate([
    DecoFac("INFO")
], Service);
function MonDecorateurFactory(param) {
    return function (target) {
        console.log(`Décorateur appliqué avec paramètre : ${target.name} ,  ${param}`);
    };
}
let MaClasse = class MaClasse {
};
MaClasse = __decorate([
    MonDecorateurFactory("Hello")
], MaClasse);
//Deco Methode 
// function LogMethod(message: string) {
//   return function (
//     target: Object,
//     propertyKey: string,
//     descriptor: PropertyDescriptor
//   ) {
//     const original = descriptor.value;
//     descriptor.value = function (...args: any[]) {
//       console.log(`[${message}] Appel de ${propertyKey} avec`, args);
//       return original.apply(this, args);
//     };
//   };
// }
// class Test {
//   @LogMethod("DEBUG")
//   saluer(nom: string) {
//     console.log(`Bonjour ${nom}`);
//   }
// }
// new Test().saluer("Mohamed");
