/*
Type plus sécurisé que any. Il peut représenter n'importe quelle 
valeur mais on dois vérifier son type avant de l’utiliser.
*/

let data: unknown;
data = 42;
data = "texte";

if (typeof data === "string") {
  console.log(data.toUpperCase());
}