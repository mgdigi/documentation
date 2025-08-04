//Une interface peut décrire la signature d’une fonction.


interface Addition {
  (a: number, b: number): number;
}

const addition: Addition = (x, y) => x + y;
