/*
un decorator factory est une fonction qui retourne un décorateur. Cela permet de passer des arguments au décorateur
ce qui est très utile pour rendre son comportement personnalisable.

type de decorateur accepte :
-class
-property
-method
-Parameter
*/

//Deco Class 
function DecoFac(prefix : string){
    return function(constructor: Function){
        console.log(`[${prefix}] : class instancié !  ${constructor.name}` )
    }
}

@DecoFac("INFO")
class Service{}


function MonDecorateurFactory(param: string) {
  return function (target: Function) {
    console.log(`Décorateur appliqué avec paramètre : ${target.name} ,  ${param}`);
  };
}

@MonDecorateurFactory("Hello")
class MaClasse {}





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











