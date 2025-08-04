//Un tuple est un tableau typé avec une longueur fixe.


let coordonnees: [number, number] = [12, 45];
coordonnees = [340, 670]; // ✅
// coordonnees = [1];    // ❌
//Tu peux aussi nommer les éléments :


type Point = [x: number, y: number];

