//Permet de garder le type passé en paramètre.

function identity<T>(val: T): T {
  return val;
}

identity<string>("Bonjour");
identity<number>(42);

