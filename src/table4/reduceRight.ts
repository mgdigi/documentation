//Comme reduce, mais de droite à gauche 

const tabR : number[]= [1, 2, 3, 4];

// Ce qui se passe étape par étape :
const sum = tabR.reduceRight((acc, current) => {
    console.log(`acc: ${acc}, current: ${current}, résultat: ${acc + current}`);
    return acc + current;
}, 0);


console.log(sum); 