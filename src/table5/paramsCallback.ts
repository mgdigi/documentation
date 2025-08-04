//Une fonction passée en paramètre à une autre fonction.

function processUser(name: string, callback: (n: string) => void) {
  callback(name);
}

processUser("Aminata", (n) => console.log(`Bienvenue ${n}`));