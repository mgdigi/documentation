// Nullish coalescing permet de fournir une valeur par défaut seulement si la valeur de gauche est null ou undefined
// || prends tout les falsy : false , 0 , " ", null, undefined  alors que ?? prends que null et undefined 

const val1 : string | null = null
const val2  : number = 0
const val3 : string  | null  = ""

const result1 = val1 ?? "renvoie ce message";
const result2 = val2 ?? "renvoie 0"
const result3 = val2 || "renvoie ce message ! "

console.log(result1, result2, result3);