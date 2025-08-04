//Trouve le premier élément qui correspond à une condition

const tabFind = [1, 2, 3, 4, 5];
const found = tabFind.find(num => num > 3);
console.log(found); // 4 (premier nombre > 3)

const notFound = tabFind.find(num => num > 10);
console.log(notFound); //undefined