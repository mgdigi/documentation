// Fonction flexible pouvant travailler avec n’importe quel type.

function identite<T>(arg: T): T {
  return arg;
}

const identite1 = identite<string>("bonjour");
const identite2 = identite<number>(42);