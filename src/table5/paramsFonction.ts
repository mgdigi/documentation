// Valeur utilisée automatiquement si l’appelant n’en fournit pas.

function salut(name: string = "amina") {
  console.log(`Bonjour, ${name}`);
}

salut(); // Bonjour, amina
salut("Bocar"); // Bonjour, Bocar