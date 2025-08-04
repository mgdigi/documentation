/*
typeof  est utilise pour tester le type primitif d'une variable il retourne une chaîne de caractères indiquant le type de
l'opérande non évalué(string, undefined, booleen, object, function,  bigInt, number, null, symbol).

exemple :
*/

const myv: string = "red";
console.log(typeof(myv));

/*
il peut aussi  être utilisé dans les annotations de type pour
faire référence au type d'une variable ou d'une propriété existante.
*/

//sur une chaine 
let s :  string = "hello";
type MyStringType = typeof s; 

//sur un number
let n : number = 123;
type MyNumberType = typeof n;

//sur une fonction
function add(a : number, b: number): number{
    return a + b;
}

type AddFunctionType = typeof add; // AddFunctionType est (a: number, b:number) => number
let myAdd: AddFunctionType = (x, y) => x + y;
console.log(myAdd(1, 2)); // resultat 3 





























