/* 
Une interface ou un type est une description précise de la forme 
des données que tu veux manipuler

interface est utilisée pour décrire des objets avec des propriétés et méthodes.
type est plus général (objets, unions, primitives, etc).
*/
interface Interface {
  name: string;
  annee: number;
}

const type: Interface = {
  name: "Awa",
  annee: 25
};