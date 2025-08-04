/*
utilisé pour vérifier si une propriété existe dans un objet  il retourn un boolean 
*/

const coachDevWeb = { back: "Wane", front: "Aly" };
console.log("back" in coachDevWeb); 
console.log("front" in coachDevWeb);
console.log("design" in coachDevWeb);
